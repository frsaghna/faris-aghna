// All site content lives here — edit this file to update the portfolio.
// Copy follows Kaf's original portfolio (Bahasa Indonesia), lightly trimmed.

export const profile = {
  displayName: "KAF",
  fullName: "Faris Aghna Alfaruqi",
  role: "Mahasiswa Multimedia & Software Engineer",
  roleNote: "“niatnya”",
  status: "Tersedia untuk Magang / Kolaborasi",
  location: "Indonesia",
  program: "Teknologi Rekayasa Multimedia",
  email: "frsaghna@gmail.com",
  github: "https://github.com/frsaghna",
  bioShort:
    "Mahasiswa Multimedia dengan minat pada pengembangan web, sistem, dan mobile application. Tertarik pada software engineering, Linux, dan AI-assisted development.",
  bioLong:
    "Saya Faris Aghna Alfaruqi, seorang Mahasiswa Multimedia dengan minat mendalam pada pengembangan web, sistem, dan mobile application. Berpengalaman membangun sistem absensi berbasis Laravel dan Flutter serta platform WebAR menggunakan Three.js dan WebXR. Memiliki ketertarikan pada software engineering, Linux, dan AI-assisted development.",
};

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: string[];
  image: string;
  aspect: "desktop" | "mobile";
}

// The original seven, in the original order.
export const projects: Project[] = [
  {
    id: "wms-enterprise",
    title: "WMS Enterprise (Prototipe)",
    description:
      "Sistem manajemen tenaga kerja yang dikembangkan sebagai proyek pembelajaran, dengan fitur otomasi kehadiran, manajemen shift, dan redistribusi tugas.",
    longDescription:
      "WMS adalah proyek full-stack yang menggabungkan REST API Laravel, aplikasi mobile Flutter, dan dashboard web React. Sistem ini mengimplementasikan pencatatan kehadiran, pengelolaan shift, redistribusi tugas otomatis ketika karyawan tidak hadir, serta dashboard analitik untuk memantau beban kerja dan produktivitas. Proyek ini berfokus pada eksplorasi arsitektur aplikasi modern dan integrasi lintas platform.",
    tech: ["Laravel", "Flutter", "React", "TypeScript", "PostgreSQL", "Redis", "Docker", "Kubernetes"],
    category: ["Web App", "Mobile Client", "System & Backend"],
    image: "/projects/wms.png",
    aspect: "desktop",
  },
  {
    id: "trm-system",
    title: "TRM.SYSTEM Portal",
    description:
      "Portal akademik interaktif program studi Teknologi Rekayasa Multimedia dengan estetika retro-futuristik/cyberpunk.",
    longDescription:
      "Portal akademik interaktif berbasis WebGL (Three.js) untuk merender pemandangan gunung kawat 3D neon secara dinamis di peramban web. Memanfaatkan animasi transisi GSAP yang sinematik, efek interaktif 3D tilt hover, manipulasi teks scramble, dan sistem penunjuk alih bahasa bilingual klien.",
    tech: ["Three.js", "GSAP", "HTML5", "CSS3", "JavaScript", "WebGL"],
    category: ["Web App", "AR/3D"],
    image: "/projects/trm.png",
    aspect: "desktop",
  },
  {
    id: "forge",
    title: "Forge",
    description:
      "Aplikasi mobile pelacakan latihan kalistenik dan kardio berkinerja tinggi yang bersifat offline-first.",
    longDescription:
      "Aplikasi pelacak kebugaran offline-first dengan arsitektur modular feature-first pada Flutter dan Isar DB. Dilengkapi kalkulator streak harian yang toleran terhadap hari istirahat, pengingat harian terjadwal, analitik grafik interaktif lewat fl_chart, dan fitur backup/restore data berbasis JSON.",
    tech: ["Flutter", "Isar Database", "Riverpod", "GoRouter", "fl_chart", "Dart"],
    category: ["Mobile Client"],
    image: "/projects/forge.jpg",
    aspect: "mobile",
  },
  {
    id: "absensi-wifi",
    title: "Absensi WiFi",
    description:
      "Sistem absensi berbasis deteksi konektivitas jaringan lokal (LAN) menggunakan resolusi tabel ARP (ip neigh) pada server.",
    longDescription:
      "Sistem absensi otomatis yang mencocokkan kehadiran perangkat siswa ketika terhubung ke jaringan WiFi sekolah secara pasif. Dibangun dengan Laravel backend dan React/Inertia admin dashboard, dikombinasikan dengan background service Flutter untuk pengiriman trigger kehadiran berkala.",
    tech: ["Laravel", "Flutter", "React", "Inertia.js", "SQLite", "Riverpod"],
    category: ["Web App", "Mobile Client", "System & Backend"],
    image: "/projects/absensi-wifi.png",
    aspect: "desktop",
  },
  {
    id: "multimedia-ar",
    title: "Multimedia Hardware AR",
    description:
      "Aplikasi Augmented Reality (AR) berbasis web untuk memvisualisasikan komponen perangkat keras komputer secara interaktif.",
    longDescription:
      "Aplikasi visualisasi hardware 3D tanpa penanda (markerless AR) menggunakan Three.js dan WebXR Device API. Menyediakan estimasi pencahayaan realistis, gestur interaktif pemutaran model, kalibrasi skala pengembang, dan fallback visualisasi dengan Google Model Viewer.",
    tech: ["Three.js", "WebXR Device API", "Vite", "Google Model Viewer", "Draco Compression", "Playwright"],
    category: ["Web App", "AR/3D"],
    image: "/projects/multimedia-ar.jpg",
    aspect: "mobile",
  },
  {
    id: "lazylogs",
    title: "LazyLogs",
    description:
      "Aplikasi pengelola keuangan pribadi lintas platform dengan mesin parser berbasis aturan teks alami.",
    longDescription:
      "Aplikasi pencatat keuangan multiplatform dengan arsitektur bersih berbasis fitur (Feature-based Clean Architecture) pada Flutter dan SQLite. Mendukung input transaksi menggunakan teks alami yang diurai secara otomatis (RuleEngine), input dikte suara, analitik pengeluaran interaktif, dan ekspor laporan PDF/Excel.",
    tech: ["Flutter", "SQLite", "Riverpod", "fl_chart", "Dart", "speech_to_text"],
    category: ["Mobile Client", "System & Backend"],
    image: "/projects/lazylogs.jpg",
    aspect: "mobile",
  },
  {
    id: "konbini-pos",
    title: "Konbini POS",
    description:
      "Sistem kasir profesional ritel berkecepatan tinggi dengan presisi inventaris real-time dan alur kerja tanpa klik.",
    longDescription:
      "Sistem Point of Sale (POS) modern berkecepatan tinggi yang berjalan di atas Laravel 13, React 19, dan Inertia.js v3. Menjamin keamanan konkurensi stok menggunakan transaksi database ACID, input barcode instan auto-commit, jejak audit mutasi stok ganda, dan pembatasan hak akses berbasis peran kasir/admin.",
    tech: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "TypeScript", "PostgreSQL"],
    category: ["Web App", "System & Backend"],
    image: "/projects/konbini-pos.png",
    aspect: "desktop",
  },
];

