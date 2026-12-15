const express = require("express");
const fs = require("fs");
const path = require("path");
const { Redis } = require("@upstash/redis");

const app = express();
const PORT = process.env.PORT || 3000;
const DEFAULT_PIN = process.env.AUTHOR_PIN || "adib2026";

const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "anthology.json");
const REDIS_KEY = "senandika_adib_anthology_v2";

// Otomatis aktif jika Environment Variables Upstash Redis diisi di Vercel
const redisUrl =
  process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const redisToken =
  process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const redis =
  redisUrl && redisToken
    ? new Redis({ url: redisUrl, token: redisToken })
    : null;

app.use(express.json({ limit: "4mb" }));
app.use(express.static(path.join(__dirname, "public")));

const DEFAULT_ANTHOLOGY = {
  schemaVersion: 2,
  authorPin: DEFAULT_PIN,
  lanternCount: 64,
  chapters: [
    {
      id: "bab-1",
      category: "Percintaan",
      label: "EPISODE 01",
      titleId: "Di Antara Riuh Kota dan Nama yang Tak Sengaja Singgah",
      titleEn: "Amidst a Restless City and a Name That Unexpectedly Stayed",
      bg: "#090d1a",
      accent: "#7aa2f7",
      sceneArt: "city-night",
      sceneCaptionId:
        "“Malam itu, lampu-lampu kota tetap menyala seperti biasa—namun entah sejak kapan, satu nama mulai menetap paling terang di kepalaku.”",
      sceneCaptionEn:
        "“That night, the city lights glowed as usual—yet somewhere along the way, one name began shining brightest in my mind.”",
      highlightPhraseId: "menyerahkan sebilah pisau ke tangan orang lain",
      highlightPhraseEn: "placing a blade into another person’s hands",
      likes: 128,
      comments: [
        {
          id: 101,
          name: "Pembaca Tengah Malam",
          message:
            "Paragraf pembukanya ngena banget! Berasa lagi baca Webtoon romansa slice-of-life pas hujan.",
          likes: 42,
          createdAt: "Hari ini",
        },
        {
          id: 102,
          name: "Raka",
          message:
            "Relate banget sama bagian bangun tembok logika biar nggak gampang patah lagi.",
          likes: 19,
          createdAt: "Hari ini",
        },
      ],
      paragraphsId: [
        "Namaku Adib. Di antara riuh kota yang tak pernah benar-benar tidur, aku pernah mempercayai satu hukum sunyi: jatuh cinta pada seseorang adalah cara paling elegan untuk menyerahkan sebilah pisau ke tangan orang lain, lalu berdoa dalam diam agar ia takkan pernah menghujamkannya tepat ke dadamu.",
        "Sudah terlalu lama pintu hatiku kupalang rapat dengan kayu-kayu logika yang keras. Setiap kali seseorang datang membawa kehangatan, kepalaku seketika memutar ulang rekaman-rekaman lama yang berdebu: janji-janji manis yang menguap bahkan sebelum embun subuh turun, percakapan hangat yang perlahan kehilangan tanda tanya, hingga punggung yang menjauh tanpa pernah sempat mengucapkan pamit.",
        "“Kamu terlalu sering mikir kemungkinan terburuk sebelum melangkah, Dib,” ujar seorang teman suatu sore sambil mengaduk kopi yang mulai dingin. Aku hanya tersenyum tipis waktu itu, menyembunyikan kenyataan bahwa kewaspadaan itu adalah satu-satunya baju zirah yang membuatku tetap utuh.",
        "Namun hidup selalu punya selera humor yang tak terduga. Tepat ketika aku merasa sudah sangat nyaman berjalan sendirian tanpa menggantungkan bahagia pada siapa pun, semesta justru mempertemukanku denganmu—seseorang yang datang tanpa mengetuk keras, tanpa janji muluk, namun perlahan menggeser seluruh poros tenangkanku.",
        "Awalnya semua terasa biasa saja. Hanya sapaan singkat di sela kesibukan, obrolan ringan tentang hal-hal remeh di pinggir hari, dan tawa kecil yang muncul tanpa direncanakan. Tidak ada kembang api yang meledak di langit, tidak ada adegan dramatis seperti di layar bioskop.",
        "Justru karena kesederhanaan itulah pertahananku lengah. Tanpa kusadari, aku mulai menanti notif pesanmu di sela jam kerja, mulai mengingat detail-detail kecil tentang hal yang kau sukai, dan diam-diam tersenyum sendiri setiap kali namamu terlintas di tengah hari yang melelahkan.",
        "Malam ini, di depan jendela kamar yang terbuka menatap lampu-lampu kota, aku menuliskan episode pertama ini dengan satu pengakuan jujur: tembok tinggi yang selama ini kubangun ternyata mulai retak—dan untuk pertama kalinya setelah sekian lama, aku tidak berniat menambalnya kembali.",
      ],
      paragraphsEn: [
        "My name is Adib. Amidst a restless city that never truly sleeps, I once believed in one quiet rule: falling in love with someone is the most graceful way of placing a blade into another person’s hands, then silently praying they will never drive it straight into your chest.",
        "For far too long, I bolted the doors of my heart with heavy timber made of logic. Whenever someone arrived carrying warmth, my mind instantly replayed dusty old tapes: sweet promises evaporating before dawn’s dew settled, warm conversations slowly losing their curiosity, and a silhouette walking away without ever offering a farewell.",
        "“You always calculate the worst-case scenario before taking a single step, Dib,” a friend told me one evening while stirring cooling coffee. I only offered a faint smile back then, hiding the truth that vigilance was the only armor keeping me whole.",
        "Yet life has an unpredictable sense of humor. Just when I felt completely settled walking alone without anchoring my happiness to anyone, the universe introduced me to you—someone who arrived without pounding on the door, without grand promises, yet slowly shifted the entire axis of my calm.",
        "At first, everything felt ordinary. Just brief greetings between busy hours, lighthearted chats about trivial things at the edge of the day, and unplanned laughter. There were no fireworks bursting across the sky, no dramatic scenes straight out of a cinema screen.",
        "Precisely because of that simplicity, my guard slipped. Without realizing it, I began waiting for your messages between work hours, remembering tiny details about the things you loved, and smiling quietly to myself whenever your name crossed my mind during an exhausting afternoon.",
        "Tonight, standing before an open window overlooking the city lights, I write this opening episode with one honest confession: the high walls I had built for years are finally cracking—and for the first time in a long time, I have no intention of patching them up.",
      ],
      quoteId:
        "“Aku tidak pernah membenci cinta. Aku hanya menunggu seseorang yang membuatku lupa mengapa dulu aku begitu takut untuk percaya.”",
      quoteEn:
        "“I have never hated love. I was merely waiting for someone who makes me forget why I was ever afraid to trust.”",
      cards: [
        {
          fearId: "“Bagaimana jika akhirnya patah lagi?”",
          fearEn: "“What if it ends in heartbreak again?”",
          courageId:
            "“Patah hati bukan bukti kelemahan, melainkan tanda bahwa aku pernah cukup berani untuk merasa sepenuhnya hidup.”",
          courageEn:
            "“Heartbreak is not proof of weakness; it is evidence that I was once brave enough to feel entirely alive.”",
        },
        {
          fearId: "“Bagaimana jika aku belum sepenuhnya siap?”",
          fearEn: "“What if I am not entirely ready yet?”",
          courageId:
            "“Manusia tidak harus menunggu sempurna untuk mencintai. Sebagian luka memang sembuh sambil berjalan beriringan.”",
          courageEn:
            "“We need not wait to be flawless to be loved. Some wounds heal while walking side by side.”",
        },
        {
          fearId: "“Bukankah sendirian jauh lebih aman?”",
          fearEn: "“Isn’t solitude far safer?”",
          courageId:
            "“Kapal memang selalu aman di pelabuhan, tetapi bukan untuk berdiam di sana kapal itu dibangun.”",
          courageEn:
            "“A ship is always safe in the harbor, yet that is not what ships were ever built for.”",
        },
      ],
      closingTitleId: "Catatan Akhir Episode 01 — Retakan Pertama",
      closingTitleEn: "Endnote of Episode 01 — The First Fracture",
      closingBodyId:
        "Aku belum sepenuhnya berlari, tetapi malam ini aku berhenti mengunci pintu dari dalam. Itu sudah cukup sebagai awal cerita.",
      closingBodyEn:
        "I am not yet running forward, yet tonight I stopped locking the door from the inside. That alone is enough to begin.",
    },
    {
      id: "bab-2",
      category: "Motivasi",
      label: "EPISODE 02",
      titleId: "Menaklukkan Badai di Dalam Kepala Sendiri",
      titleEn: "Conquering the Storm Inside My Own Head",
      bg: "#0b111e",
      accent: "#94e2d5",
      sceneArt: "sunrise-peak",
      sceneCaptionId:
        "“Tidak ada sorak sorai di tengah malam yang sunyi—hanya langkah kaki yang menolak berhenti sebelum fajar tiba.”",
      sceneCaptionEn:
        "“There is no applause in the quiet of midnight—only footsteps refusing to stop before dawn arrives.”",
      highlightPhraseId: "menyerah tidak pernah menjadi pilihan",
      highlightPhraseEn: "surrender was never an option",
      likes: 114,
      comments: [
        {
          id: 201,
          name: "Pejuang Subuh",
          message:
            "Kalimat soal mengendalikan layar kapal pas angin kencang itu tamparan lembut tapi bikin semangat lagi.",
          likes: 31,
          createdAt: "Hari ini",
        },
      ],
      paragraphsId: [
        "Sebelum kita berbicara lebih jauh tentang cinta dan orang lain, ada satu pertarungan sunyi yang harus kumenangkan terlebih dahulu: pertarungan melawan suara-suara pesimis di dalam kepalaku sendiri.",
        "Ada hari-hari di mana langkah terasa begitu berat, rencana yang disusun rapi mendadak berantakan, dan rasa ragu terhadap kemampuan diri sendiri datang bertamu tanpa diundang. Di titik-titik sepi seperti itu, tidak ada tepuk tangan penyemangat; yang ada hanya keheningan kamar dan detak jam yang seolah menagih pembuktian.",
        "Aku teringat bagaimana aku harus memaksa diriku sendiri bangkit berkali-kali saat keadaan tidak berpihak. Menelan kekecewaan diam-diam, merapikan lagi kepingan semangat yang sempat jatuh, lalu melangkah keluar pintu esok paginya dengan wajah seolah semalam tidak terjadi badai apa-apa.",
        "Dari malam-malam panjang penuh peluh dan doa itulah aku belajar satu prinsip yang kupegang erat hingga hari ini: kita tidak selalu bisa mengendalikan arah angin kehidupan, tetapi kita selalu punya kendali penuh untuk mengatur layar agar kapal tetap melaju.",
        "Setiap kegagalan yang dulu kutangisi ternyata sedang melatih bahuku agar cukup kokoh memikul tanggung jawab yang lebih besar di masa depan. Setiap penolakan ternyata sedang mengarahkanku ke pintu yang jauh lebih tepat.",
        "Aku menulis episode ini sebagai pengingat bagi diriku sendiri—dan bagi siapa pun yang sedang membaca baris ini di tengah rasa lelahnya—bahwa menyerah tidak pernah menjadi pilihan. Selama napas masih berembus, selama doa masih terpanjat, selalu ada jalan pulang menuju cahaya.",
        "Sebab lelaki yang pantas mencintai seseorang dengan tulus adalah lelaki yang lebih dulu berdamai dengan perjuangannya sendiri, yang tahu ke mana kakinya melangkah bahkan ketika langit sedang mendung.",
      ],
      paragraphsEn: [
        "Before speaking any further about love and other souls, there was one quiet battle I had to win first: the battle against pessimistic voices inside my own head.",
        "There were days when every step felt heavy, carefully laid plans suddenly unraveled, and self-doubt arrived uninvited. In those solitary hours, there was no applause cheering me on—only a quiet room and the ticking clock demanding proof of resilience.",
        "I remember forcing myself to rise time and again whenever circumstances refused to cooperate. Swallowing disappointment silently, gathering scattered pieces of resolve, and walking out the door the next morning as though no storm had raged the night before.",
        "From those long nights of sweat and prayer, I learned one principle I hold fast to today: we cannot always control the winds of life, yet we always hold full command over how we trim our sails.",
        "Every failure I once wept over was quietly strengthening my shoulders to carry greater responsibilities ahead. Every closed door was subtly steering me toward the threshold meant for me.",
        "I write this episode as a reminder to myself—and to anyone reading these lines amidst exhaustion—that surrender was never an option. So long as breath remains and prayers still rise, there is always a path leading back toward the light.",
        "For a man worthy of loving someone sincerely is a man who has first made peace with his own struggles, knowing where his feet are headed even beneath overcast skies.",
      ],
      quoteId:
        "“Bintang tidak pernah mengeluh pada gelapnya malam, sebab ia tahu justru di dalam pekat itulah cahayanya paling bermakna.”",
      quoteEn:
        "“A star never complains about the darkness of night, knowing that within that very shadow its light shines clearest.”",
      cards: [],
      closingTitleId: "Catatan Akhir Episode 02 — Kompas Diri",
      closingTitleEn: "Endnote of Episode 02 — Inner Compass",
      closingBodyId:
        "Terima kasih untuk diriku sendiri yang sudah bertahan sejauh ini tanpa pernah meninggalkan gelanggang.",
      closingBodyEn:
        "Thank you to myself for enduring this far without ever abandoning the arena.",
    },
    {
      id: "bab-3",
      category: "Percintaan",
      label: "EPISODE 03",
      titleId: "Tentang Senyummu yang Mengacaukan Segala Logika",
      titleEn: "About Your Smile That Undid All My Logic",
      bg: "#141022",
      accent: "#f5c2e7",
      sceneArt: "rain-cafe",
      sceneCaptionId:
        "“Di balik kaca jendela yang berembun gerimis, satu notifikasi pesanmu sanggup mengubah seluruh sore menjadi hangat.”",
      sceneCaptionEn:
        "“Behind a windowpane misted with drizzle, a single message from you turned the entire afternoon warm.”",
      highlightPhraseId: "kamu adalah pengecualian yang paling indah",
      highlightPhraseEn: "you are the most beautiful exception",
      likes: 156,
      comments: [
        {
          id: 301,
          name: "Nadia",
          message:
            "Adegan salah tingkah baca ulang chat berkali-kali itu lucu banget sih, manis parah!",
          likes: 54,
          createdAt: "Hari ini",
        },
      ],
      paragraphsId: [
        "Jika seseorang bertanya sejak kapan tepatnya rasa suka ini tumbuh, sejujurnya aku tidak punya tanggal pasti di kalender untuk ditunjuk. Ia tidak datang seperti petir yang menyambar tiba-tiba, melainkan seperti gerimis sore yang tahu-tahu sudah membasahi seluruh halaman.",
        "Aku masih ingat betul momen-momen sederhana itu: cara matamu berbinar saat menceritakan hal yang membuatmu antusias, nada suaramu yang lembut ketika menanyakan apakah hariku berjalan baik, hingga tawa lepasmu yang seketika sanggup meruntuhkan seluruh kepenatanku.",
        "Lucu rasanya melihat diriku sendiri. Lelaki yang biasanya paling tenang dan penuh perhitungan ini mendadak bisa salah tingkah hanya karena satu pesan singkat darimu. Aku bisa membaca ulang kalimatmu berkali-kali, menimbang balasan terbaik agar tidak terdengar terlalu kaku namun juga tidak terlalu terburu-buru.",
        "“Kenapa senyum-senyum sendiri lihat layar HP?” goda temanku suatu malam. Aku buru-buru mengunci layar ponsel dan berdehem pelan, mencoba memasang wajah datar yang sayangnya gagal total menyembunyikan rona hangat di telinga.",
        "Bersamamu, aku menemukan kenyamanan yang tidak perlu dibuat-buat. Aku tidak harus berpura-pura menjadi sosok yang serba sempurna atau selalu kuat. Di hadapanmu, aku boleh bercerita tentang mimpi-mimpiku yang paling liar sekaligus kekhawatiranku yang paling manusiawi.",
        "Aku mulai menyadari satu hal yang selama ini kucari dalam diam: jatuh cinta ternyata bukan tentang mencari seseorang yang tidak punya kekurangan, melainkan menemukan seseorang yang membuatmu ingin menjadi pribadi yang lebih baik setiap harinya.",
        "Di antara jutaan aturan logika yang pernah kubuat untuk melindungi hati dari patah, akhirnya aku mengaku kalah—kamu adalah pengecualian yang paling indah.",
      ],
      paragraphsEn: [
        "If someone asked when exactly this fondness began to grow, honestly I would have no exact date on a calendar to point toward. It did not strike like sudden lightning, but arrived like an evening drizzle that quietly soaked the entire courtyard before anyone noticed.",
        "I still remember those simple moments vividly: the way your eyes lit up while talking about things that excited you, the gentle tone in your voice asking whether my day went well, and your effortless laugh that instantly dissolved all my weariness.",
        "It feels almost comical watching myself lately. A man usually composed and calculating suddenly turns bashful over a single short message from you. I catch myself rereading your words several times, weighing the right reply so it sounds neither too stiff nor too rushed.",
        "“Why are you smiling at your phone screen like that?” a friend teased one night. I quickly locked my screen and cleared my throat, attempting a stoic expression that failed miserably to hide the warmth rising in my ears.",
        "With you, I discovered an ease that required no performance. I did not have to pretend to be flawless or perpetually invincible. Before you, I was allowed to share my wildest dreams alongside my most human anxieties.",
        "I began realizing the very thing I had silently searched for: falling in love is never about finding someone without flaws, but finding someone who inspires you to become a better soul every single day.",
        "Among millions of logical rules I once drafted to shield my heart from breaking, I finally surrender—you are the most beautiful exception.",
      ],
      quoteId:
        "“Dari sekian banyak kebetulan di dunia ini, mengenalmu adalah satu-satunya kebetulan yang ingin kuperjuangkan menjadi selamanya.”",
      quoteEn:
        "“Out of countless coincidences in this world, knowing you is the one coincidence I wish to fight for until forever.”",
      cards: [],
      closingTitleId: "Catatan Akhir Episode 03 — Pengakuan Sunyi",
      closingTitleEn: "Endnote of Episode 03 — Quiet Confession",
      closingBodyId:
        "Semoga semesta selalu menjaga senyummu tetap utuh, bahkan di hari-hari yang paling berat sekalipun.",
      closingBodyEn:
        "May the universe always keep your smile intact, even on the heaviest of days.",
    },
    {
      id: "bab-4",
      category: "Sahabat & Keluarga",
      label: "EPISODE 04",
      titleId: "Empat Nama yang Menjadi Rumah: Dira, Aulia, Dion, dan Ezzy",
      titleEn: "Four Names That Became Home: Dira, Aulia, Dion, and Ezzy",
      bg: "#16130e",
      accent: "#f9e2af",
      sceneArt: "four-stars",
      sceneCaptionId:
        "“Empat bintang yang membentuk satu rasi—Dira, Aulia, Dion, dan Ezzy. Tidak sedarah, namun selamanya keluarga.”",
      sceneCaptionEn:
        "“Four stars forming one constellation—Dira, Aulia, Dion, and Ezzy. Not bound by blood, yet family forever.”",
      highlightPhraseId: "Dira, Aulia, Dion, dan Ezzy",
      highlightPhraseEn: "Dira, Aulia, Dion, and Ezzy",
      likes: 215,
      comments: [
        {
          id: 401,
          name: "Dira, Aulia, Dion & Ezzy",
          message:
            "Terharu banget bacanya Dib! Sehat dan sukses bareng-bareng sampai tua nanti ya!",
          likes: 88,
          createdAt: "Baru saja",
        },
        {
          id: 402,
          name: "Pengunjung Senja",
          message:
            "Episode favorit! Punya 4 sahabat kayak gini beneran harta paling mahal di dunia.",
          likes: 37,
          createdAt: "Hari ini",
        },
      ],
      paragraphsId: [
        "Perjalanan hidup tidak pernah hanya tentang kisah romansa dua insan. Ada satu episode khusus dalam hidupku yang berdiri kokoh sebagai fondasi tempatku pulang setiap kali dunia terasa terlalu bising—dan fondasi itu memiliki empat nama yang sudah kuanggap sebagai keluarga sendiri: Dira, Aulia, Dion, dan Ezzy.",
        "Kami memang tidak lahir dari rahim yang sama, tidak pula berbagi nama belakang di kartu keluarga. Namun kebersamaan melewati fase-fase tersulit hidup telah mengikat kami jauh lebih erat daripada sekadar status pertemanan biasa. Kalian adalah saksi hidup dari setiap versi diriku—dari masa-masa paling konyol hingga titik terendah ketika aku nyaris kehilangan arah.",
        "Untuk Dira, terima kasih selalu menjadi suara yang menenangkan dan pengingat yang tulus di saat langkahku mulai tergesa. Semoga segala lelah yang sering kau simpan rapat di balik senyummu dibalas semesta dengan kelapangan rezeki, kesehatan yang prima, serta kebahagiaan yang tak pernah putus.",
        "Untuk Aulia, terima kasih atas ketulusan dan kepedulian yang selalu hadir tanpa diminta, membuat setiap obrolan terasa hangat seperti pulang ke meja makan keluarga. Doa terbaikku selalu menyertai setiap mimpimu—semoga setiap langkahmu dimudahkan, hatimu selalu dijaga dari luka, dan segala harapan baikmu terwujud satu per satu.",
        "Untuk Dion, saudara seperjuangan yang selalu siap pasang badan dan mencairkan suasana bahkan di hari paling runyam sekalipun. Semoga karier, usaha, dan setiap rencana besar yang sedang kau rintis diberi jalan yang lapang, dijauhkan dari segala marabahaya, dan selalu dikelilingi orang-orang yang tulus.",
        "Untuk Ezzy, terima kasih sudah menjadi teman diskusi, tempat berbagi tawa tanpa topeng, dan penguat di kala situasi terasa berat. Doaku untukmu agar semesta senantiasa melimpahkan keberkahan dalam setiap langkahmu, kesehatan bagi keluargamu, serta ketenangan hati dalam meraih cita-cita tertinggimu.",
        "Ke mana pun kelak takdir membawa kita masing-masing mengejar masa depan, satu hal yang tidak akan pernah berubah dalam doaku setiap malam: semoga Dira, Aulia, Dion, dan Ezzy selalu diberi umur panjang yang berkah, kesehatan, kesuksesan, dan kebahagiaan sejati. Terima kasih sudah menjadi keluarga terbaik yang pernah kupunya.",
      ],
      paragraphsEn: [
        "Life’s journey is never solely about romance between two people. There is one sacred episode in my life standing tall as the foundation I return to whenever the world grows too loud—and that foundation bears four names I already hold as my own family: Dira, Aulia, Dion, and Ezzy.",
        "We were not born of the same womb, nor do we share a surname on paper. Yet walking side by side through life’s hardest seasons has bound us far tighter than ordinary friendship ever could. You are living witnesses to every version of me—from my silliest days to my lowest valleys when I nearly lost my compass.",
        "To Dira, thank you for always being a steady voice and a sincere reminder whenever my footsteps grew hasty. May every quiet exhaustion hidden behind your smile be rewarded by the universe with abundant grace, vibrant health, and unbroken joy.",
        "To Aulia, thank you for your genuine warmth and care that always arrived unasked, making every conversation feel like coming home to a family dinner table. My best prayers follow every dream you hold—may your path be smoothed, your heart shielded from sorrow, and every hope fulfilled one by one.",
        "To Dion, a brother-in-arms always ready to stand shoulder to shoulder and lighten the room even on the most chaotic days. May your career, endeavors, and every grand plan you are building be granted wide open doors, kept safe from harm, and surrounded by sincere souls.",
        "To Ezzy, thank you for being a trusted sounding board, a companion in unmasked laughter, and a pillar of strength when days grew heavy. My prayer for you is that the universe blesses every stride you take, grants health to your family, and brings deep peace as you reach your highest aspirations.",
        "Wherever destiny may eventually lead each of us in pursuit of tomorrow, one vow will never leave my nightly prayers: may Dira, Aulia, Dion, and Ezzy always be blessed with long, meaningful lives, enduring health, success, and true happiness. Thank you for being the finest family I could ever ask for.",
      ],
      quoteId:
        "“Keluarga tidak selalu tentang ikatan darah, melainkan tentang siapa yang tetap menggenggam tanganmu saat seluruh dunia memilih melangkah pergi.”",
      quoteEn:
        "“Family is not always defined by blood, but by those who still hold your hand when the rest of the world chooses to walk away.”",
      cards: [],
      closingTitleId: "Doa Khusus untuk Keluarga Pilihanku",
      closingTitleEn: "A Special Prayer for My Chosen Family",
      closingBodyId:
        "Sehat selalu, sukses selalu, dan bahagia selalu untuk Dira, Aulia, Dion, dan Ezzy. Kita tumbuh dan menang bersama.",
      closingBodyEn:
        "Always healthy, always thriving, and always happy for Dira, Aulia, Dion, and Ezzy. We grow and triumph together.",
    },
    {
      id: "bab-5",
      category: "Doa & Kenangan",
      label: "EPISODE 05",
      titleId: "Terima Kasih Pernah Singgah, Semoga Bahagiamu Utuh",
      titleEn: "Thank You for Passing Through, May Your Happiness Be Whole",
      bg: "#12101c",
      accent: "#b4befe",
      sceneArt: "paper-lanterns",
      sceneCaptionId:
        "“Melepaskan tanpa dendam, mendoakan dari kejauhan dengan hati yang sudah sepenuhnya lapang.”",
      sceneCaptionEn:
        "“Letting go without bitterness, praying from afar with a heart completely at peace.”",
      highlightPhraseId: "mendoakan kebahagiaanmu tanpa sedikit pun rasa benci",
      highlightPhraseEn:
        "praying for your happiness without a trace of bitterness",
      likes: 143,
      comments: [
        {
          id: 501,
          name: "Awan Senja",
          message:
            "Dewasa banget sudut pandangnya. Berdamai sama masa lalu emang cara terbaik buat melangkah maju.",
          likes: 29,
          createdAt: "Hari ini",
        },
      ],
      paragraphsId: [
        "Dalam buku kehidupan setiap manusia, selalu ada halaman-halaman yang ditulis bersama seseorang yang pernah begitu dekat, pernah saling bertukar cerita hingga larut malam, namun pada akhirnya harus berjalan di persimpangan jalan yang berbeda.",
        "Dulu, ketika jarak perlahan tumbuh di antara kita dan sapaan hangat berubah menjadi keheningan yang canggung, aku sempat bertanya-tanya di bagian mana cerita kita mulai kehilangan nadanya. Ada rasa sesak yang wajar ketika kebiasaan baik harus berakhir tanpa pesta perpisahan.",
        "Namun waktu memiliki cara yang lembut untuk menyembuhkan dan menjernihkan pandangan. Setelah semua riuh emosi mereda, yang tersisa di dalam dadaku bukanlah kemarahan atau penyesalan, melainkan rasa terima kasih yang tulus.",
        "Terima kasih karena pernah hadir di salah satu fase hidupku, pernah menjadi alasan di balik tawa-tawa sederhana, dan secara tidak langsung mengajarkanku banyak hal tentang arti kedewasaan, kesabaran, serta cara menghargai perasaan.",
        "Tidak semua orang yang masuk ke dalam hidup kita ditakdirkan untuk menetap hingga episode terakhir. Sebagian hadir sebagai guru yang memperkaya jiwa, lalu melanjutkan perjalanan mereka menuju takdir yang memang disiapkan untuk mereka.",
        "Malam ini aku menutup lembar kenangan itu dengan senyum paling lapang. Dari kejauhan, aku mendoakan kebahagiaanmu tanpa sedikit pun rasa benci: semoga segala urusanmu dilancarkan, hatimu selalu dikelilingi ketenangan, dan kelak kau menemukan rumah terbaik tempat jiwamu berlabuh.",
        "Kita mungkin tidak lagi berjalan di jalur yang sama, tetapi jejak kebaikan yang pernah ada akan selalu kusimpan dengan penuh hormat.",
      ],
      paragraphsEn: [
        "In the book of every human life, there are always pages written alongside someone who was once deeply close, sharing stories late into the night, yet eventually walking down separate crossroads.",
        "Once, when distance slowly grew between us and warm greetings turned into awkward silence, I wondered where our story had lost its melody. There was a natural ache when cherished routines had to end without a farewell.",
        "Yet time possesses a gentle way of healing and clarifying our vision. After all the emotional noise settled, what remained inside my chest was neither anger nor regret, but sincere gratitude.",
        "Thank you for being part of a chapter in my life, for being the reason behind simple laughter, and for quietly teaching me so much about maturity, patience, and how to honor human feelings.",
        "Not everyone who enters our lives is meant to stay until the final episode. Some arrive as teachers who enrich our souls, then continue onward toward the destiny prepared specifically for them.",
        "Tonight I close that page of memories with an open, peaceful smile. From afar, I find myself praying for your happiness without a trace of bitterness: may all your paths be smoothed, your heart surrounded by peace, and may you find the finest home where your soul anchors.",
        "We may no longer walk the same road, yet the kindness we once shared will always be remembered with quiet respect.",
      ],
      quoteId:
        "“Kedewasaan sejati adalah ketika kita mampu mendoakan seseorang yang pernah singgah agar tetap bahagia, meski bukan lagi kita alasannya.”",
      quoteEn:
        "“True maturity is being able to pray for someone who once stayed to remain happy, even when we are no longer the reason behind it.”",
      cards: [],
      closingTitleId: "Catatan Akhir Episode 05 — Berdamai dengan Jejak",
      closingTitleEn: "Endnote of Episode 05 — Peace with Past Footprints",
      closingBodyId:
        "Semoga segala hal baik senantiasa menemukan jalan menuju hidupmu, di mana pun kamu berada hari ini.",
      closingBodyEn:
        "May all good things always find their way into your life, wherever you are today.",
    },
    {
      id: "bab-6",
      category: "Motivasi",
      label: "EPISODE 06",
      titleId: "Langkah Pelan Menuju Versi Terbaik Diri",
      titleEn: "Unhurried Steps Toward the Best Version of Myself",
      bg: "#0c1519",
      accent: "#89dceb",
      sceneArt: "sunrise-peak",
      sceneCaptionId:
        "“Akar yang menghunjam tenang ke dalam bumi tidak pernah iri pada bunga yang mekar tergesa.”",
      sceneCaptionEn:
        "“Roots anchoring quietly into the earth never envy flowers that bloom in haste.”",
      highlightPhraseId:
        "bertumbuh tidak pernah menuntutmu berlari paling cepat",
      highlightPhraseEn: "growing never demands that you run the fastest",
      likes: 109,
      comments: [],
      paragraphsId: [
        "Sering kali kita terlalu keras menghakimi diri sendiri hanya karena membandingkan garis start kita dengan garis finis orang lain. Di era ketika semua orang tampak berlari kencang memamerkan pencapaian, melangkah pelan kerap terasa seperti sebuah ketertinggalan.",
        "Aku pun pernah terjebak dalam perlombaan semu itu—terburu-buru ingin segera sampai, cemas melihat orang lain lebih dulu tiba, hingga lupa mensyukuri seberapa jauh kaki ini sebenarnya sudah melangkah dari titik awal.",
        "Suatu sore aku berhenti sejenak dan menengok ke belakang. Ternyata aku yang hari ini sudah jauh lebih tenang dibandingkan aku yang setahun lalu. Aku lebih pandai memilah mana hal yang layak diperjuangkan dan mana kebisingan yang cukup dilepaskan dengan senyuman.",
        "Aku mulai belajar bahwa bertumbuh tidak pernah menuntutmu berlari paling cepat; ia hanya memintamu untuk tidak berhenti melangkah meski langkahmu kecil. Pohon paling rindang sekalipun membutuhkan waktu bertahun-tahun dalam sunyi untuk menancapkan akarnya dalam-dalam ke bumi.",
        "Setiap pagi adalah kesempatan baru untuk memperbaiki hal-hal yang kemarin masih kurang, untuk bekerja lebih jujur, mencintai lebih tulus, dan memperlakukan diri sendiri dengan lebih ramah.",
        "Jika hari ini langkahmu terasa pelan, tidak apa-apa. Tarik napas dalam-dalam, rapikan kembali niatmu, lalu lanjutkan perjalanan dengan kepala tegak.",
        "Sebab masa depan yang indah sedang dibangun dari ketekunan-ketekunan kecil yang kau rawat hari ini tanpa banyak sorak-sorai.",
      ],
      paragraphsEn: [
        "Too often we judge ourselves harshly simply by comparing our starting line with someone else’s finish line. In an age where everyone seems to sprint forward showcasing milestones, walking at a steady pace can feel like falling behind.",
        "I too once fell into that illusionary race—rushing to arrive immediately, anxious watching others reach their destinations first, forgetting to appreciate how far my own feet had already traveled from the beginning.",
        "One afternoon I paused and looked back. The person I am today is far calmer than the person I was a year ago. I have grown wiser at discerning what is worth fighting for and what noise is best released with a quiet smile.",
        "I began learning that growing never demands that you run the fastest; it simply asks that you never stop moving forward, even in small steps. Even the tallest, most sheltering tree takes years in silence to anchor its roots deep into the earth.",
        "Every morning is a fresh canvas to mend what fell short yesterday, to work more honestly, to love more sincerely, and to treat oneself with greater kindness.",
        "If your stride feels slow today, that is alright. Take a deep breath, realign your intention, and continue your journey with your head held high.",
        "For a bright tomorrow is quietly built out of small consistencies tended today without fanfare.",
      ],
      quoteId:
        "“Jangan terburu-buru mekar hanya demi dipuji mata yang lewat; pastikan akarmu cukup kuat agar tak tumbang saat angin kencang bertiup.”",
      quoteEn:
        "“Do not rush to bloom merely for passing eyes; ensure your roots run deep enough not to fall when strong winds blow.”",
      cards: [],
      closingTitleId: "Catatan Akhir Episode 06 — Merawat Proses",
      closingTitleEn: "Endnote of Episode 06 — Tending the Process",
      closingBodyId:
        "Pelan-pelan saja, yang penting arahnya benar dan hatinya tetap utuh.",
      closingBodyEn:
        "Take it one unhurried step at a time, so long as the direction is true and the heart stays whole.",
    },
    {
      id: "bab-7",
      category: "Percintaan",
      label: "EPISODE 07",
      titleId: "Jika Kali Ini Jatuh Cinta Lagi, Aku Siap Menjaganya",
      titleEn: "If I Fall in Love Again This Time, I Am Ready to Guard It",
      bg: "#1c1118",
      accent: "#f38ba8",
      sceneArt: "city-night",
      sceneCaptionId:
        "“Bukan lagi genggaman yang gemetar karena takut kehilangan, melainkan tangan yang mantap menemani langkahmu.”",
      sceneCaptionEn:
        "“No longer hands trembling out of fear of loss, but steady palms walking beside your stride.”",
      highlightPhraseId: "memilihmu dengan kesadaran penuh",
      highlightPhraseEn: "choosing you with complete awareness",
      likes: 179,
      comments: [
        {
          id: 701,
          name: "Salsa",
          message:
            "Klimaks romansanya dapet banget! Janji buat nggak kabur pas ada masalah itu dewasa banget.",
          likes: 48,
          createdAt: "Hari ini",
        },
      ],
      paragraphsId: [
        "Ada perbedaan besar antara jatuh cinta karena kesepian dengan jatuh cinta karena benar-benar menemukan rumah yang selaras dengan jiwa. Dan bersamamu, aku merasakan perbedaannya dengan sangat jelas.",
        "Dulu aku mengira cinta adalah tentang gairah yang meledak-ledak di awal lalu perlahan meredup seiring waktu. Kini aku mengerti bahwa cinta yang sesungguhnya justru hadir dalam bentuk ketenangan—perasaan aman bahwa apa pun yang terjadi hari ini, ada seseorang yang siap mendengarkan tanpa menghakimi.",
        "Ketika aku memandangmu, aku tidak lagi melihat bayangan ketakutan dari masa laluku. Yang kulihat adalah masa depan yang ingin kubangun dengan sabar, tawa-tawa kecil di meja makan sederhana, serta doa-doa yang diamini bersama.",
        "Aku tahu perjalanan dua manusia tidak akan pernah selalu mulus tanpa perbedaan pendapat atau hari-hari yang melelahkan. Namun kali ini aku tidak akan lari bersembunyi di balik tembok sunyi seperti dulu.",
        "Aku siap belajar mendengar lebih dalam, menurunkan ego saat suasana memanas, dan merawat hal-hal kecil agar kehangatan di antara kita tidak pernah padam oleh rutinitas.",
        "Jika dulu aku menggenggam perasaan dengan tangan yang gemetar karena takut kehilangan, hari ini aku menggenggamnya dengan tangan yang mantap—bukan untuk mengekang, melainkan untuk menemani langkahmu sejauh mana pun kita melangkah.",
        "Di hadapan semesta dan seluruh ragu yang pernah kupatahkan, aku memilihmu dengan kesadaran penuh.",
      ],
      paragraphsEn: [
        "There is a profound difference between falling in love out of loneliness and falling in love because you have truly found a home aligned with your soul. With you, I feel that difference with unmistakable clarity.",
        "I once believed love was about fireworks blazing brightly at the start before slowly fading over time. Now I understand that true love arrives as stillness—the quiet certainty that no matter what unfolds today, someone is ready to listen without judgment.",
        "When I look at you, I no longer see shadows of fear from my past. What I see is a future I wish to build patiently, quiet laughter across a simple dinner table, and prayers whispered in unison.",
        "I know the journey of two human beings will never be entirely free of differing views or exhausting days. Yet this time, I will no longer run away to hide behind walls of silence as I once did.",
        "I am ready to listen more deeply, lower my ego whenever tension rises, and tend to small moments so the warmth between us never dims beneath routine.",
        "If I once held onto feelings with trembling hands out of fear of loss, today I hold them with steady resolve—not to confine you, but to walk beside your stride no matter how far we go.",
        "Before the universe and every doubt I have finally overcome, I find myself choosing you with complete awareness.",
      ],
      quoteId:
        "“Aku tidak menjanjikan perjalanan yang tanpa hujan, tetapi aku berjanji akan selalu menjadi payung yang tidak pernah meninggalkanmu kehujanan sendirian.”",
      quoteEn:
        "“I cannot promise a journey without rain, yet I promise to always be the umbrella that never leaves you standing in the storm alone.”",
      cards: [],
      closingTitleId: "Catatan Akhir Episode 07 — Janji Dewasa",
      closingTitleEn: "Endnote of Episode 07 — A Mature Vow",
      closingBodyId:
        "Terima kasih telah membuat keberanian di dalam diriku kembali menemukan rumahnya.",
      closingBodyEn:
        "Thank you for helping the courage inside me finally find its way home.",
    },
    {
      id: "bab-8",
      category: "Pertemuan Baru",
      label: "EPISODE 08",
      titleId: "Selamat Datang di Persimpangan Cerita yang Baru",
      titleEn: "Welcome to a New Crossroads of Stories",
      bg: "#0e1618",
      accent: "#a6e3a1",
      sceneArt: "rain-cafe",
      sceneCaptionId:
        "“Wajah-wajah baru di meja diskusi yang sama—membawa energi segar dan cerita yang memperluas semesta.”",
      sceneCaptionEn:
        "“New faces around the same table—bringing fresh energy and stories that widen the universe.”",
      highlightPhraseId: "teman-teman yang baru kukenal",
      highlightPhraseEn: "friends I have only recently met",
      likes: 121,
      comments: [],
      paragraphsId: [
        "Salah satu keajaiban hidup yang paling sering luput kita syukuri adalah bagaimana semesta mempertemukan kita dengan wajah-wajah baru di waktu yang sama sekali tidak terduga.",
        "Beberapa waktu terakhir, lingkaran perjalananku kembali diperkaya oleh kehadiran teman-teman yang baru kukenal. Awalnya hanya berawal dari perkenalan singkat, obrolan spontan di sela aktivitas, atau diskusi ringan yang ternyata nyambung begitu saja.",
        "Sungguh menyenangkan menyadari bahwa di luar sana masih begitu banyak jiwa-jiwa baik dengan cerita hidup yang unik, sudut pandang yang segar, dan energi positif yang menular.",
        "Untuk kalian—teman-teman yang baru kukenal di musim perjalanan ini—terima kasih sudah menyambutku dengan ramah tanpa prasangka, berbagi tawa tanpa jarak, dan membuka ruang pertemanan yang begitu hangat.",
        "Bagiku, tidak ada pertemuan yang terjadi secara kebetulan di bawah langit ini. Setiap orang baru yang hadir selalu membawa pelajaran, inspirasi, dan pintu rezeki silaturahmi yang memperluas cara pandangku terhadap dunia.",
        "Doa terbaikku terpanjat untuk kalian semua: semoga langkah karier dan pendidikan kalian dimudahkan, kesehatan selalu menyertai hari-hari kalian, dan persahabatan yang baru tumbuh ini kelak menjadi jembatan kebaikan yang panjang.",
        "Selamat datang di cerita ini—mari kita ukir lebih banyak tawa, kolaborasi, dan kenangan baik di hari-hari mendatang.",
      ],
      paragraphsEn: [
        "One of life’s quietest miracles we often forget to celebrate is how the universe introduces us to new faces at the most unexpected moments.",
        "Recently, the circle of my journey has been enriched once more by the arrival of friends I have only recently met. It began with brief introductions, spontaneous chats between daily tasks, or lighthearted conversations that clicked effortlessly.",
        "It is deeply refreshing to realize how many kind souls exist out there carrying unique life stories, fresh perspectives, and contagious positive energy.",
        "To all of you—the friends I have newly met in this season of my journey—thank you for welcoming me warmly without prejudice, sharing laughter without distance, and opening such an inviting space of camaraderie.",
        "To me, no encounter beneath this sky happens purely by accident. Every new person who arrives brings lessons, inspiration, and doorways of fellowship that broaden how I see the world.",
        "My best prayers rise for every single one of you: may your careers and studies be smoothed, may good health accompany your days, and may this newly sprouted friendship grow into a long bridge of kindness.",
        "Welcome into this story—let us carve many more laughs, collaborations, and bright memories in the days ahead.",
      ],
      quoteId:
        "“Setiap teman baru adalah jendela baru tempat kita melihat betapa luas dan ramahnya dunia yang kita pijak.”",
      quoteEn:
        "“Every new friend is a new window through which we see how vast and welcoming the world beneath our feet truly is.”",
      cards: [],
      closingTitleId: "Doa untuk Pertemuan Baru",
      closingTitleEn: "A Prayer for New Encounters",
      closingBodyId:
        "Semoga silaturahmi yang baru terjalin ini selalu membawa berkah, tawa, dan kebaikan bagi kita semua.",
      closingBodyEn:
        "May this newly woven fellowship always bring blessings, laughter, and goodness to us all.",
    },
    {
      id: "bab-9",
      category: "Motivasi",
      label: "EPISODE 09",
      titleId: "Merangkai Semua Luka Menjadi Cahaya",
      titleEn: "Weaving Every Scar Into Light",
      bg: "#16111d",
      accent: "#cba6f7",
      sceneArt: "paper-lanterns",
      sceneCaptionId:
        "“Langit selepas hujan selalu lebih jernih—begitu pula hati yang telah selesai berdamai dengan seluruh ceritanya.”",
      sceneCaptionEn:
        "“The sky after rain is always clearer—and so is a heart that has made peace with all its chapters.”",
      highlightPhraseId: "tidak ada satu pun episode yang sia-sia",
      highlightPhraseEn: "not a single episode was ever wasted",
      likes: 134,
      comments: [],
      paragraphsId: [
        "Jika hari ini aku menarik garis lurus dari halaman pertama hingga titik ini, barulah aku melihat pola indah yang selama ini tersembunyi di balik kabut pertanyaan.",
        "Ternyata tidak ada satu pun episode yang sia-sia. Rasa patah di masa lalu membuatku mengerti cara menjaga hati orang lain agar tidak terluka; kesendirian mengajariku mandiri; perjuangan mengajariku rendah hati; dan persahabatan mengajariku arti pulang.",
        "Terkadang kita baru mengerti mengapa sebuah pintu harus tertutup rapat setelah kita berdiri di depan istana yang jauh lebih megah di ujung jalan.",
        "Malam ini aku tidak lagi menyalahkan masa lalu, tidak pula mencemaskan masa depan secara berlebihan. Hatiku terasa ringan seperti langit selepas hujan deras yang membasuh seluruh debu kota.",
        "Aku bersyukur atas setiap doa yang diam-diam dipanjatkan oleh orang-orang tulus di sekitarku—dari keluarga, dari Dira, Aulia, Dion, dan Ezzy, hingga dari teman-teman baru yang selalu membawa semangat positif.",
        "Kekuatan seorang manusia ternyata tidak pernah berdiri sendiri; ia adalah kumpulan dari cinta, doa, dan dukungan orang-orang baik yang Allah titipkan di sepanjang jalan.",
        "Dengan hati yang sudah sepenuhnya utuh dan berdamai dengan segalanya, aku siap melangkah memasuki episode terakhir musim ini.",
      ],
      paragraphsEn: [
        "If today I draw a straight line from the very first page to this exact moment, only now do I see the beautiful pattern once hidden behind a fog of questions.",
        "It turns out not a single episode was ever wasted. Past heartbreaks taught me how to protect another person’s heart from pain; solitude taught me self-reliance; struggle taught me humility; and friendship taught me the meaning of home.",
        "Sometimes we only understand why a door had to close firmly after we stand before a far grander courtyard at the end of the road.",
        "Tonight I no longer blame the past, nor do I worry excessively about tomorrow. My chest feels as light as the sky after a heavy rain washes away all the dust of the city.",
        "I am grateful for every silent prayer whispered by sincere souls around me—from family, from Dira, Aulia, Dion, and Ezzy, to new friends who continuously bring uplifting spirit.",
        "A human being’s strength never stands entirely alone; it is woven from the love, prayers, and support of kind souls placed along the path.",
        "With a heart finally whole and at peace with everything, I am ready to step into the season finale.",
      ],
      quoteId:
        "“Luka yang telah sembuh tidak lagi terasa sakit saat disentuh; ia hanya tinggal sebagai tanda bahwa kita pernah menang melawan badai.”",
      quoteEn:
        "“A healed wound no longer aches when touched; it remains merely as proof that we once triumphed over the storm.”",
      cards: [],
      closingTitleId: "Catatan Akhir Episode 09 — Hati yang Utuh",
      closingTitleEn: "Endnote of Episode 09 — A Whole Heart",
      closingBodyId:
        "Segala potongan cerita akhirnya menyatu menjadi rasa syukur yang tak terhingga.",
      closingBodyEn:
        "Every fragment of the story has finally merged into boundless gratitude.",
    },
    {
      id: "bab-10",
      category: "Doa & Kenangan",
      label: "SEASON FINALE",
      titleId: "Epilog: Surat Panjang untuk Hari Esok dan Semua Jiwa Baik",
      titleEn: "Epilogue: A Long Letter for Tomorrow and All Kind Souls",
      bg: "#1c1510",
      accent: "#fab387",
      sceneArt: "four-stars",
      sceneCaptionId:
        "“Musim pertama ini ditutup dengan doa-doa terbaik—untukmu, untuk keluarga kecil kita, dan untuk hari esok yang penuh cahaya.”",
      sceneCaptionEn:
        "“This first season closes with our finest prayers—for you, for our chosen family, and for a bright tomorrow.”",
      highlightPhraseId: "pelita yang menyala untuk hari esok",
      highlightPhraseEn: "a lantern burning bright for tomorrow",
      likes: 264,
      comments: [
        {
          id: 1001,
          name: "Dira, Aulia, Dion & Ezzy",
          message:
            "Season 1 ditutup dengan epik! Ditunggu episode-episode baru pas perjalanan kita makin jauh nanti!",
          likes: 95,
          createdAt: "Baru saja",
        },
      ],
      paragraphsId: [
        "Sepuluh episode perjalanan batin yang panjang ini akhirnya bermuara pada satu rasa syukur yang paling dalam: aku, Adib, telah sampai di titik di mana cinta, harapan, dan persahabatan berjalan beriringan tanpa lagi dibayangi ketakutan.",
        "Untukmu yang menjadi alasan mengapa keberanian untuk jatuh cinta itu kembali tumbuh—terima kasih telah hadir dengan ketulusan yang begitu tenang. Mari kita tulis kisah nyata di luar layar ini dengan sabar, saling menjaga, dan saling membahagiakan.",
        "Untuk empat sahabat yang sudah menjadi keluarga selamanya—Dira, Aulia, Dion, dan Ezzy—semoga langkah kita selalu dipersatukan dalam kebaikan, kesuksesan, dan tawa yang tak pernah lekang oleh waktu.",
        "Untuk siapa pun yang pernah dekat di masa lalu maupun teman-teman baru yang baru saja menyapa di persimpangan hari—doa terbaikku selalu menyertai langkah kalian menuju kebahagiaan masing-masing.",
        "Dan untuk diriku sendiri: selamat karena tidak menyerah pada gelap, selamat karena berani membuka pintu kembali, dan selamat memulai babak kehidupan yang jauh lebih hangat.",
        "Website kecil ini bukan sekadar barisan kode dan kata-kata. Ia adalah pelita yang menyala untuk hari esok—sebuah pengingat abadi bahwa hati yang pernah retak pun mampu bersinar paling terang ketika dipenuhi cinta dan doa yang tulus.",
        "Terima kasih telah membaca hingga baris terakhir. Sampai bertemu di musim cerita berikutnya. — Adib.",
      ],
      paragraphsEn: [
        "Ten long episodes of this inward journey finally converge upon one deepest sense of gratitude: I, Adib, have arrived at a place where love, hope, and friendship walk side by side unshadowed by fear.",
        "To you, who became the reason the courage to fall in love bloomed anew—thank you for arriving with such calm sincerity. Let us write our real story beyond this screen with patience, mutual care, and shared joy.",
        "To my four lifelong chosen family members—Dira, Aulia, Dion, and Ezzy—may our paths always remain united in goodness, success, and laughter untouched by time.",
        "To anyone who was once close in the past as well as the new friends who have just said hello at today’s crossroads—my best prayers always accompany your strides toward your own happiness.",
        "And to myself: congratulations for never surrendering to the dark, congratulations for daring to unlock the door again, and welcome to a far warmer chapter of life.",
        "This little sanctuary is more than lines of code and words. It is a lantern burning bright for tomorrow—an eternal reminder that even a once-fractured heart can shine brightest when filled with sincere love and prayer.",
        "Thank you for reading until the final line. Until we meet again in the next season of stories. — Adib.",
      ],
      quoteId:
        "“Cerita terbaik tidak pernah berakhir di halaman terakhir; ia baru saja dimulai tepat ketika kita menutup layar dan mulai menjalaninya.”",
      quoteEn:
        "“The finest stories never end on the final page; they truly begin the moment we close the screen and start living them.”",
      cards: [],
      closingTitleId: "Surat Terbuka Adib — Lembaran Baru",
      closingTitleEn: "Adib’s Open Letter — A New Beginning",
      closingBodyId:
        "Semoga cahaya kebaikan, cinta yang tulus, dan persaudaraan yang hangat selalu menyertai kita semua hari ini dan selamanya. — Adib.",
      closingBodyEn:
        "May the light of kindness, sincere love, and warm fellowship always walk with us all today and forever. — Adib.",
    },
  ],
  whispers: [
    {
      id: 1,
      name: "Dira, Aulia, Dion & Ezzy",
      message:
        "Sehat dan bahagia selalu bro! Kita selalu ada di barisan paling depan buat dukung langkah lo.",
      createdAt: "Baru saja",
    },
    {
      id: 2,
      name: "Pembaca Malam",
      message:
        "Sekarang berasa banget kayak baca cerita tengah malam—ada panel ilustrasi, auto-scroll, sama komentar pilihan!",
      createdAt: "Hari ini",
    },
  ],
};

