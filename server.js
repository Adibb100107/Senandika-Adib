const express = require("express");
const fs = require("fs");
const fsp = fs.promises;
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const BUNDLED_FILE = path.join(__dirname, "data", "anthology.json");
const DATA_DIR = process.env.VERCEL ? "/tmp" : path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "anthology.json");

let redis = null;
const REDIS_URL =
  process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const REDIS_TOKEN =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const REDIS_KEY = "senandika_adib_data_v1";

if (REDIS_URL && REDIS_TOKEN) {
  const { Redis } = require("@upstash/redis");
  redis = new Redis({ url: REDIS_URL, token: REDIS_TOKEN });
}

function isValidAdminPin(inputPin, data) {
  const candidate = String(inputPin || "").trim();
  if (!candidate) return false;
  const envPin = String(process.env.ADMIN_PIN || "").trim();
  const storedPin = String(data?.authorPin || "9988").trim();
  return candidate === storedPin || (envPin !== "" && candidate === envPin);
}

app.use(express.json({ limit: "3mb" }));
app.use(express.static(path.join(__dirname, "public")));
app.use((req, res, next) => {
  if (
    req.path === "/server.js" ||
    req.path === "/package.json" ||
    req.path === "/package-lock.json" ||
    req.path === "/vercel.json" ||
    req.path.startsWith("/data/")
  ) {
    return res.status(404).end();
  }
  next();
});
app.use(express.static(__dirname));

/* =========================================================
   DATA BAWAAN: JUDUL CERITA 1 ("SENANDIKA ADIB" - 10 BAB)
   ========================================================= */
