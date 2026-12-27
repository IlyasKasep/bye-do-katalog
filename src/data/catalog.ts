export type CatalogCategory = "all" | "anniversary" | "game" | "wedding";

export interface CatalogItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  badge?: string;
  category: Exclude<CatalogCategory, "all">;
  idealFor: string;
  strikePrice: string;
  promoPrice: string;
  demoUrl: string;
  imageUrl: string;
  features: string[];
}

export const SITE_CONFIG = {
  brandName: "Bye-Do",
  creatorName: "Muhammad Ilyas Satria Fauzan",
  whatsappUrl:
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    "https://wa.me/message/J2Q6Q4W7LXZ7H1",
  portfolioUrl:
    process.env.NEXT_PUBLIC_PORTFOLIO_URL ||
    "https://www.muhammadilyassatriafauzan.web.id",
};

export const CATEGORIES: { id: CatalogCategory; label: string }[] = [
  { id: "all", label: "Semua Tema" },
  { id: "anniversary", label: "Anniversary & Couple" },
  { id: "game", label: "Arcade & 3D Game" },
  { id: "wedding", label: "Undangan Pernikahan" },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "paw-purr-cafe",
    title: "Paw & Purr Cafe",
    subtitle:
      "Kafe kucing Mochi & beruang Boba super gemoy dengan mesin capit kupon cinta, photobooth 4-cut, dan kue tiup lilin.",
    tag: "Kawaii Edition",
    badge: "Baru & Gemoy",
    category: "anniversary",
    idealFor: "Cewek Suka Kucing, Lucu & Gemas",
    strikePrice: "Rp 70.000",
    promoPrice: "Rp 30.000",
    demoUrl: "/templates/paw-purr-cafe/index.html",
    imageUrl: "/templates/paw-purr-cafe/preview.png",
    features: [
      "Elus, suapin boba & peluk kucing Mochi + beruang Boba",
      "Mini-game Mesin Capit Boneka berhadiah 5 kupon bucin",
      "Strip foto Korean Purikura 4-Cut + stiker & 3 rasa warna",
      "Tiup lilin kue stroberi interaktif, surat & musik box",
    ],
  },
  {
    id: "aesthetic-minimalis",
    title: "Aesthetic Minimalis",
    subtitle:
      "Scrapbook editorial elegan dengan segel lilin 3D, vinyl player, tumpukan polaroid, dan kupon gosok.",
    tag: "Classic Edition",
    badge: "Paling Laris",
    category: "anniversary",
    idealFor: "Anniversary & Ultah Romantis",
    strikePrice: "Rp 70.000",
    promoPrice: "Rp 30.000",
    demoUrl: "/templates/aesthetic-minimalis/index.html",
    imageUrl: "/templates/aesthetic-minimalis/preview.png",
    features: [
      "Pembuka Amplop Segel Lilin 3D & Vinyl Music Player",
      "Tumpukan Polaroid interaktif yang bisa digeser",
      "Kupon Gosok Gold-Foil (Scratch Card) & Date Wheel",
      "Amplop Open-When, kuis chemistry & surat cinta",
    ],
  },
  {
    id: "retro-8bit",
    title: "Retro 8-Bit",
    subtitle:
      "Konsol Game Boy interaktif dengan kartrid cinta, mini-game Heart Catcher, gacha, dan musik 8-bit.",
    tag: "Arcade Edition",
    badge: "Favorit Gen-Z",
    category: "game",
    idealFor: "Pasangan Suka Game & Nostalgia",
    strikePrice: "Rp 70.000",
    promoPrice: "Rp 30.000",
    demoUrl: "/templates/retro-8bit/index.html",
    imageUrl: "/templates/retro-8bit/preview.png",
    features: [
      "Konsol Handheld Retro interaktif (D-Pad & A/B)",
      "Mini game: Heart Catcher + Mesin Gacha Cinta",
      "RPG story multi-chapter & musik chiptune 8-bit",
      "Galeri filter Game Boy & cheat code rahasia",
    ],
  },
  {
    id: "roblox-house",
    title: "Blox 3D Couple Mabar",
    subtitle:
      "Mabar 2 orang real-time di rumah kenangan 3D! Lengkap ganti langit, emote kembang api, dan foto polaroid.",
    tag: "Couple Mabar Edition",
    badge: "Unik & Viral",
    category: "game",
    idealFor: "LDR & Couple Mabar",
    strikePrice: "Rp 70.000",
    promoPrice: "Rp 30.000",
    demoUrl: "/templates/roblox-house/index.html",
    imageUrl: "/templates/roblox-house/preview.png",
    features: [
      "Mabar 2 orang real-time (WebRTC) & Tour Guide",
      "Kustom warna avatar + ganti langit Pagi/Senja/Malam",
      "Emote Kembang Api, Hati 3D & Snap Foto Polaroid",
      "Kue tiup lilin serentak, kuis cinta & peti rahasia",
    ],
  },
  {
    id: "cyberpunk-y2k",
    title: "Cyberpunk Y2K",
    subtitle:
      "Antarmuka Neural OS futuristik dengan scanner sidik jari, hologram hati 3D, dan terminal rahasia.",
    tag: "Neon Edition",
    category: "anniversary",
    idealFor: "Kejutan Anti-Mainstream",
    strikePrice: "Rp 70.000",
    promoPrice: "Rp 30.000",
    demoUrl: "/templates/cyberpunk-y2k/index.html",
    imageUrl: "/templates/cyberpunk-y2k/preview.png",
    features: [
      "Biometric Hold-to-Scan sidik jari & Matrix Rain",
      "Hologram Hati 3D + Live Heartbeat Oscilloscope",
      "Mini game Firewall Breach & Terminal Gombal.exe",
      "Galeri Holo-Prism 3D & musik Synthwave Y2K",
    ],
  },
  {
    id: "wedding-luxury",
    title: "Undangan Pernikahan",
    subtitle:
      "Undangan digital editorial bergaya Quiet-Luxury Ivory & Champagne Gold dengan nama tamu otomatis dan RSVP.",
    tag: "Wedding Edition",
    category: "wedding",
    idealFor: "Akad, Resepsi & Lamaran",
    strikePrice: "Rp 70.000",
    promoPrice: "Rp 30.000",
    demoUrl: "/templates/wedding-luxury/index.html",
    imageUrl: "/templates/wedding-luxury/preview.png",
    features: [
      "Cover stationery mewah + nama tamu otomatis (?to=...)",
      "Save the Date, hitung mundur, Google Calendar & Maps",
      "Rangkaian acara, Dress Code Palette & galeri lightbox",
      "Amplop digital 1-klik salin rekening & RSVP buku tamu",
    ],
  },
];