function normalizeData(parsed) {
  const base =
    parsed && Array.isArray(parsed.chapters)
      ? parsed
      : JSON.parse(JSON.stringify(DEFAULT_ANTHOLOGY));
  if (!base.authorPin) base.authorPin = DEFAULT_PIN;
  base.chapters = base.chapters.map((ch) => ({
    likes: 0,
    comments: [],
    sceneArt: "city-night",
    ...ch,
  }));
  return base;
}

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify(DEFAULT_ANTHOLOGY, null, 2),
      "utf-8",
    );
    return;
  }
  try {
    const existing = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    if (!existing.schemaVersion || existing.schemaVersion < 2) {
      fs.writeFileSync(
        path.join(DATA_DIR, "anthology.backup.json"),
        JSON.stringify(existing, null, 2),
        "utf-8",
      );
      fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(DEFAULT_ANTHOLOGY, null, 2),
        "utf-8",
      );
    }
  } catch {
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify(DEFAULT_ANTHOLOGY, null, 2),
      "utf-8",
    );
  }
}

async function readData() {
  if (redis) {
    let saved = await redis.get(REDIS_KEY);
    if (!saved) {
      let seed = DEFAULT_ANTHOLOGY;
      if (fs.existsSync(DATA_FILE)) {
        try {
          seed = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
        } catch {}
      }
      saved = normalizeData(seed);
      await redis.set(REDIS_KEY, saved);
    }
    return normalizeData(saved);
  }

  ensureDataFile();
  return normalizeData(JSON.parse(fs.readFileSync(DATA_FILE, "utf-8")));
}

