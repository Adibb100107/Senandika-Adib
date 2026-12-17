"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT_DIR = __dirname;
const ENV_PATH = path.join(ROOT_DIR, ".env.admin");
const ADMIN_HTML_PATH = path.join(ROOT_DIR, "public", "admin.html");
const DATA_DIR = path.join(ROOT_DIR, "data");
const DATA_PATH = path.join(DATA_DIR, "chapters.json");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const map = {};
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim();
    map[k] = v;
  }
  return map;
}

const cfg = loadEnvFile(ENV_PATH);
const ADMIN_EMAIL = (cfg.ADMIN_EMAIL || "").trim().toLowerCase();
const ADMIN_PASS_SALT = cfg.ADMIN_PASS_SALT || "";
const ADMIN_PASS_HASH = cfg.ADMIN_PASS_HASH || "";
const PORT = Number(process.env.ADMIN_PORT || cfg.ADMIN_PORT || 3001);
const HOST = process.env.ADMIN_HOST || "127.0.0.1";
const COOKIE_NAME = "sa_admin_sid";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_BODY_BYTES = 5 * 1024 * 1024;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_FAIL = 5;

if (!ADMIN_EMAIL || !ADMIN_PASS_SALT || !ADMIN_PASS_HASH) {
  console.error("[ERROR] File .env.admin belum lengkap. Jalankan ulang skrip setup untuk mengatur akun admin.");
  process.exit(1);
}

const sessions = new Map();
const loginFails = new Map();

function sha256Hex(str) {
  return crypto.createHash("sha256").update(String(str || "")).digest("hex");
}

function safeEqualHex(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const ba = Buffer.from(a, "hex");
  const bb = Buffer.from(b, "hex");
  if (!ba.length || ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function verifyCredentials(email, password) {
  const emailOk = safeEqualHex(sha256Hex(String(email || "").trim().toLowerCase()), sha256Hex(ADMIN_EMAIL));
  const derived = crypto.scryptSync(String(password || ""), ADMIN_PASS_SALT, 64).toString("hex");
  const passOk = safeEqualHex(derived, ADMIN_PASS_HASH);
  return emailOk && passOk;
}

function parseCookies(req) {
  const out = {};
  const header = req.headers.cookie || "";
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

function getSession(req) {
  const sid = parseCookies(req)[COOKIE_NAME];
  if (!sid) return null;
  const entry = sessions.get(sid);
  if (!entry) return null;
  if (Date.now() > entry.exp) {
    sessions.delete(sid);
    return null;
  }
  return { sid, email: entry.email };
}

function setSecurityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; media-src 'self' blob:; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'"
  );
}

function sendJson(res, status, payload) {
  setSecurityHeaders(res);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch (_) {
    return false;
  }
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const ct = String(req.headers["content-type"] || "");
    if (!ct.toLowerCase().includes("application/json")) {
      return reject(Object.assign(new Error("Format permintaan harus JSON."), { status: 415 }));
    }
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY_BYTES) {
        req.destroy();
        reject(Object.assign(new Error("Ukuran data melebihi batas."), { status: 413 }));
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(JSON.parse(text || "{}"));
      } catch (_) {
        reject(Object.assign(new Error("JSON tidak valid."), { status: 400 }));
      }
    });
    req.on("error", () => reject(Object.assign(new Error("Gagal membaca data."), { status: 400 })));
  });
}

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_PATH)) {
    const seed = [
      {
        id: "senandika-adib",
        chapterNo: "BAB 10",
        title: "Senandika Adib",
        author: "Adib",
        minutes: 1,
        status: "published",
        updatedAt: new Date().toISOString(),
        lines: []
      }
    ];
    fs.writeFileSync(DATA_PATH, JSON.stringify(seed, null, 2), "utf8");
  }
}