const DEFAULT_CHAPTERS = [
  {
    id: "bab-1",
    category: "Percintaan",
    label: "BAB I",
    titleId: "Logika yang Runtuh oleh Satu Senyuman",
    titleEn: "Logic Undone by a Single Smile",
    bg: "#090d1a",
    accent: "#7aa2f7",
    sceneArt: "city-night",
    sceneCaptionId:
      "Malam di jendela kamar Adib, tempat ia mulai menyadari benteng yang dibangunnya bertahun-tahun mulai goyah.",
    sceneCaptionEn:
      "Night by Adib's window, where he realizes the fortress he built for years is beginning to sway.",
    highlightPhraseId: "tembok paling kokoh pun ternyata bisa luluh",
    highlightPhraseEn: "even the sturdiest wall can soften",
    likes: 128,
    comments: [
      {
        id: 101,
        name: "Raka",
        message: "Bab pertama ini rasanya dekat sekali dengan isi kepalaku.",
        likes: 19,
        createdAt: "10 Mei 2026",
      },
      {
        id: 102,
        name: "Nadia",
        message:
          "Kalimat tentang logika yang kalah oleh ketulusan itu dalam sekali.",
        likes: 24,
        createdAt: "11 Mei 2026",
      },
    ],
    paragraphsId: [
      "Lama sekali aku percaya bahwa hati adalah ruang yang seharusnya selalu tunduk pada logika. Aku menyusun tembok dari kewaspadaan, menumpuk batu dari pelajaran masa lalu, dan meyakinkan diri sendiri bahwa berdiri sendirian jauh lebih aman daripada harus kembali menata ulang kepingan yang jatuh.",
      "Namun hidup selalu punya cara paling halus untuk mematahkan kesombongan rencana manusia. Ia hadir tanpa aba-aba, tidak membawa janji-janji yang terdengar terlalu megah, melainkan ketenangan sederhana yang perlahan membuat seluruh pertahananku terasa berlebihan.",
      "Di titik itu aku sadar: tembok paling kokoh pun ternyata bisa luluh hanya oleh satu kehadiran yang tidak pernah memaksa untuk masuk. Ada getar yang tidak bisa dijelaskan oleh rumus mana pun, dan untuk pertama kalinya setelah sekian lama, aku berhenti menyangkal bahwa aku sedang jatuh hati.",
    ],
    paragraphsEn: [
      "For a long time, I believed the heart was a room that should always bow to logic. I built walls out of caution, stacked stones from past lessons, and convinced myself that standing alone was far safer than picking up fallen pieces all over again.",
      "Yet life always has the gentlest way of breaking human certainty. She arrived without warning, carrying no grandiose promises, only a quiet calm that slowly made all my defenses feel unnecessary.",
      "At that point I realized: even the sturdiest wall can soften before a presence that never forces its way in. There was a tremor no formula could explain, and for the first time in so long, I stopped denying that I was falling in love.",
    ],
    quoteId:
      "“Aku menghabiskan bertahun-tahun membangun benteng agar tidak terluka, lalu seseorang datang dan membuatku ingin membuka gerbangnya sendiri.”",
    quoteEn:
      "“I spent years building a fortress so I would never be hurt, only for someone to arrive and make me want to open the gates myself.”",
    cards: [
      {
        fearId: "Bagaimana jika perasaan ini hanya singgah sebentar?",
        fearEn: "What if this feeling is only passing through?",
        courageId:
          "Ketulusan tidak pernah diukur dari seberapa lama ia bertahan, melainkan seberapa jujur ia mengubahmu menjadi lebih hidup.",
        courageEn:
          "Sincerity is never measured by how long it lasts, but by how honestly it makes you feel alive.",
      },
      {
        fearId: "Aku takut kehilangan kendali atas diriku sendiri.",
        fearEn: "I am afraid of losing control over myself.",
        courageId:
          "Mencintai bukan berarti kehilangan kendali, melainkan berani memercayakan sebagian sunyimu kepada seseorang.",
        courageEn:
          "Loving does not mean losing control; it means daring to entrust part of your quietness to someone else.",
      },
      {
        fearId: "Apakah aku cukup pantas untuk diperjuangkan?",
        fearEn: "Am I worthy enough to be fought for?",
        courageId:
          "Kau tidak harus sempurna terlebih dahulu untuk layak dicintai dengan utuh dan sabar.",
        courageEn:
          "You do not need to be flawless first to deserve being loved wholly and patiently.",
      },
    ],
    closingTitleId: "Catatan Akhir Bab I",
    closingTitleEn: "Endnote of Chapter I",
    closingBodyId:
      "Semoga setiap getar yang singgah di hati ini selalu dijaga kesuciannya, dan jika memang baik, didekatkan dengan cara yang paling indah.",
    closingBodyEn:
      "May every tremor visiting this heart stay pure, and if it is truly good, be brought closer in the most graceful way.",
  },
  {
    id: "bab-2",
    category: "Percintaan",
    label: "BAB II",
    titleId: "Rindu yang Tidak Pernah Meminta Balas",
    titleEn: "Longing That Never Asks for Return",
    bg: "#161124",
    accent: "#f38ba8",
    sceneArt: "rain-cafe",
    sceneCaptionId:
      "Gerimis di balik kaca sore hari, saat secangkir kopi hangat menjadi saksi percakapan yang tak pernah benar-benar usai.",
    sceneCaptionEn:
      "Afternoon drizzle behind the windowpane, where a warm cup of coffee witnesses conversations that never truly end.",
    highlightPhraseId:
      "mencintai dalam diam adalah bentuk doa yang paling sopan",
    highlightPhraseEn: "loving quietly is the politest form of prayer",
    likes: 114,
    comments: [],
    paragraphsId: [
      "Ada fase dalam mencintai seseorang ketika kita tidak lagi sibuk menuntut untuk segera dimiliki. Kita justru belajar menikmati setiap potongan kecil waktu: pesan singkat di sela kesibukan, cerita receh tentang hari yang melelahkan, hingga jeda hening yang entah mengapa tetap terasa hangat.",
      "Aku belajar bahwa mencintai dalam diam adalah bentuk doa yang paling sopan. Aku menyebut namanya di sepertiga malam tanpa perlu membebaninya dengan ekspektasi yang terburu-buru.",
      "Jika kelak semesta mengizinkan langkah kami sejajar, aku ingin datang bukan sebagai lelaki yang menuntut dimengerti, melainkan sebagai rumah yang siap meneduhkan.",
    ],
    paragraphsEn: [
      "There comes a stage in loving someone when we are no longer busy demanding to possess them immediately. Instead, we learn to cherish every small fragment of time: brief messages between busy hours, simple stories about an exhausting day, and quiet pauses that somehow still feel warm.",
      "I learned that loving quietly is the politest form of prayer. I mention her name in the stillness of the night without burdening her with rushed expectations.",
      "If one day the universe allows our steps to align, I wish to arrive not as a man demanding to be understood, but as a home ready to shelter.",
    ],
    quoteId:
      "“Tidak semua rindu harus berisik; sebagian cukup dititipkan kepada langit agar sampai dengan selamat.”",
    quoteEn:
      "“Not every longing needs to be loud; some are simply entrusted to the sky so they arrive safely.”",
    cards: [],
    closingTitleId: "Catatan Akhir Bab II",
    closingTitleEn: "Endnote of Chapter II",
    closingBodyId:
      "Untukmu yang namanya sering singgah dalam diam, semoga hari-harimu selalu dipeluk ketenangan.",
    closingBodyEn:
      "To you whose name often visits in silence, may your days always be embraced by peace.",
  },
  {
    id: "bab-3",
    category: "Motivasi",
    label: "BAB III",
    titleId: "Berjalan Pelan Bukan Berarti Kalah",
    titleEn: "Walking Slowly Does Not Mean Losing",
    bg: "#0e171c",
    accent: "#a6e3a1",
    sceneArt: "sunrise-peak",
    sceneCaptionId:
      "Kabut pagi yang perlahan tersingkap di ufuk timur—pengingat bahwa setiap langkah kecil tetap membawa kita maju.",
    sceneCaptionEn:
      "Morning mist slowly lifting on the eastern horizon—a reminder that every small step still moves us forward.",
    highlightPhraseId: "setiap manusia punya garis waktunya masing-masing",
    highlightPhraseEn: "every human being has their own timeline",
    likes: 142,
    comments: [],
    paragraphsId: [
      "Ada malam-malam ketika layar ponsel terasa begitu bising oleh pencapaian orang lain, sementara langkah kita sendiri terasa berjalan di tempat. Di saat seperti itu, pikiran paling mudah menjebak kita untuk merasa tertinggal.",
      "Namun aku mulai berdamai dengan kenyataan bahwa setiap manusia punya garis waktunya masing-masing. Bunga tidak pernah iri pada bunga di sebelahnya yang mekar lebih dulu; ia hanya fokus menyerap cahaya dan hujan pada porsinya.",
      "Selama kita tidak berhenti melangkah, pelan sekalipun tetaplah sebuah kemajuan. Hari ini cukup selesaikan apa yang ada di depan mata dengan sungguh-sungguh.",
    ],
    paragraphsEn: [
      "There are nights when phone screens feel overwhelmingly loud with other people's milestones, while our own steps seem stuck in place. In moments like those, the mind easily traps us into feeling left behind.",
      "Yet I have begun making peace with the truth that every human being has their own timeline. A flower never envies the bloom beside it that opens earlier; it simply focuses on absorbing sunlight and rain in its own measure.",
      "As long as we do not stop walking, even slow movement is still progress. Today, simply finish what stands before you wholeheartedly.",
    ],
    quoteId:
      "“Jangan membenci prosesmu yang lambat; akar yang paling dalam selalu tumbuh di tempat yang sunyi.”",
    quoteEn:
      "“Do not resent your slow progress; the deepest roots always grow in quiet places.”",
    cards: [],
    closingTitleId: "Catatan Akhir Bab III",
    closingTitleEn: "Endnote of Chapter III",
    closingBodyId:
      "Tarik napas panjang, tepuk pundakmu sendiri. Kau sudah bertahan sejauh ini, dan itu luar biasa.",
    closingBodyEn:
      "Take a deep breath, pat your own shoulder. You have made it this far, and that is remarkable.",
  },
  {
    id: "bab-4",
    category: "Sahabat & Keluarga",
    label: "BAB IV",
    titleId: "Empat Cahaya yang Menjaga Langkah: Dira, Aulia, Dion, dan Ezzy",
    titleEn: "Four Lights Guarding the Path: Dira, Aulia, Dion, and Ezzy",
    bg: "#17140d",
    accent: "#f9e2af",
    sceneArt: "four-stars",
    sceneCaptionId:
      "Empat titik cahaya yang selalu membentuk rasi penunjuk arah setiap kali malam terasa terlalu gelap.",
    sceneCaptionEn:
      "Four points of light forming a guiding constellation whenever the night feels too dark.",
    highlightPhraseId:
      "keluarga bukan hanya soal darah, melainkan siapa yang tetap tinggal",
    highlightPhraseEn:
      "family is not merely about blood, but who chooses to stay",
    likes: 176,
    comments: [
      {
        id: 401,
        name: "Sahabat Malam",
        message: "Beruntung sekali Adib punya Dira, Aulia, Dion, dan Ezzy!",
        likes: 31,
        createdAt: "15 Mei 2026",
      },
    ],
    paragraphsId: [
      "Tidak ada perjalanan panjang yang benar-benar sanggup ditempuh sendirian. Di balik setiap tawa yang berhasil kupulihkan setelah hari-hari berat, selalu ada nama-nama yang menjadi jangkar agar aku tidak hanyut.",
      "Ada Dira dengan keteduhan sikapnya yang selalu tahu kapan harus menenangkan pikiran yang kalut. Ada Aulia dengan kehangatan perhatiannya yang membuat setiap obrolan terasa ringan seperti pulang ke rumah. Ada Dion yang selalu hadir membawa semangat saudara seperjuangan dan mencairkan suasana serumit apa pun, serta Ezzy yang menjadi teman bertukar pikiran paling jujur tanpa perlu memakai topeng.",
      "Bersama mereka aku mengerti bahwa keluarga bukan hanya soal darah, melainkan siapa yang tetap tinggal, mendoakan, dan menggenggam tanganmu saat dunia terasa sedang tidak berpihak.",
    ],
    paragraphsEn: [
      "No long journey can truly be walked entirely alone. Behind every laugh I managed to reclaim after heavy days, there have always been names serving as anchors so I would not drift away.",
      "There is Dira with her calm presence, always knowing how to soothe a tangled mind. There is Aulia with her warm care that makes every conversation feel as light as coming home. There is Dion, always bringing the spirit of a loyal brother who lightens even the heaviest mood, and Ezzy, the most honest companion for deep conversations without ever wearing a mask.",
      "With them I understood that family is not merely about blood, but who chooses to stay, pray for you, and hold your hand when the world feels unkind.",
    ],
    quoteId:
      "“Terima kasih Dira, Aulia, Dion, dan Ezzy—kalian adalah bukti bahwa Tuhan selalu menitipkan malaikat dalam wujud sahabat dan keluarga.”",
    quoteEn:
      "“Thank you Dira, Aulia, Dion, and Ezzy—you are proof that God always sends angels in the form of friends and family.”",
    cards: [],
    closingTitleId: "Doa Khusus untuk Empat Saudara",
    closingTitleEn: "A Special Prayer for Four Siblings",
    closingBodyId:
      "Semoga Dira, Aulia, Dion, dan Ezzy selalu dilimpahi kesehatan, kelapangan rezeki, dan kebahagiaan yang tidak pernah putus.",
    closingBodyEn:
      "May Dira, Aulia, Dion, and Ezzy always be blessed with health, abundant grace, and endless happiness.",
  },
  {
    id: "bab-5",
    category: "Doa & Kenangan",
    label: "BAB V",
    titleId: "Lentera di Atas Luka Lama",
    titleEn: "Lanterns Above Old Scars",
    bg: "#151021",
    accent: "#cba6f7",
    sceneArt: "paper-lanterns",
    sceneCaptionId:
      "Lentera-lentera harapan yang dilepas perlahan ke langit senja, membawa pergi segala sesak masa lalu.",
    sceneCaptionEn:
      "Lanterns of hope released gently into the twilight sky, carrying away the heaviness of the past.",
    highlightPhraseId:
      "memaafkan masa lalu adalah hadiah terbaik untuk masa depan",
    highlightPhraseEn: "forgiving the past is the finest gift for the future",
    likes: 109,
    comments: [],
    paragraphsId: [
      "Kita semua pernah menyimpan satu atau dua cerita yang rasanya enggan dibuka kembali. Dulu aku mengira melupakan adalah satu-satunya cara untuk sembuh, padahal ingatan manusia tidak bekerja seperti papan tulis yang bisa dihapus bersih.",
      "Kesembuhan ternyata datang saat kita sanggup menatap luka lama itu tanpa lagi merasa sakit. Kita berterima kasih atas pelajaran yang ditinggalkannya, lalu meletakkannya dengan rapi di rak kenangan.",
      "Karena memaafkan masa lalu adalah hadiah terbaik untuk masa depan agar ruang hati kembali lapang menyambut hal-hal baik.",
    ],
    paragraphsEn: [
      "We have all kept one or two stories we hesitate to revisit. I once thought forgetting was the only way to heal, yet human memory does not work like a chalkboard that can be wiped completely clean.",
      "Healing arrives when we can look at those old scars without feeling pain anymore. We thank them for the lessons they left behind, then place them neatly on the shelf of memory.",
      "Because forgiving the past is the finest gift for the future, freeing space in our hearts to welcome good things.",
    ],
    quoteId:
      "“Luka tidak pernah dimaksudkan menjadi penjara; ia hanya pintu masuk bagi cahaya yang lebih bijaksana.”",
    quoteEn:
      "“Scars were never meant to be a prison; they are merely doorways for wiser light.”",
    cards: [],
    closingTitleId: "Catatan Akhir Bab V",
    closingTitleEn: "Endnote of Chapter V",
    closingBodyId:
      "Lepaskan yang sudah berlalu. Hari ini kau adalah versi dirimu yang jauh lebih tangguh.",
    closingBodyEn:
      "Let go of what has passed. Today you are a far stronger version of yourself.",
  },
  {
    id: "bab-6",
    category: "Percintaan",
    label: "BAB VI",
    titleId: "Percakapan Sederhana yang Mengubah Arah Pulang",
    titleEn: "Simple Conversations That Changed the Way Home",
    bg: "#101424",
    accent: "#7aa2f7",
    sceneArt: "city-night",
    sceneCaptionId:
      "Lampu-lampu jalanan kota yang terasa lebih hangat setelah percakapan panjang malam itu.",
    sceneCaptionEn:
      "City streetlights feeling warmer after that long conversation at night.",
    highlightPhraseId:
      "bahagia ternyata sesederhana didengarkan tanpa dihakimi",
    highlightPhraseEn: "happiness is as simple as being heard without judgment",
    likes: 135,
    comments: [],
    paragraphsId: [
      "Tidak ada kembang api, tidak ada musik latar yang dramatis. Hanya dua manusia yang duduk berbagi cerita tentang hal-hal kecil yang jarang mereka ceritakan kepada dunia luar.",
      "Di tengah obrolan itu aku menyadari sesuatu yang sangat berharga: bahagia ternyata sesederhana didengarkan tanpa dihakimi. Tidak perlu berpura-pura kuat, tidak perlu menyusun kalimat agar terdengar mengesankan.",
      "Sejak malam itu, arti kata pulang bagiku tidak lagi sekadar alamat di peta, melainkan perasaan tenang setiap kali berada di dekat ketulusan.",
    ],
    paragraphsEn: [
      "There were no fireworks, no dramatic background score. Just two human beings sharing stories about small things they rarely told the outside world.",
      "In the middle of that conversation I realized something precious: happiness is as simple as being heard without judgment. No need to pretend to be strong, no need to rehearse words to sound impressive.",
      "Since that night, the word home to me is no longer just an address on a map, but the calm feeling of being near genuine sincerity.",
    ],
    quoteId:
      "“Carilah seseorang yang membuatmu tidak perlu memakai baju zirah setiap kali ingin bercerita.”",
    quoteEn:
      "“Find someone who makes you feel you never need armor whenever you wish to speak.”",
    cards: [],
    closingTitleId: "Catatan Akhir Bab VI",
    closingTitleEn: "Endnote of Chapter VI",
    closingBodyId:
      "Semoga kita selalu dipertemukan dengan percakapan-percakapan yang menenangkan jiwa.",
    closingBodyEn:
      "May we always be blessed with conversations that bring peace to the soul.",
  },
  {
    id: "bab-7",
    category: "Motivasi",
    label: "BAB VII",
    titleId: "Ketika Rencana Manusia Bertemu Takdir Terbaik",
    titleEn: "When Human Plans Meet the Finest Destiny",
    bg: "#0e1618",
    accent: "#a6e3a1",
    sceneArt: "sunrise-peak",
    sceneCaptionId:
      "Cakrawala luas setelah badai mereda—bukti bahwa jalan memutar sering kali menyelamatkan kita.",
    sceneCaptionEn:
      "A wide horizon after the storm subsides—proof that detours often save us.",
    highlightPhraseId:
      "apa yang memang ditakdirkan untukmu tidak akan pernah melewatkanmu",
    highlightPhraseEn: "what is truly meant for you will never pass you by",
    likes: 118,
    comments: [],
    paragraphsId: [
      "Sering kali kita kecewa berat ketika pintu yang kita ketuk berkali-kali tidak kunjung terbuka. Kita mengira langit sedang menutup jalan, padahal kita sedang dijauhkan dari ruangan yang tidak tepat.",
      "Ketika menoleh ke belakang, aku selalu tersenyum melihat betapa rapinya skenario Tuhan bekerja. Beberapa penundaan ternyata menyelamatkanku, dan beberapa kehilangan justru memberi ruang bagi hadiah yang jauh lebih pantas.",
      "Percayalah: apa yang memang ditakdirkan untukmu tidak akan pernah melewatkanmu, dan apa yang melewatkanmu memang tidak pernah diciptakan untukmu.",
    ],
    paragraphsEn: [
      "We often feel deeply disappointed when a door we knock on repeatedly refuses to open. We assume the sky is blocking our path, when in truth we are being kept away from the wrong room.",
      "Looking back, I always smile seeing how neatly God's orchestration works. Certain delays ended up saving me, and certain losses made room for far more fitting blessings.",
      "Believe this: what is truly meant for you will never pass you by, and what passes you by was never meant for you.",
    ],
    quoteId:
      "“Tugas kita hanyalah mengusahakan yang terbaik dengan hati yang bersih; sisanya biarlah Pemilik Semesta yang merampungkan.”",
    quoteEn:
      "“Our duty is simply to give our best with a pure heart; let the Owner of the Universe complete the rest.”",
    cards: [],
    closingTitleId: "Catatan Akhir Bab VII",
    closingTitleEn: "Endnote of Chapter VII",
    closingBodyId:
      "Tenangkan hatimu. Setiap doa yang kau langitkan sedang diproses pada waktu yang paling tepat.",
    closingBodyEn:
      "Calm your heart. Every prayer you send skyward is being answered at the most fitting hour.",
  },
  {
    id: "bab-8",
    category: "Doa & Kenangan",
    label: "BAB VIII",
    titleId: "Sepertiga Malam dan Nama-Nama yang Kusebut",
    titleEn: "The Quiet Third of the Night and the Names I Whisper",
    bg: "#16130e",
    accent: "#f9e2af",
    sceneArt: "paper-lanterns",
    sceneCaptionId:
      "Keheningan malam yang paling jujur, saat doa menjadi bahasa paling tinggi dari rasa sayang.",
    sceneCaptionEn:
      "The most honest stillness of the night, where prayer becomes the highest language of affection.",
    highlightPhraseId:
      "mendoakan seseorang secara diam-diam adalah bukti cinta paling murni",
    highlightPhraseEn:
      "praying for someone in secret is the purest proof of love",
    likes: 151,
    comments: [],
    paragraphsId: [
      "Ketika seluruh kota terlelap dan hiruk-pikuk mereda, ada ruang sunyi tempat manusia tidak bisa lagi berbohong tentang apa yang paling ia syukuri dan ia takutkan.",
      "Di ruang sunyi itulah aku menitipkan banyak nama: kedua orang tua, keluarga, sahabat-sahabat terbaikku Dira, Aulia, Dion, dan Ezzy, serta seseorang yang senyumnya selalu kujaga dalam doa.",
      "Sebab aku percaya mendoakan seseorang secara diam-diam adalah bukti cinta paling murni—tidak mengharapkan tepuk tangan, hanya berharap ia selalu dalam lindungan-Nya.",
    ],
    paragraphsEn: [
      "When the entire city falls asleep and all noise fades, there is a quiet sanctuary where a person can no longer lie about what they are most grateful for or afraid of.",
      "In that quiet sanctuary I entrust many names: parents, family, my dearest companions Dira, Aulia, Dion, and Ezzy, and the one whose smile I always keep in prayer.",
      "Because I believe praying for someone in secret is the purest proof of love—expecting no applause, only wishing they remain under His protection.",
    ],
    quoteId:
      "“Pelukan paling hangat di dunia ini bukanlah sepasang lengan, melainkan doa tulus yang terus menyertai dari kejauhan.”",
    quoteEn:
      "“The warmest embrace in this world is not a pair of arms, but a sincere prayer accompanying from afar.”",
    cards: [],
    closingTitleId: "Catatan Akhir Bab VIII",
    closingTitleEn: "Endnote of Chapter VIII",
    closingBodyId:
      "Semoga setiap doa baik yang kau panjatkan untuk orang lain berbalik memeluk hidupmu berlipat ganda.",
    closingBodyEn:
      "May every good prayer you offer for others return to embrace your life manifold.",
  },
  {
    id: "bab-9",
    category: "Pertemuan Baru",
    label: "BAB IX",
    titleId: "Berani Membuka Lembaran Tanpa Rasa Takut",
    titleEn: "Daring to Open New Pages Without Fear",
    bg: "#18111c",
    accent: "#f5c2e7",
    sceneArt: "rain-cafe",
    sceneCaptionId:
      "Secangkir kehangatan baru di pagi hari—tanda bahwa hati telah siap menyambut babak kehidupan berikutnya.",
    sceneCaptionEn:
      "A fresh cup of warmth in the morning—a sign that the heart is ready to welcome life's next chapter.",
    highlightPhraseId:
      "keberanian bukan berarti tanpa rasa takut, melainkan tetap melangkah",
    highlightPhraseEn:
      "courage is not the absence of fear, but walking forward anyway",
    likes: 123,
    comments: [],
    paragraphsId: [
      "Membuka lembaran baru setelah melewati banyak musim bukanlah keputusan yang diambil dalam semalam. Ia lahir dari ratusan malam perenungan, dari keberanian mengakui kerapuhan, hingga akhirnya siap kembali percaya.",
      "Kini aku tidak lagi melangkah dengan rasa curiga yang berlebihan. Aku sadar bahwa keberanian bukan berarti tanpa rasa takut, melainkan tetap melangkah meski tahu risiko selalu ada.",
      "Jika hari esok menghadirkan pertemuan-pertemuan baru, aku siap menyambutnya dengan hati yang jernih dan senyum yang utuh.",
    ],
    paragraphsEn: [
      "Opening a new chapter after enduring many seasons is not a decision made overnight. It is born from hundreds of nights of reflection, from the courage to admit fragility, until finally being ready to trust again.",
      "Now I no longer walk with excessive suspicion. I realize that courage is not the absence of fear, but walking forward anyway even while knowing risks exist.",
      "If tomorrow brings new encounters, I am ready to welcome them with a clear heart and a whole smile.",
    ],
    quoteId:
      "“Jangan biarkan ketakutan akan hujan membuatmu tidak pernah keluar menikmati pelangi.”",
    quoteEn:
      "“Never let the fear of rain stop you from stepping outside to witness the rainbow.”",
    cards: [],
    closingTitleId: "Catatan Akhir Bab IX",
    closingTitleEn: "Endnote of Chapter IX",
    closingBodyId:
      "Selamat datang di versi dirimu yang lebih berani, lebih tenang, dan lebih siap bahagia.",
    closingBodyEn:
      "Welcome to the version of you that is braver, calmer, and readier to be happy.",
  },
  {
    id: "bab-10",
    category: "Percintaan",
    label: "BAB X • PENUTUP",
    titleId: "Senandika yang Menemukan Rumahnya",
    titleEn: "A Soliloquy That Found Its Home",
    bg: "#090d1a",
    accent: "#f9e2af",
    sceneArt: "city-night",
    sceneCaptionId:
      "Langit malam yang bertabur bintang—penutup dari sepuluh bab perjalanan hati, namun awal dari kisah nyata.",
    sceneCaptionEn:
      "A starlit night sky—the close of ten chapters of the heart's journey, yet the beginning of a living story.",
    highlightPhraseId:
      "terima kasih telah menjadi alasan mengapa cerita ini layak ditulis",
    highlightPhraseEn:
      "thank you for being the reason this story was worth writing",
    likes: 215,
    comments: [
      {
        id: 1001,
        name: "Pembaca Setia",
        message:
          "Penutup yang sangat hangat! Ditunggu judul cerita Adib berikutnya.",
        likes: 42,
        createdAt: "20 Mei 2026",
      },
    ],
    paragraphsId: [
      "Sepuluh bab ini awalnya hanyalah catatan-catatan kecil yang kutulis untuk menenangkan riuh di kepala. Tidak pernah kusangka setiap kata yang lahir dari kejujuran itu justru membawaku pulang kepada pemahaman yang paling utuh tentang cinta, persahabatan, dan keikhlasan.",
      "Untukmu yang membaca baris-baris ini hingga akhir: terima kasih telah menjadi alasan mengapa cerita ini layak ditulis. Semoga kebahagiaan yang kita cari selama ini menemukan jalannya sendiri untuk menetap.",
      "Buku pertama ini memang sampai pada bab penutupnya, namun selama napas masih berembus dan doa masih terucap, kisah-kisah indah berikutnya akan selalu menemukan ruang untuk lahir kembali.",
    ],
    paragraphsEn: [
      "These ten chapters began merely as small notes written to quiet the noise in my head. I never imagined every word born from honesty would lead me home to the fullest understanding of love, friendship, and grace.",
      "To you who read these lines to the very end: thank you for being the reason this story was worth writing. May the happiness we have sought all along find its own way to stay.",
      "This first book has reached its closing chapter, yet as long as breath remains and prayers are whispered, new beautiful stories will always find room to be born.",
    ],
    quoteId:
      "“Pada akhirnya, kita tidak mencari seseorang yang sempurna—kita hanya mencari seseorang yang membuat segala ketidaksempurnaan terasa indah.”",
    quoteEn:
      "“In the end, we do not search for someone flawless—we simply search for someone who makes every imperfection feel beautiful.”",
    cards: [],
    closingTitleId: "Pelita Penutup Senandika Adib",
    closingTitleEn: "Closing Lantern of Senandika Adib",
    closingBodyId:
      "Terima kasih telah berjalan bersama dari Bab I hingga Bab X. Sampai jumpa di judul cerita berikutnya.",
    closingBodyEn:
      "Thank you for walking together from Chapter I to Chapter X. See you in the next story title.",
  },
];

