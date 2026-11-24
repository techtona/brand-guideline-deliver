/**
 * Single source of truth for the Deliver brand guideline content.
 * Sections render from this data, so copy edits happen in one place.
 */

export const brand = {
  name: "Deliver",
  legal: "PT Sarana Indonesia Maju",
  domain: "deliver.co.id",
  version: "v1.0 — 2026",
  tagline: "Beternak lebih pasti.",
  essence:
    "Deliver adalah kemitraan broiler — kami satukan permodalan, sapronak berkualitas, dan akses pasar dalam satu sistem yang terukur, supaya peternak bisa fokus beternak dengan kepastian.",
} as const;

/** Side menu entries. `keywords` widen search (ID + EN synonyms). */
export const navItems = [
  { id: "cover", label: "00 · Cover", title: "Cover", keywords: "home awal judul" },
  { id: "story", label: "01 · Story", title: "Brand Story", keywords: "cerita misi visi problem masalah peternak kemitraan essence" },
  { id: "logo", label: "02 · Logo", title: "Logo", keywords: "logo simbol symbol unduh download svg png pdf app icon clear space ukuran minimum" },
  { id: "color", label: "03 · Color", title: "Color", keywords: "warna palet palette navy merah red amber kuning hex rgb cmyk" },
  { id: "type", label: "04 · Type", title: "Typography", keywords: "tipografi font huruf open sans hierarchy heading" },
  { id: "tone", label: "05 · Voice", title: "Voice & Tone", keywords: "tone suara gaya bahasa copywriting caption kata" },
  { id: "imagery", label: "06 · Imagery", title: "Imagery", keywords: "foto gambar photo maskot mascot ikon icon unduh download" },
  { id: "apps", label: "07 · Apps", title: "Applications", keywords: "aplikasi kartu nama business card sosmed social media instagram slide presentasi button ui" },
] as const;

export const problems = [
  {
    n: "PROBLEM 01",
    title: "Modal yang membebani",
    body: "Biaya input di muka terlalu berat untuk peternak rakyat. Deliver menanggung permodalan sapronak, peternak fokus ke operasional kandang.",
  },
  {
    n: "PROBLEM 02",
    title: "Sapronak tak menentu",
    body: "Kualitas DOC, pakan, dan obat sering tidak konsisten. Kami pasok sapronak terstandar dengan mutu yang bisa dipertanggungjawabkan.",
  },
  {
    n: "PROBLEM 03",
    title: "Akses pasar yang timpang",
    body: "Harga jual ditentukan pihak lain. Deliver menjamin serapan panen lewat jaringan pasar yang terhubung ke sistem.",
  },
] as const;

type LogoRule = {
  tag: "Do" | "Don't";
  body: string;
  /** modifier class on .dd__art */
  art?: string;
  logoHeight: number;
};

export const logoRules: LogoRule[] = [
  { tag: "Don't", body: "Jangan stretch, condensed, atau ubah proporsi.", art: "dd__art--stretch", logoHeight: 30 },
  { tag: "Don't", body: "Jangan ganti warna di luar palet brand.", art: "dd__art--hue", logoHeight: 32 },
  { tag: "Don't", body: "Jangan pakai versi kontras rendah di atas latar gelap.", art: "dd__art--dark", logoHeight: 32 },
  { tag: "Don't", body: "Jangan beri shadow, outline, atau taruh di atas foto ramai.", art: "dd__art--hatch", logoHeight: 32 },
  { tag: "Do", body: "Gunakan logo resmi dengan proporsi asli.", logoHeight: 34 },
  { tag: "Do", body: "Pastikan kontras cukup terhadap latar.", art: "dd__art--paper", logoHeight: 34 },
  { tag: "Do", body: "Gunakan versi berwarna di latar netral terang.", art: "dd__art--neutral", logoHeight: 34 },
  { tag: "Do", body: "Hormati clear space & ukuran minimum.", logoHeight: 34 },
];

export type Swatch = {
  name: string;
  role?: string;
  hex: string;
  rgb: string;
  use: string;
  /** light chips need a hairline so they read as a surface */
  outlined?: boolean;
};

export const primaryColors: Swatch[] = [
  {
    name: "Deliver Navy",
    role: "— PRIMARY",
    hex: "#082852",
    rgb: "8 · 40 · 82",
    use: "Warna utama brand: blok brand, header, latar materi, dan tombol utama. Tenang, tegas, dan bisa dipercaya.",
  },
  {
    name: "Deliver Red",
    role: "— SECONDARY",
    hex: "#E12B1A",
    rgb: "225 · 43 · 26",
    use: "Energi brand: aksen, highlight, angka penting, dan warna logo. Pakai hemat — bukan untuk bidang besar.",
  },
  {
    name: "Ink",
    role: "— NEUTRAL",
    hex: "#17191C",
    rgb: "23 · 25 · 28",
    use: "Teks utama, headline, dan ikon. Near-black hangat — bukan hitam murni.",
  },
];

export const secondaryColors: Swatch[] = [
  {
    name: "Charcoal",
    role: "— NEUTRAL",
    hex: "#33373E",
    rgb: "51 · 55 · 62",
    use: "Body copy, sub-heading, ikon sekunder pada latar terang.",
  },
  {
    name: "Off-White",
    hex: "#F6F4F0",
    rgb: "246 · 244 · 240",
    use: "Latar utama dokumen, kartu, ruang napas.",
    outlined: true,
  },
  {
    name: "Grey",
    hex: "#8A8D92",
    rgb: "138 · 141 · 146",
    use: "Caption, metadata, label sekunder, hairline kuat.",
  },
  {
    name: "Deliver Amber",
    role: "— ACCENT",
    hex: "#FBB13F",
    rgb: "251 · 177 · 63",
    use: "Diambil dari bulu teratas logo. Aksen hangat untuk highlight, badge, dan data. Hemat — jangan untuk teks di latar terang.",
  },
];