export const ORDER_STEPS = [
  {
    step: "01",
    title: "Pilih Tema & Chat WA",
    desc: "Coba live demo langsung di katalog ini, pilih tema favoritmu, lalu klik tombol pesan ke WhatsApp.",
  },
  {
    step: "02",
    title: "Kirim Foto, Ucapan & Lagu",
    desc: "Kirim materi foto kenangan, pesan personal, dan link lagu favorit kalian. Praktis tanpa ribet.",
  },
  {
    step: "03",
    title: "Jadi dalam 1×24 Jam",
    desc: "Link website kado spesialmu langsung aktif selamanya dan siap dikirim tepat saat momen spesial!",
  },
];

export const COMPARISON_POINTS = [
  {
    aspect: "Kesan Pertama",
    ordinary: "Chat panjang gampang tenggelam atau kado fisik yang cepat terlupakan.",
    digital: "Link interaktif dengan musik, animasi, dan game yang bikin senyum dari detik pertama.",
  },
  {
    aspect: "Waktu Persiapan (H-1)",
    ordinary: "Toko online butuh 2–4 hari pengiriman, sering mepet saat mendadak.",
    digital: "Cukup kirim foto & ucapan — selesai dalam 1×24 jam, anti panik H-1.",
  },
  {
    aspect: "Daya Simpan Kenangan",
    ordinary: "Bunga cepat layu, kartu ucapan kertas mudah hilang atau sobek.",
    digital: "Aktif selamanya di link khusus, bisa dibuka kapan pun dari HP pasangan.",
  },
  {
    aspect: "Biaya",
    ordinary: "Ratusan ribu untuk barang generik yang sama dengan orang lain.",
    digital: "Mulai Rp 30.000 sudah 100% personal dengan foto, cerita, dan lagu kalian.",
  },
];

export const FAQS = [
  {
    q: "Apakah website kadonya benar-benar aktif selamanya?",
    a: "Ya! Link khusus kado digitalmu aktif selamanya tanpa biaya perpanjangan bulanan, jadi bisa dibuka lagi kapan saja untuk bernostalgia.",
  },
  {
    q: "Berapa lama proses pembuatannya? Bisa untuk H-1?",
    a: "Proses normal maksimal 1×24 jam kerja setelah foto dan teks ucapan lengkap. Kalau butuh cepat untuk H-1, langsung kabari lewat WhatsApp agar kami prioritaskan.",
  },
  {
    q: "Apakah bisa pakai lagu background dan foto sendiri?",
    a: "Tentu bisa! Kamu bebas kirim foto-foto kenangan, teks surat/ucapan, kuis couple, sampai request lagu favorit kalian (cukup kirim judul atau link YouTube/Spotify).",
  },
  {
    q: "Apakah tampilannya rapi kalau dibuka lewat HP?",
    a: "Semua tema dirancang mobile-first dan responsif penuh di layar HP maupun laptop. Kamu bisa langsung cek sendiri lewat tombol Preview Langsung (mode HP/Desktop) di atas.",
  },
  {
    q: "Apakah bisa request revisi kalau ada typo atau mau ganti foto?",
    a: "Bisa dong! Sebelum link final kamu kirim ke pasangan, kami beri sesi preview dulu dan gratis revisi minor untuk teks atau penggantian foto.",
  },
];