const DEFAULT_DATA = {
  authorPin: process.env.ADMIN_PIN || "9988",
  lanternCount: 64,
  whispers: [
    {
      id: 1,
      name: "Dira",
      message:
        "Selalu bangga melihatmu bertumbuh setenang dan setangguh ini, Dib. Teruslah menulis!",
      createdAt: "12 Mei 2026",
    },
    {
      id: 2,
      name: "Aulia, Dion & Ezzy",
      message:
        "Apa pun bab hidup yang sedang kau jalani, pintu rumah dan tawa kami selalu terbuka untukmu.",
      createdAt: "14 Mei 2026",
    },
  ],
  series: [
    {
      id: "seri-senandika-adib",
      titleId: "Senandika Adib",
      titleEn: "Adib's Soliloquy",
      taglineId:
        "Sepuluh bab perjalanan logika, cinta yang diam-diam berdoa, dan hangatnya lingkaran keluarga.",
      taglineEn:
        "Ten chapters of logic, quietly praying love, and the warmth of a chosen family.",
      category: "Antologi Utama",
      accent: "#7aa2f7",
      chapters: DEFAULT_CHAPTERS,
    },
    {
      id: "seri-abang-nomor-dua",
      titleId: "Ruang Pulang Bernama Abang Nomor Dua",
      titleEn: "A Shelter Called the Second Brother",
      taglineId:
        "Tentang malam ketika baris-baris kode terhenti sejenak demi mendengar tangis paling sunyi seorang anak bungsu di balik senyumnya.",
      taglineEn:
        "About the night when lines of code paused midway to listen to the quietest tears behind a youngest sibling's smile.",
      category: "Sahabat & Keluarga",
      accent: "#f9e2af",
      chapters: [
        {
          id: "bab-bungsu-1",
          category: "Sahabat & Keluarga",
          label: "BAB I",
          titleId: "Ruang Pulang Bernama Abang Nomor Dua",
          titleEn: "A Shelter Called the Second Brother",
          bg: "#090d1a",
          accent: "#f9e2af",
          sceneArt: "city-night",
          sceneCaptionId:
            "Malam di depan layar laptop yang temaram, saat baris-baris kode terhenti sejenak demi mendengar tangis paling sunyi seorang anak bungsu.",
          sceneCaptionEn:
            "Night before a dimly lit laptop screen, when lines of code paused midway to listen to the quietest tears of the youngest sibling.",
          highlightPhraseId:
            "ia hanya butuh seseorang yang sungguh-sungguh mau mendengar",
          highlightPhraseEn:
            "they simply needed someone who would truly listen",
          likes: 1,
          comments: [],
          paragraphsId: [
            "Malam itu seharusnya berjalan seperti malam-malam biasa bagiku—duduk di depan layar laptop yang berpendar temaram, tenggelam di antara deretan tugas dan baris-baris codingan yang sedang kurangkai. Jemariku masih sibuk mengetik, menyusun logika demi logika agar program yang kubuat berjalan tanpa celah, ketika adik bungsuku mendekat dan duduk di sisiku. Awalnya sorot matanya tampak baik-baik saja. Ia memulai ceritanya dengan nada ringan, berkisah tentang hari yang sebenarnya menyenangkan, tentang hal-hal baik yang baru saja ia rayakan, dan tentang tawa yang masih sempat singgah di bibirnya beberapa jam sebelumnya.",
            "Namun, di sela jeda ketikanku, aku menangkap ada getar yang ganjil di balik kalimatnya. Perlahan kuhentikan jemariku dari papan ketik, lalu menoleh sepenuhnya kepadanya. Ia mengaku sedang berada di titik yang membingungkan: segala sesuatu di luar dirinya terasa menyenangkan, tetapi entah mengapa, ruang di dalam dadanya justru terasa begitu sesak dan sedih. Sebuah paradoks yang sulit ia jelaskan bahkan kepada dirinya sendiri—seolah ada hujan yang turun diam-diam di tengah langit yang sedang cerah.",
            "Sebelum menghampiriku yang sedang berkutat dengan tugas dan kode-kode ini, rupanya ia sempat menumpahkan keganjilan itu kepada layar ponselnya. Dalam kesunyian kamar, ia mengetikkan pertanyaan polos kepada kecerdasan buatan—kepada ChatGPT—mencari jawaban mengapa seseorang bisa merasa begitu sepi di tengah rasa bahagia. Baris-baris algoritma itu membalas dengan kalimat yang tidak ia sangka akan menyentuh titik paling rapuh di hatinya: bahwa ia tidak sedang baik-baik saja karena ia hanya butuh seseorang yang sungguh-sungguh mau mendengar, sebuah ruang aman yang diam-diam sering dirindukan oleh seorang anak bungsu.",
            "Menjadi yang paling kecil di dalam rumah sering kali membuat seseorang terbiasa dianggap selalu ceria, selalu baik-baik saja, dan selalu punya bahu yang ringan. Padahal, justru di balik tawa yang paling renyah itulah, kadang tersimpan kelelahan yang tidak tahu harus diletakkan di mana.",
            "Lalu layar dingin itu mengajukan satu pertanyaan sederhana kepadanya: “Selama ini, kepada siapa kau paling sering bercerita?”",
            "Di titik itulah benteng yang sedari tadi ia tahan mulai retak. Saat jari-jarinya mengetikkan jawaban—“Ke abang nomor dua”—ia baru menyadari siapa yang selama ini menjadi rumah bagi segala resahnya. Tidak butuh waktu lama setelah pengakuan sunyi itu, ia datang menghampiriku. Awalnya ia masih berusaha merangkai kata dengan tenang, menceritakan kembali percakapannya dengan mesin penjawab itu seolah sedang mengisahkan sesuatu yang biasa.",
            "Namun begitu nama dan peran itu terucap, pertahanannya runtuh seketika. Suaranya yang semula datar mendadak patah. Bahunya mulai bergetar, dan air mata yang sedari tadi terbendung di balik senyumnya tumpah tanpa bisa lagi dibendung. Ia menangis sesunggukan di hadapanku—bukan karena ada peristiwa besar yang menyakitinya malam itu, melainkan karena akhirnya ia tiba di tempat di mana ia tidak perlu lagi berpura-pura kuat.",
            "Layar laptopku masih menyala dan baris-baris codingan itu terhenti sejenak di tengah jalan, tetapi malam itu aku belajar satu hal yang jauh lebih penting dari logika program mana pun: terkadang kita tidak perlu menyiapkan nasihat yang panjang atau jawaban yang paling bijak. Menjadi abang nomor dua baginya berarti cukup menepikan sejenak kesibukan sendiri dan hadir sebagai pintu yang selalu terbuka—tempat di mana adik bungsuku boleh menanggalkan seluruh topeng bahagianya, menumpahkan tangisnya sampai habis, dan tahu bahwa apa pun yang terjadi, ia selalu punya seseorang yang mau mendengar.",
          ],
          paragraphsEn: [
            "That night was supposed to pass like any other—sitting before a dimly glowing laptop screen, immersed in assignments and lines of code I was piecing together. My fingers were still busy typing, arranging logic after logic so the program would run without a flaw, when my youngest sibling walked over and sat beside me. At first, their eyes looked completely fine. They began speaking in a lighthearted tone, sharing stories about a genuinely pleasant day, good things recently celebrated, and laughter that had lingered only hours before.",
            "Yet, in the pauses between my keystrokes, I caught an unusual tremor beneath their words. Slowly, I lifted my fingers from the keyboard and turned fully toward them. They confessed to standing at a confusing crossroads: everything on the outside felt joyful, yet somehow, the space inside their chest felt overwhelmingly heavy and sad. It was a paradox hard to explain even to oneself—as if rain were falling quietly beneath a bright, clear sky.",
            "Before coming to me while I was buried in tasks and code, they had poured that quiet ache into their phone screen. In the stillness of their room, they typed an innocent question to an artificial intelligence—to ChatGPT—searching for why someone could feel so lonely in the middle of happiness. Those lines of algorithms replied with a truth they never expected would touch the most fragile corner of their heart: that they were not okay because they simply needed someone who would truly listen, a safe space quietly longed for by the youngest child in the family.",
            "Being the youngest at home often leads everyone to assume you are always cheerful, always fine, and always carrying light shoulders. Yet behind the brightest laughter often hides a quiet exhaustion with nowhere to rest.",
            "Then the cold screen asked one simple question: “All this time, who do you share your stories with the most?”",
            "At that very moment, the wall they had been holding up began to crack. As their fingers typed the answer—“To my second older brother”—they realized who had been home to all their worries all along. Not long after that quiet confession, they came to me. At first, they tried to string words together calmly, retelling their conversation with the answering machine as though sharing an ordinary tale.",
            "Yet the moment that name and role were spoken aloud, their defenses collapsed all at once. Their steady voice suddenly broke. Their shoulders began to tremble, and the tears held back behind a smile spilled over uncontrollably. They sobbed right in front of me—not because any grand tragedy had hurt them that night, but because they had finally arrived at the one place where they no longer needed to pretend to be strong.",
            "My laptop screen stayed lit and those lines of code paused midway, yet that night I learned something far more vital than any program logic: sometimes we do not need to prepare lengthy advice or the wisest answers. Being the second older brother simply means setting my own busyness aside and standing as an open door—a place where my youngest sibling can take off every mask of happiness, cry until the weight is gone, and know that no matter what happens, they will always have someone willing to listen.",
          ],
          quoteId:
            "“Terkadang seorang anak bungsu tidak sedang mencari jawaban yang bijak—ia hanya butuh satu pintu yang selalu terbuka untuk mendengar tangisnya tanpa harus berpura-pura kuat.”",
          quoteEn:
            "“Sometimes the youngest sibling is not looking for wise answers—they simply need one open door willing to listen to their tears without having to pretend to be strong.”",
          cards: [],
          closingTitleId: "Catatan Akhir Bab I",
          closingTitleEn: "Endnote of Chapter I",
          closingBodyId:
            "Kalau suatu hari dunia terasa terlalu bising atau hatimu mendadak sesak tanpa alasan, tidak apa-apa untuk berhenti sebentar. Pintu kamarku selalu terbuka kalau kau butuh teman cerita.",
          closingBodyEn:
            "Whenever the world feels too loud or your chest suddenly grows heavy for no clear reason, it is okay to pause for a while. My door is always open whenever you need someone to talk to.",
        },
      ],
    },
  ],
};

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    if (fs.existsSync(BUNDLED_FILE) && DATA_FILE !== BUNDLED_FILE) {
      fs.copyFileSync(BUNDLED_FILE, DATA_FILE);
    } else {
      fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(DEFAULT_DATA, null, 2),
        "utf8",
      );
    }
  }
}