// Newer tools — normal entries, not pushed.
export const tools = [
  {
    name: "Zeiger",
    note: "Ponsel jadi trackpad, keyboard, dan clipboard PC. Satu perintah, scan QR, tanpa aplikasi ponsel.",
    tech: ["Rust", "Linux · Windows · macOS"],
    link: "https://github.com/frsaghna/zeiger",
  },
  {
    name: "fenkvm",
    note: "KVM LAN buatan sendiri dengan stream kontak trackpad mentah, jadi gestur Hyprland terasa native.",
    tech: ["Rust", "VAAPI 60fps"],
    link: "https://github.com/frsaghna/fenkvm",
  },
  {
    name: "Kern Launcher",
    note: "Launcher Android minimalis berbasis keyboard. Ketik, jalankan, selesai. OLED black.",
    tech: ["Kotlin", "Jetpack Compose"],
    link: "https://github.com/frsaghna",
  },
];

export const experience = [
  {
    role: "Ketua Divisi Kominfo",
    period: "2025 - 2026",
    org: "Himpunan Mahasiswa TRM, PDBI",
    points: [
      "Mengelola dan mengembangkan website dan akun medsos himpunan.",
      "Memimpin tim Kominfo dalam produksi konten visual dan dokumentasi untuk berbagai acara.",
    ],
  },
  {
    role: "Tech Support - Website Hosting Troubleshooting",
    period: "Januari 2026",
    org: "SMP Taruna Cendekia",
    points: [
      "Membantu troubleshooting masalah hosting pada tahap implementasi website sekolah.",
      "Mengidentifikasi dan memperbaiki kendala konfigurasi yang memengaruhi keberhasilan hosting website.",
    ],
  },
];

export const focusTech = [
  "Next.js", "Laravel", "Python", "C#", "Flutter",
  "Linux", "Excel", "Tableau", "AI Prompting", "Debugging",
];

export const skillGroups = [
  { label: "Programming", items: "Next.js, Laravel, Python, C#, Flutter" },
  { label: "Sistem", items: "Linux" },
  { label: "Statistik & Analisis", items: "Microsoft Excel, Tableau, Python" },
  { label: "AI-Assisted Dev", items: "Prompt engineering, code generation, debugging" },
];

export const languages = [
  { name: "Indonesia", level: "Native" },
  { name: "English", level: "Upper-Intermediate" },
  { name: "Japanese", level: "Conversational" },
];

// Merged open-source PRs — modest ledger, update as quests land.
export const quests = [
  { repo: "symfony/symfony", ref: "#70049" },
  { repo: "ChurchCRM/CRM", ref: "#14086" },
  { repo: "equinor/flotilla", ref: "#3247" },
  { repo: "LECOQQ/qbit-ops", ref: "#172 · quest pertama" },
  { repo: "GenieClient/Genie5", ref: "#626" },
  { repo: "r1b2ns/stack-audit", ref: "#15" },
];