async function writeData(data) {
  if (redis) {
    await redis.set(REDIS_KEY, data);
    return;
  }
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

function cleanText(str, maxLen) {
  return String(str || "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

app.get("/api/anthology", async (req, res) => {
  try {
    const data = await readData();
    res.json({
      chapters: data.chapters,
      lanternCount: data.lanternCount,
      whispers: data.whispers,
    });
  } catch {
    res.status(500).json({ error: "Gagal memuat antologi." });
  }
});

app.post("/api/admin/verify", async (req, res) => {
  const data = await readData();
  if (req.body.pin === data.authorPin) {
    return res.json({ authorized: true });
  }
  return res
    .status(401)
    .json({ authorized: false, error: "PIN Admin tidak valid." });
});

app.post("/api/admin/pin", async (req, res) => {
  const data = await readData();
  const { pin, newPin } = req.body;
  if (pin !== data.authorPin) {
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

app.post("/api/chapters", async (req, res) => {
  try {
    const data = await readData();
    if (req.body.pin !== data.authorPin) {
      return res.status(401).json({ error: "Akses ditolak. PIN Admin salah." });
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

    const nextNum = data.chapters.length + 1;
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

    data.chapters.push(newChapter);
    await writeData(data);

    res.status(201).json({ chapter: newChapter, chapters: data.chapters });
  } catch {
    res.status(500).json({ error: "Gagal menerbitkan bab baru." });
  }
});

app.put("/api/chapters/:id", async (req, res) => {
  try {
    const data = await readData();
    if (req.body.pin !== data.authorPin) {
      return res.status(401).json({ error: "PIN Admin salah." });
    }

    const idx = data.chapters.findIndex((c) => c.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: "Bab tidak ditemukan." });
    }

    const existing = data.chapters[idx];
    const pIdList = Array.isArray(req.body.paragraphsId)
      ? req.body.paragraphsId.map((p) => cleanText(p, 3000)).filter(Boolean)
      : existing.paragraphsId;
    const pEnList = Array.isArray(req.body.paragraphsEn)
      ? req.body.paragraphsEn.map((p) => cleanText(p, 3000)).filter(Boolean)
      : existing.paragraphsEn;

    data.chapters[idx] = {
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

    await writeData(data);
    res.json({ chapters: data.chapters });
  } catch {
    res.status(500).json({ error: "Gagal memperbarui bab." });
  }
});

app.post("/api/chapters/:id/like", async (req, res) => {
  const data = await readData();
  const ch = data.chapters.find((c) => c.id === req.params.id);
  if (!ch) return res.status(404).json({ error: "Bab tidak ditemukan." });
  ch.likes = (ch.likes || 0) + 1;
  await writeData(data);
  res.json({ likes: ch.likes, chapters: data.chapters });
});

app.post("/api/chapters/:id/comments", async (req, res) => {
  const data = await readData();
  const ch = data.chapters.find((c) => c.id === req.params.id);
  if (!ch) return res.status(404).json({ error: "Bab tidak ditemukan." });

  const name = cleanText(req.body.name, 45) || "Pembaca";
  const message = cleanText(req.body.message, 320);
  if (!message || message.length < 2) {
    return res.status(400).json({ error: "Komentar terlalu singkat." });
  }

  const createdAt = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  ch.comments = ch.comments || [];
  ch.comments.unshift({
    id: Date.now(),
    name,
    message,
    likes: 1,
    createdAt,
  });
  ch.comments = ch.comments.slice(0, 60);
  await writeData(data);

  res.status(201).json({ comments: ch.comments, chapters: data.chapters });
});

app.post("/api/chapters/:id/comments/:commentId/like", async (req, res) => {
  const data = await readData();
  const ch = data.chapters.find((c) => c.id === req.params.id);
  if (!ch) return res.status(404).json({ error: "Bab tidak ditemukan." });
  const cm = (ch.comments || []).find(
    (c) => String(c.id) === String(req.params.commentId),
  );
  if (!cm) return res.status(404).json({ error: "Komentar tidak ditemukan." });
  cm.likes = (cm.likes || 0) + 1;
  await writeData(data);
  res.json({ comments: ch.comments, chapters: data.chapters });
});

app.post("/api/chapters/reorder", async (req, res) => {
  const data = await readData();
  const { pin, id, direction } = req.body;
  if (pin !== data.authorPin) {
    return res.status(401).json({ error: "PIN Admin salah." });
  }
  const idx = data.chapters.findIndex((c) => c.id === id);
  if (idx === -1)
    return res.status(404).json({ error: "Bab tidak ditemukan." });

  const targetIdx = direction === "up" ? idx - 1 : idx + 1;
  if (targetIdx >= 0 && targetIdx < data.chapters.length) {
    const temp = data.chapters[idx];
    data.chapters[idx] = data.chapters[targetIdx];
    data.chapters[targetIdx] = temp;
    await writeData(data);
  }
  res.json({ chapters: data.chapters });
});

app.delete("/api/chapters/:id", async (req, res) => {
  const data = await readData();
  if (req.body.pin !== data.authorPin) {
    return res.status(401).json({ error: "PIN Admin salah." });
  }
  if (data.chapters.length <= 1) {
    return res.status(400).json({ error: "Minimal harus tersisa 1 bab." });
  }
  data.chapters = data.chapters.filter((ch) => ch.id !== req.params.id);
  await writeData(data);
  res.json({ chapters: data.chapters });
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
  if (req.body.pin !== data.authorPin) {
    return res.status(401).json({ error: "PIN Admin salah." });
  }
  data.whispers = data.whispers.filter(
    (w) => String(w.id) !== String(req.params.id),
  );
  await writeData(data);
  res.json({ whispers: data.whispers });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

if (require.main === module) {
  app.listen(PORT, () => {
    ensureDataFile();
    console.log(`Senandika Adib aktif di http://localhost:${PORT}`);
  });
}

module.exports = app;