function normalizeAnthologyData(parsed) {
  let changed = false;
  if (!parsed || typeof parsed !== "object") {
    return { data: JSON.parse(JSON.stringify(DEFAULT_DATA)), changed: true };
  }

  if (!Array.isArray(parsed.series) || parsed.series.length === 0) {
    const legacyChapters = Array.isArray(parsed.chapters)
      ? parsed.chapters
      : DEFAULT_CHAPTERS;
    parsed.series = JSON.parse(JSON.stringify(DEFAULT_DATA.series));
    parsed.series[0].chapters = legacyChapters;
    changed = true;
  }

  const deletedIds = Array.isArray(parsed.deletedSeriesIds)
    ? parsed.deletedSeriesIds
    : [];

  // Pulihkan otomatis judul bawaan (seperti "Senandika Adib" 10 Bab) jika hilang dari penyimpanan lama
  // tanpa menghapus judul cerita baru yang sudah dibuat user
  for (let i = DEFAULT_DATA.series.length - 1; i >= 0; i--) {
    const defSeries = DEFAULT_DATA.series[i];
    const exists = parsed.series.some((s) => s.id === defSeries.id);
    if (!exists && !deletedIds.includes(defSeries.id)) {
      const restored = JSON.parse(JSON.stringify(defSeries));
      if (defSeries.id === "seri-senandika-adib" && Array.isArray(parsed.chapters) && parsed.chapters.length > 0) {
        restored.chapters = parsed.chapters;
      }
      parsed.series.unshift(restored);
      changed = true;
    }
  }

  if (!Array.isArray(parsed.whispers)) {
    parsed.whispers = JSON.parse(JSON.stringify(DEFAULT_DATA.whispers));
    changed = true;
  }

  if (typeof parsed.lanternCount !== "number") {
    parsed.lanternCount = DEFAULT_DATA.lanternCount;
    changed = true;
  }

  return { data: parsed, changed };
}