function readChapters() {
  ensureDataFile();
  try {
    const raw = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch (_) {
    return [];
  }
}

function sanitizeChapters(input) {
  if (!Array.isArray(input)) throw new Error("Data karya harus berupa daftar.");
  const seen = new Set();
  return input.slice(0, 500).map((item, idx) => {
    const raw = item && typeof item === "object" ? item : {};
    let id = String(raw.id || ("karya-" + (idx + 1))).trim().toLowerCase().replace(/[^a-z0-9-_]/g, "-").slice(0, 80);
    if (!id || seen.has(id)) id = "karya-" + (idx + 1) + "-" + crypto.randomBytes(2).toString("hex");
    seen.add(id);

    const linesRaw = Array.isArray(raw.lines) ? raw.lines : [];
    const lines = linesRaw.slice(0, 5000).map((ln) => {
      const o = ln && typeof ln === "object" ? ln : {};
      const tm = typeof o.timeMs === "number" && isFinite(o.timeMs) && o.timeMs >= 0 ? Math.round(o.timeMs) : null;
      return {
        id: String(o.id == null ? "" : o.id).slice(0, 1000),
        en: String(o.en == null ? "" : o.en).slice(0, 1000),
        timeMs: tm
      };
    });

    return {
      id,
      chapterNo: String(raw.chapterNo || "").trim().slice(0, 24) || "BAB",
      title: String(raw.title || "").trim().slice(0, 160) || "Tanpa Judul",
      author: String(raw.author || "").trim().slice(0, 100),
      minutes: Math.max(1, Math.min(999, Math.round(Number(raw.minutes) || 1))),
      status: raw.status === "published" ? "published" : "draft",
      updatedAt: new Date().toISOString(),
      lines
    };
  });
}

function writeChaptersAtomic(chapters) {
  ensureDataFile();
  const tmp = DATA_PATH + ".tmp-" + crypto.randomBytes(4).toString("hex");
  fs.writeFileSync(tmp, JSON.stringify(chapters, null, 2), "utf8");
  fs.renameSync(tmp, DATA_PATH);
}

function isRateLimited(ip) {
  const now = Date.now();
  const rec = loginFails.get(ip);
  if (!rec) return false;
  if (now - rec.first > RATE_WINDOW_MS) {
    loginFails.delete(ip);
    return false;
  }
  return rec.count >= RATE_MAX_FAIL;
}

function recordFail(ip) {
  const now = Date.now();
  const rec = loginFails.get(ip);
  if (!rec || now - rec.first > RATE_WINDOW_MS) {
    loginFails.set(ip, { first: now, count: 1 });
  } else {
    rec.count += 1;
  }
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || "/", "http://" + (req.headers.host || "localhost"));
  const pathname = urlObj.pathname;
  const method = req.method || "GET";
  const ip = req.socket.remoteAddress || "local";

  if ((method === "GET" || method === "HEAD") && (pathname === "/" || pathname === "/admin" || pathname === "/admin.html")) {
    if (!fs.existsSync(ADMIN_HTML_PATH)) {
      return sendJson(res, 404, { error: "admin.html tidak ditemukan." });
    }
    setSecurityHeaders(res);
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    if (method === "HEAD") return res.end();
    return res.end(fs.readFileSync(ADMIN_HTML_PATH, "utf8"));
  }

  if (method === "GET" && pathname === "/api/admin/me") {
    const sess = getSession(req);
    if (!sess) return sendJson(res, 401, { authenticated: false });
    return sendJson(res, 200, { authenticated: true, email: sess.email });
  }

  if (method === "POST" && pathname === "/api/admin/login") {
    if (!isSameOrigin(req)) return sendJson(res, 403, { error: "Permintaan ditolak." });
    if (isRateLimited(ip)) {
      return sendJson(res, 429, { error: "Terlalu banyak percobaan. Tunggu 15 menit lalu coba lagi." });
    }
    try {
      const body = await readJsonBody(req);
      if (!verifyCredentials(body.email, body.password)) {
        recordFail(ip);
        return sendJson(res, 401, { error: "Email atau password tidak sesuai." });
      }
      loginFails.delete(ip);
      const sid = crypto.randomBytes(32).toString("hex");
      sessions.set(sid, { email: ADMIN_EMAIL, exp: Date.now() + SESSION_TTL_MS });
      const secureFlag = process.env.FORCE_SECURE_COOKIE === "1" ? "; Secure" : "";
      setSecurityHeaders(res);
      res.setHeader(
        "Set-Cookie",
        COOKIE_NAME + "=" + sid + "; HttpOnly; SameSite=Strict; Path=/; Max-Age=" + Math.floor(SESSION_TTL_MS / 1000) + secureFlag
      );
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify({ authenticated: true, email: ADMIN_EMAIL }));
    } catch (err) {
      return sendJson(res, err.status || 400, { error: err.message || "Gagal memproses login." });
    }
  }

  if (method === "POST" && pathname === "/api/admin/logout") {
    if (!isSameOrigin(req)) return sendJson(res, 403, { error: "Permintaan ditolak." });
    const sess = getSession(req);
    if (sess) sessions.delete(sess.sid);
    setSecurityHeaders(res);
    res.setHeader("Set-Cookie", COOKIE_NAME + "=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0");
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ ok: true }));
  }

  if (method === "GET" && pathname === "/api/admin/chapters") {
    const sess = getSession(req);
    if (!sess) return sendJson(res, 401, { error: "Sesi belum masuk." });
    return sendJson(res, 200, { chapters: readChapters() });
  }

  if (method === "PUT" && pathname === "/api/admin/chapters") {
    if (!isSameOrigin(req)) return sendJson(res, 403, { error: "Permintaan ditolak." });
    const sess = getSession(req);
    if (!sess) return sendJson(res, 401, { error: "Sesi berakhir. Silakan masuk kembali." });
    try {
      const body = await readJsonBody(req);
      const clean = sanitizeChapters(body.chapters);
      writeChaptersAtomic(clean);
      return sendJson(res, 200, { ok: true, count: clean.length, savedAt: new Date().toISOString() });
    } catch (err) {
      return sendJson(res, err.status || 400, { error: err.message || "Gagal menyimpan." });
    }
  }

  if (method === "GET" && pathname === "/api/public/chapters") {
    const pub = readChapters().filter((c) => c.status === "published");
    return sendJson(res, 200, { chapters: pub });
  }

  return sendJson(res, 404, { error: "Halaman tidak ditemukan." });
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error("[INFO] Port " + PORT + " sedang dipakai. Tutup server lama atau set ADMIN_PORT di .env.admin.");
  } else {
    console.error("[ERROR]", err.message);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  ensureDataFile();
  console.log("Ruang Penulis Senandika Adib aktif di: http://" + HOST + ":" + PORT + "/admin");
  console.log("Data tersimpan di: " + DATA_PATH);
  console.log("Tekan Ctrl+C untuk mematikan server.");
});