export const usageRatio = [
  { label: "Off-white / neutrals — 55%", short: "55%", flex: 55, bg: "#F6F4F0", fg: "#17191C", outlined: true },
  { label: "Deliver Navy — 25%", short: "25%", flex: 25, bg: "#082852", fg: "#ffffff" },
  { label: "Ink (text) — 10%", short: "10%", flex: 10, bg: "#17191C", fg: "#ffffff" },
  { label: "Deliver Red — 7%", short: "7%", flex: 7, bg: "#E12B1A", fg: "#ffffff" },
  { label: "Amber accent — 3%", short: "3%", flex: 3, bg: "#FBB13F", fg: "#17191C" },
];

export const typefaces = [
  { role: "Headings · Display", name: "Open Sans", varName: "--display", weight: 800 },
  { role: "Body · Text", name: "Open Sans", varName: "--body", weight: 400 },
  { role: "Data · Labels", name: "IBM Plex Mono", varName: "--mono", weight: 500 },
] as const;

export const typeScale = [
  {
    label: "H1 — Display",
    meta: ["Open Sans ExtraBold", "clamp 40–68px · -2.5% LS", "Line 1.0"],
    className: "specimen-h1",
    sample: "Beternak lebih pasti.",
  },
  {
    label: "H2 — Section",
    meta: ["Open Sans Bold", "clamp 28–40px · -2% LS", "Line 1.1"],
    className: "specimen-h2",
    sample: "Kemitraan broiler yang terukur",
  },
  {
    label: "H3 — Subhead",
    meta: ["Open Sans SemiBold", "24px · -1% LS", "Line 1.2"],
    className: "specimen-h3",
    sample: "Modal, sapronak, dan pasar dalam satu sistem",
  },
  {
    label: "Body",
    meta: ["Open Sans Regular", "17px · 0 LS", "Line 1.65"],
    className: "specimen-body",
    sample:
      "Deliver menyatukan permodalan input, sapronak berkualitas, dan akses pasar untuk peternak broiler — dengan setiap siklus yang transparan, terukur, dan bisa dipertanggungjawabkan.",
  },
  {
    label: "Caption / Label",
    meta: ["IBM Plex Mono Regular", "13px · +4% LS"],
    className: "specimen-cap",
    sample: "FIG. 04 — SIKLUS PANEN TERUKUR · DOC → PAKAN → PANEN → PASAR",
  },
];

export const principles = [
  {
    num: "01",
    title: "Clear & confident",
    body: "Langsung ke inti, kalimat pendek. Kami tahu yang kami bicarakan dan tidak bertele-tele.",
  },
  {
    num: "02",
    title: "No jargon berlebihan",
    body: "Teknologi adalah alat, bukan pamer. Jelaskan manfaat dalam bahasa peternak.",
  },
  {
    num: "03",
    title: "Fokus ke kepastian",
    body: "Bicara hasil yang terukur: modal tertanggung, sapronak terstandar, panen terserap.",
  },
  {
    num: "04",
    title: "Membumi & hormat",
    body: "Peternak adalah mitra setara. Tidak menggurui, tidak merendahkan.",
  },
];

export const sayNot = [
  {
    say: "“Modal sapronak kami tanggung. Anda fokus ke kandang, panen kami serap.”",
    not: "“Solusi disruptif berbasis AI untuk transformasi ekosistem unggas nasional.”",
  },
  {
    say: "“Setiap siklus bisa dipertanggungjawabkan — angka pakan, bobot, dan hasil panen terbuka untuk Anda.”",
    not: "“Leverage real-time data synergy untuk maximize ROI ternak Anda!!!”",
  },
  {
    say: "“Sapronak berkualitas, terstandar, datang tepat waktu.”",
    not: "“Premium next-gen input terbaik se-Indonesia, dijamin 100%!”",
  },
  {
    say: "“Mari tumbuh bareng. Kami partner Anda, bukan sekadar pemasok.”",
    not: "“Bergabunglah dengan revolusi! Jangan sampai ketinggalan!”",
  },
];

export const imageryDo = [
  "Cahaya alami, golden hour atau siang teduh",
  "Peternak sebagai subjek utama — tatapan & ekspresi nyata",
  "Lingkungan kandang autentik, sedikit di-styling",
  "Warna hangat, kontras natural, sedikit grain",
];

export const imageryDont = [
  "Stok foto korporat yang kaku & dingin",
  "Over-filter, HDR berlebihan, atau saturasi neon",
  "Subjek tersenyum dipaksakan ke kamera",
  "Menutupi wajah peternak demi “estetika”",
];

export const mascotPoses = [
  { src: "/brand-assets/mascot/deliver-mascot-thumbs-up.png", width: 1365, height: 1560, alt: "Maskot Deliver mengacungkan jempol sambil memegang lap", caption: "Pose jempol", stage: "paper" },
  { src: "/brand-assets/mascot/deliver-mascot-wink.png", width: 934, height: 914, alt: "Maskot Deliver mengedipkan mata dan mengacungkan jempol", caption: "Pose kedip", stage: "navy" },
] as const;

export const mascotDo = [
  "Konten sosial media dan edukasi peternak",
  "Onboarding aplikasi dan pesan sapaan",
  "Stiker, merchandise, dan pengumuman yang ramah",
];

export const mascotDont = [
  "Dokumen formal: kontrak, laporan keuangan, proposal resmi",
  "Menggantikan logo — maskot adalah pendamping, bukan logo",
  "Mengubah warna, proporsi, atau memotong tubuh maskot",
  "Di atas foto ramai sampai garis tepinya hilang",
];