async function readData() {
  if (redis) {
    try {
      const saved = await redis.get(REDIS_KEY);
      if (saved && typeof saved === "object") {
        const { data: normalized, changed } = normalizeAnthologyData(saved);
        if (changed) {
          await redis.set(REDIS_KEY, normalized);
        }
        return normalized;
      }
      const seed = JSON.parse(JSON.stringify(DEFAULT_DATA));
      await redis.set(REDIS_KEY, seed);
      return seed;
    } catch (err) {
      console.error("Redis read fallback:", err.message);
    }
  }

  ensureDataFile();
  try {
    const raw = await fsp.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    const { data: normalized, changed } = normalizeAnthologyData(parsed);
    if (changed) {
      await writeData(normalized);
    }
    return normalized;
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

async function writeData(data) {
  if (redis) {
    try {
      await redis.set(REDIS_KEY, data);
      return;
    } catch (err) {
      console.error("Redis write fallback:", err.message);
    }
  }
  ensureDataFile();
  await fsp.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

function cleanText(val, maxLen = 2000) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function findChapterLocation(data, chapterId) {
  for (let sIdx = 0; sIdx < data.series.length; sIdx++) {
    const series = data.series[sIdx];
    const cIdx = (series.chapters || []).findIndex((c) => c.id === chapterId);
    if (cIdx !== -1) {
      return { series, sIdx, chapter: series.chapters[cIdx], cIdx };
    }
  }
  return null;
}

/* =========================================================
   API UTAMA ANTOLOGI & MULTI-JUDUL CERITA
   ========================================================= */
app.get("/api/anthology", async (req, res) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");
  res.set("X-Adib-Storage", redis ? "redis" : (process.env.VERCEL ? "tmp-ephemeral" : "local-file"));
  try {
    const data = await readData();
    const firstSeries = data.series[0] || { chapters: [] };
    res.json({
      series: data.series,
      chapters: firstSeries.chapters,
      lanternCount: data.lanternCount,
      whispers: data.whispers,
    });
  } catch {
    res.status(500).json({ error: "Gagal memuat data antologi." });
  }
});

app.post("/api/admin/verify", async (req, res) => {
  const data = await readData();
  const { pin } = req.body;
  if (!isValidAdminPin(pin, data)) {
    return res.status(401).json({ valid: false, error: "PIN Admin salah." });
  }
  res.json({ valid: true });
});

app.post("/api/admin/pin", async (req, res) => {
  const data = await readData();
  const { pin, newPin } = req.body;
  if (!isValidAdminPin(pin, data)) {
    return res.status(401).json({ error: "PIN lama salah." });
  }
  const cleanNew = cleanText(newPin, 40);
  if (cleanNew.length < 4) {
    return res.status(400).json({ error: "PIN baru minimal 4 karakter." });
  }
  data.authorPin = cleanNew;
  await writeData(data);
  res.json({ updated: true });
});

// Tambah Judul Cerita (Seri) Baru
app.post("/api/series", async (req, res) => {
  try {
    const data = await readData();
    if (!isValidAdminPin(req.body.pin, data)) {
      return res.status(401).json({ error: "PIN Admin salah." });
    }
    const titleId = cleanText(req.body.titleId, 140);
    if (!titleId) {
      return res.status(400).json({ error: "Judul cerita wajib diisi." });
    }
    const titleEn = cleanText(req.body.titleEn, 140) || titleId;
    const taglineId = cleanText(req.body.taglineId, 280);
    const taglineEn = cleanText(req.body.taglineEn, 280) || taglineId;

    const newSeries = {
      id: `seri-${Date.now()}`,
      titleId,
      titleEn,
      taglineId,
      taglineEn,
      category: cleanText(req.body.category, 40) || "Seri Baru",
      accent: /^#[0-9a-fA-F]{6}$/.test(req.body.accent)
        ? req.body.accent
        : "#f9e2af",
      chapters: [],
    };

    data.series.push(newSeries);
    await writeData(data);
    res.status(201).json({ seriesItem: newSeries, series: data.series });
  } catch {
    res.status(500).json({ error: "Gagal membuat judul cerita baru." });
  }
});

// Edit Judul Cerita (Seri)
app.put("/api/series/:seriesId", async (req, res) => {
  try {
    const data = await readData();
    if (!isValidAdminPin(req.body.pin, data)) {
      return res.status(401).json({ error: "PIN Admin salah." });
    }
    const target = data.series.find((s) => s.id === req.params.seriesId);
    if (!target) {
      return res.status(404).json({ error: "Judul cerita tidak ditemukan." });
    }

    target.titleId = cleanText(req.body.titleId, 140) || target.titleId;
    target.titleEn = cleanText(req.body.titleEn, 140) || target.titleEn;
    target.taglineId = cleanText(req.body.taglineId, 280);
    target.taglineEn = cleanText(req.body.taglineEn, 280) || target.taglineId;
    target.category = cleanText(req.body.category, 40) || target.category;
    if (/^#[0-9a-fA-F]{6}$/.test(req.body.accent)) {
      target.accent = req.body.accent;
    }

    await writeData(data);
    res.json({ series: data.series });
  } catch {
    res.status(500).json({ error: "Gagal memperbarui judul cerita." });
  }
});

// Hapus Judul Cerita (Seri)
app.delete("/api/series/:seriesId", async (req, res) => {
  try {
    const data = await readData();
    if (!isValidAdminPin(req.body.pin, data)) {
      return res.status(401).json({ error: "PIN Admin salah." });
    }
    if (data.series.length <= 1) {
      return res
        .status(400)
        .json({ error: "Minimal harus tersisa 1 judul cerita." });
    }
    data.deletedSeriesIds = Array.isArray(data.deletedSeriesIds)
      ? data.deletedSeriesIds
      : [];
    if (!data.deletedSeriesIds.includes(req.params.seriesId)) {
      data.deletedSeriesIds.push(req.params.seriesId);
    }
    data.series = data.series.filter((s) => s.id !== req.params.seriesId);
    await writeData(data);
    res.json({ series: data.series });
  } catch {
    res.status(500).json({ error: "Gagal menghapus judul cerita." });
  }
});

/* =========================================================
   API BAB DI DALAM JUDUL CERITA
   ========================================================= */
app.post("/api/chapters", async (req, res) => {
  try {
    const data = await readData();
    if (!isValidAdminPin(req.body.pin, data)) {
      return res.status(401).json({ error: "Akses ditolak. PIN Admin salah." });
    }

    const targetSeries =
      data.series.find((s) => s.id === req.body.seriesId) || data.series[0];
    if (!targetSeries) {
      return res.status(404).json({ error: "Judul cerita tidak ditemukan." });
    }

    const cleanTitleId = cleanText(req.body.titleId, 140);
    const cleanTitleEn = cleanText(req.body.titleEn, 140) || cleanTitleId;
    if (!cleanTitleId) {
      return res.status(400).json({ error: "Judul bab wajib diisi." });
    }

    const pIdList = Array.isArray(req.body.paragraphsId)
      ? req.body.paragraphsId.map((p) => cleanText(p, 3000)).filter(Boolean)
      : [];
    const pEnList = Array.isArray(req.body.paragraphsEn)
      ? req.body.paragraphsEn.map((p) => cleanText(p, 3000)).filter(Boolean)
      : [];

    if (pIdList.length === 0) {
      return res.status(400).json({ error: "Minimal isi 1 paragraf cerita." });
    }

    const nextNum = targetSeries.chapters.length + 1;
    const label = cleanText(req.body.label, 30) || `BAB ${nextNum}`;

    const newChapter = {
      id: `bab-${Date.now()}`,
      category: cleanText(req.body.category, 40) || "Percintaan",
      label,
      titleId: cleanTitleId,
      titleEn: cleanTitleEn,
      bg: /^#[0-9a-fA-F]{6}$/.test(req.body.bg) ? req.body.bg : "#101424",
      accent: /^#[0-9a-fA-F]{6}$/.test(req.body.accent)
        ? req.body.accent
        : "#f9e2af",
      sceneArt: cleanText(req.body.sceneArt, 30) || "city-night",
      sceneCaptionId: cleanText(req.body.sceneCaptionId, 260),
      sceneCaptionEn: cleanText(req.body.sceneCaptionEn, 260),
      highlightPhraseId: cleanText(req.body.highlightPhraseId, 120),
      highlightPhraseEn: cleanText(req.body.highlightPhraseEn, 120),
      likes: 1,
      comments: [],
      paragraphsId: pIdList,
      paragraphsEn: pEnList.length > 0 ? pEnList : pIdList,
      quoteId: cleanText(req.body.quoteId, 600),
      quoteEn: cleanText(req.body.quoteEn, 600),
      cards: [],
      closingTitleId:
        cleanText(req.body.closingTitleId, 120) || `Catatan Akhir ${label}`,
      closingTitleEn:
        cleanText(req.body.closingTitleEn, 120) || `Endnote of ${label}`,
      closingBodyId:
        cleanText(req.body.closingBodyId, 900) ||
        "Terima kasih telah menyusuri bab ini.",
      closingBodyEn:
        cleanText(req.body.closingBodyEn, 900) ||
        "Thank you for walking through this chapter.",
    };

    targetSeries.chapters.push(newChapter);
    await writeData(data);

    res.status(201).json({
      chapter: newChapter,
      series: data.series,
      chapters: targetSeries.chapters,
    });
  } catch {
    res.status(500).json({ error: "Gagal menerbitkan bab baru." });
  }
});

app.put("/api/chapters/:id", async (req, res) => {
  try {
    const data = await readData();
    if (!isValidAdminPin(req.body.pin, data)) {
      return res.status(401).json({ error: "PIN Admin salah." });
    }

    const loc = findChapterLocation(data, req.params.id);
    if (!loc) {
      return res.status(404).json({ error: "Bab tidak ditemukan." });
    }

    const existing = loc.chapter;
    const pIdList = Array.isArray(req.body.paragraphsId)
      ? req.body.paragraphsId.map((p) => cleanText(p, 3000)).filter(Boolean)
      : existing.paragraphsId;
    const pEnList = Array.isArray(req.body.paragraphsEn)
      ? req.body.paragraphsEn.map((p) => cleanText(p, 3000)).filter(Boolean)
      : existing.paragraphsEn;

    const updatedChapter = {
      ...existing,
      category: cleanText(req.body.category, 40) || existing.category,
      label: cleanText(req.body.label, 30) || existing.label,
      titleId: cleanText(req.body.titleId, 140) || existing.titleId,
      titleEn: cleanText(req.body.titleEn, 140) || existing.titleEn,
      bg: /^#[0-9a-fA-F]{6}$/.test(req.body.bg) ? req.body.bg : existing.bg,
      accent: /^#[0-9a-fA-F]{6}$/.test(req.body.accent)
        ? req.body.accent
        : existing.accent,
      sceneArt: cleanText(req.body.sceneArt, 30) || existing.sceneArt,
      sceneCaptionId: cleanText(req.body.sceneCaptionId, 260),
      sceneCaptionEn: cleanText(req.body.sceneCaptionEn, 260),
      highlightPhraseId: cleanText(req.body.highlightPhraseId, 120),
      highlightPhraseEn: cleanText(req.body.highlightPhraseEn, 120),
      paragraphsId: pIdList.length ? pIdList : existing.paragraphsId,
      paragraphsEn: pEnList.length ? pEnList : existing.paragraphsEn,
      quoteId: cleanText(req.body.quoteId, 600),
      quoteEn: cleanText(req.body.quoteEn, 600),
      closingTitleId:
        cleanText(req.body.closingTitleId, 120) || existing.closingTitleId,
      closingTitleEn:
        cleanText(req.body.closingTitleEn, 120) || existing.closingTitleEn,
      closingBodyId:
        cleanText(req.body.closingBodyId, 900) || existing.closingBodyId,
      closingBodyEn:
        cleanText(req.body.closingBodyEn, 900) || existing.closingBodyEn,
    };

    const destSeries = req.body.seriesId
      ? data.series.find((s) => s.id === req.body.seriesId)
      : null;

    if (destSeries && destSeries.id !== loc.series.id) {
      loc.series.chapters.splice(loc.cIdx, 1);
      destSeries.chapters.push(updatedChapter);
    } else {
      loc.series.chapters[loc.cIdx] = updatedChapter;
    }

    await writeData(data);
    res.json({
      series: data.series,
      chapters: (destSeries || loc.series).chapters,
    });
  } catch {
    res.status(500).json({ error: "Gagal memperbarui bab." });
  }
});

app.post("/api/chapters/:id/like", async (req, res) => {
  const data = await readData();
  const loc = findChapterLocation(data, req.params.id);
  if (!loc) return res.status(404).json({ error: "Bab tidak ditemukan." });
  loc.chapter.likes = (loc.chapter.likes || 0) + 1;
  await writeData(data);
  res.json({
    likes: loc.chapter.likes,
    series: data.series,
    chapters: loc.series.chapters,
  });
});

app.post("/api/chapters/:id/comments", async (req, res) => {
  const data = await readData();
  const loc = findChapterLocation(data, req.params.id);
  if (!loc) return res.status(404).json({ error: "Bab tidak ditemukan." });

  const name = cleanText(req.body.name, 45) || "Pembaca Webtoon";
  const message = cleanText(req.body.message, 320);
  if (!message || message.length < 2) {
    return res.status(400).json({ error: "Komentar terlalu singkat." });
  }

  const createdAt = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  loc.chapter.comments = loc.chapter.comments || [];
  loc.chapter.comments.unshift({
    id: Date.now(),
    name,
    message,
    likes: 1,
    createdAt,
  });
  loc.chapter.comments = loc.chapter.comments.slice(0, 60);
  await writeData(data);

  res.status(201).json({
    comments: loc.chapter.comments,
    series: data.series,
    chapters: loc.series.chapters,
  });
});

app.post("/api/chapters/:id/comments/:commentId/like", async (req, res) => {
  const data = await readData();
  const loc = findChapterLocation(data, req.params.id);
  if (!loc) return res.status(404).json({ error: "Bab tidak ditemukan." });
  const cm = (loc.chapter.comments || []).find(
    (c) => String(c.id) === String(req.params.commentId),
  );
  if (!cm) return res.status(404).json({ error: "Komentar tidak ditemukan." });
  cm.likes = (cm.likes || 0) + 1;
  await writeData(data);
  res.json({
    comments: loc.chapter.comments,
    series: data.series,
    chapters: loc.series.chapters,
  });
});

app.post("/api/chapters/reorder", async (req, res) => {
  const data = await readData();
  const { pin, id, direction } = req.body;
  if (!isValidAdminPin(pin, data)) {
    return res.status(401).json({ error: "PIN Admin salah." });
  }
  const loc = findChapterLocation(data, id);
  if (!loc) return res.status(404).json({ error: "Bab tidak ditemukan." });

  const list = loc.series.chapters;
  const idx = loc.cIdx;
  const targetIdx = direction === "up" ? idx - 1 : idx + 1;
  if (targetIdx >= 0 && targetIdx < list.length) {
    const temp = list[idx];
    list[idx] = list[targetIdx];
    list[targetIdx] = temp;
    await writeData(data);
  }
  res.json({ series: data.series, chapters: list });
});

app.delete("/api/chapters/:id", async (req, res) => {
  const data = await readData();
  if (!isValidAdminPin(req.body.pin, data)) {
    return res.status(401).json({ error: "PIN Admin salah." });
  }
  const loc = findChapterLocation(data, req.params.id);
  if (!loc) return res.status(404).json({ error: "Bab tidak ditemukan." });

  loc.series.chapters = loc.series.chapters.filter(
    (ch) => ch.id !== req.params.id,
  );
  await writeData(data);
  res.json({ series: data.series, chapters: loc.series.chapters });
});

app.post("/api/lantern", async (req, res) => {
  try {
    const data = await readData();
    data.lanternCount += 1;
    await writeData(data);
    res.json({ lanternCount: data.lanternCount });
  } catch {
    res.status(500).json({ error: "Gagal menyalakan pelita." });
  }
});

app.post("/api/whispers", async (req, res) => {
  try {
    const name = cleanText(req.body.name, 50) || "Penjelajah Sunyi";
    const message = cleanText(req.body.message, 320);

    if (!message || message.length < 3) {
      return res.status(400).json({ error: "Pesan terlalu singkat." });
    }

    const data = await readData();
    const formattedTime = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    data.whispers.unshift({
      id: Date.now(),
      name,
      message,
      createdAt: formattedTime,
    });
    data.whispers = data.whispers.slice(0, 50);
    await writeData(data);

    res.status(201).json({ whispers: data.whispers });
  } catch {
    res.status(500).json({ error: "Gagal mengirim doa/pesan." });
  }
});

app.delete("/api/whispers/:id", async (req, res) => {
  const data = await readData();
  if (!isValidAdminPin(req.body.pin, data)) {
    return res.status(401).json({ error: "PIN Admin salah." });
  }
  data.whispers = data.whispers.filter(
    (w) => String(w.id) !== String(req.params.id),
  );
  await writeData(data);
  res.json({ whispers: data.whispers });
});

app.post("/api/sync-snapshot", async (req, res) => {
  try {
    const incomingSeries = Array.isArray(req.body?.series) ? req.body.series : null;
    if (!incomingSeries || incomingSeries.length === 0) {
      return res.status(400).json({ error: "Data seri kosong." });
    }
    const data = await readData();
    const byId = new Map(data.series.map((s) => [s.id, s]));
    for (const s of incomingSeries) {
      if (s && typeof s.id === "string" && typeof s.titleId === "string" && Array.isArray(s.chapters)) {
        byId.set(s.id, s);
      }
    }
    const merged = Array.from(byId.values());
    const { data: normalized } = normalizeAnthologyData({ ...data, series: merged });
    await writeData(normalized);
    res.json({ series: normalized.series });
  } catch {
    res.status(500).json({ error: "Gagal menyinkronkan cadangan." });
  }
});

app.get("*", (req, res) => {
  const publicIndex = path.join(__dirname, "public", "index.html");
  if (fs.existsSync(publicIndex)) {
    return res.sendFile(publicIndex);
  }
  res.sendFile(path.join(__dirname, "index.html"));
});

if (require.main === module) {
  app.listen(PORT, () => {
    ensureDataFile();
    console.log(
      `Senandika Adib (Multi-Series & Webtoon Edition) aktif di http://localhost:${PORT}`,
    );
  });
}

module.exports = app;
