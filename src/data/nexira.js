export const CONTACT_EMAIL = 'nexiraid@gmail.com';

export const WHATSAPP_CONTACTS = [
  {
    id: 'wa-1',
    label: 'WhatsApp 1',
    display: '0855-4016-4112',
    phone: '6285540164112',
  },
  {
    id: 'wa-2',
    label: 'WhatsApp 2',
    display: '0821-2409-8158',
    phone: '6282124098158',
  },
];

export const TECH_STACK = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind',
  'Node.js',
  'PHP',
  'MySQL',
  'Figma',
  'Framer Motion',
  'PostgreSQL',
  'Three.js',
];

export const SERVICES = [
  {
    id: 'web',
    t: 'Website & landing page',
    d: 'Situs cepat dan responsif yang mudah ditemukan di Google.',
    g: ['React', 'Next.js', 'SEO'],
    img: '/porto/landing.jpeg',
    w: 2048,
    h: 2048,
  },
  {
    id: 'app',
    t: 'Aplikasi web & dashboard',
    d: 'Sistem kustom untuk bisnis Anda: panel admin, laporan, dan pembayaran online.',
    g: ['Node.js', 'PHP', 'MySQL', 'API'],
    img: '/porto/dashboard.jpeg',
    w: 2048,
    h: 2048,
  },
  {
    id: 'uiux',
    t: 'Desain UI/UX',
    d: 'Antarmuka yang jelas dan nyaman dipakai, dari riset pengguna sampai prototipe.',
    g: ['Figma', 'Prototipe', 'Riset'],
    img: '/porto/design.jpeg',
    w: 2048,
    h: 2048,
  },
  {
    id: 'brand',
    t: 'Branding & logo',
    d: 'Identitas visual yang konsisten di semua media.',
    g: ['Logo', 'Panduan merek'],
    img: '/porto/logo.jpeg',
    w: 2048,
    h: 2048,
  },
  {
    id: 'care',
    t: 'Perawatan & optimasi',
    d: 'Pembaruan rutin, pemantauan, dan peningkatan kecepatan setelah rilis.',
    g: ['Monitoring', 'Kecepatan'],
    img: '/porto/optimasi.jpeg',
    w: 2048,
    h: 2048,
  },
];

export const STATS = [
  { to: 48, suffix: '+', label: 'Proyek selesai' },
  { to: 32, suffix: '', label: 'Klien aktif' },
  { to: 98, suffix: '%', label: 'Klien puas' },
  { to: 4, suffix: '+ tahun', label: 'Pengalaman' },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'landing', label: 'Landing Page' },
  { id: 'webapp', label: 'Aplikasi & Web' },
  { id: 'mobile', label: 'Mobile & UI/UX' },
];

export const PROJECTS = [
  {
    id: 'acces',
    cat: 'mobile',
    n: 'ACCES – Absensi Digital',
    d: 'Aplikasi absensi lapangan berbasis lokasi & foto',
    img: '/porto/Acces.png',
    w: 1536,
    h: 1024,
    t: ['PHP', 'MySQL', 'Tailwind CSS', 'PWA'],
    year: '2026',
    role: 'Mobile Web App · PWA',
    summary:
      'Sistem absensi elektronik BBWS Cimanuk–Cisanggarung untuk pencatatan kehadiran petugas dalam radius lokasi (geofencing), verifikasi foto lapangan, laporan kegiatan harian, dan pengajuan izin secara real-time.',
  },
  {
    id: 'landing-kost',
    cat: 'landing',
    wide: true,
    matBg: 'linear-gradient(135deg, #1b2438, #2e3d5c)',
    n: 'Dotama Kost',
    d: 'Landing page kost eksklusif putri & buku tamu digital',
    img: '/porto/landing_kost.png',
    w: 1275,
    h: 617,
    t: ['Landing Page', 'UI/UX', 'Booking'],
    year: '2026',
    role: 'Landing Page · UMKM',
    summary:
      'Landing page untuk Dotama Kost Eksklusif Putri yang menampilkan ketersediaan kamar secara langsung, informasi fasilitas dan promo laundry bulanan bagi penghuni, serta fitur pengisian buku tamu online.',
  },
  {
    id: 'hidrologi',
    cat: 'webapp',
    n: 'Sistem Informasi Hidrologi',
    d: 'Dashboard monitoring pos duga air & curah hujan',
    img: '/porto/sdatelemetry.png',
    w: 1536,
    h: 1024,
    t: ['Node.js', 'JavaScript', 'Peta Interaktif'],
    year: '2026',
    role: 'Web Application',
    summary:
      'Dashboard pemantauan kondisi Pos Duga Air (PDA) dan Pos Curah Hujan (PCH) BBWS Mesuji Sekampung di wilayah Lampung berbasis peta interaktif, indikator status siaga, serta ekspor laporan Excel dan PDF.',
  },
  {
    id: 'landing-coffee',
    cat: 'landing',
    wide: true,
    matBg: 'linear-gradient(135deg, #3b281c, #694933)',
    n: 'Dotama Coffee',
    d: 'Landing page kedai kopi bergaya buku catatan & menu',
    img: '/porto/landing_coffee.png',
    w: 1004,
    h: 558,
    t: ['Landing Page', 'F&B', 'Branding'],
    year: '2026',
    role: 'Landing Page · F&B',
    summary:
      'Landing page berkonsep buku catatan hangat untuk Dotama Coffee & Snack Bar yang menyajikan katalog minuman kopi pilihan, foto suasana kedai, peta lokasi, dan akses pemesanan langsung.',
  },
  {
    id: 'monfund',
    cat: 'webapp',
    n: 'MonFund Crowdfunding',
    d: 'Platform penggalangan dana kampus berbasis Web3',
    img: '/porto/Monfund.png',
    w: 1448,
    h: 1086,
    t: ['Web3', 'Blockchain', 'React'],
    year: '2026',
    role: 'Web3 Platform',
    summary:
      'Platform crowdfunding berbasis teknologi blockchain untuk mendanai program inovatif di lingkungan kampus secara transparan lengkap dengan koneksi dompet digital.',
  },
  {
    id: 'landing-laundry',
    cat: 'landing',
    wide: true,
    matBg: 'linear-gradient(135deg, #071d49, #0c47a1)',
    n: 'Dotama Coin Laundry',
    d: 'Landing page layanan coin laundry, tarif & promo',
    img: '/porto/landing_Laundry.png',
    w: 1263,
    h: 628,
    t: ['Landing Page', 'SEO Lokal', 'UMKM'],
    year: '2026',
    role: 'Landing Page · UMKM',
    summary:
      'Landing page Dotama Coin Laundry di Villa Pamulang, Tangerang Selatan yang memuat pilihan kapasitas mesin 4–10 kg, daftar harga layanan self-service & drop-off, info promo mingguan, serta kontak WhatsApp antar-jemput.',
  },
  {
    id: 'arindo',
    cat: 'webapp',
    n: 'Arindo Pratama',
    d: 'Website company profile perusahaan instrumentasi',
    img: '/porto/Arindo.png',
    w: 1448,
    h: 1086,
    t: ['PHP', 'MySQL', 'JavaScript'],
    year: '2025',
    role: 'Company Profile Website',
    summary:
      'Website profil perusahaan CV Arindo Pratama yang menampilkan layanan sistem instrumentasi, data logger, telemetri, serta katalog produk dan portofolio proyek secara informatif.',
  },
  {
    id: 'laundry',
    cat: 'mobile',
    n: 'Project Laundry App',
    d: 'Desain aplikasi booking laundry & self-service',
    img: '/porto/Laundry.png',
    w: 1448,
    h: 1086,
    t: ['Figma', 'UI/UX Design', 'Mobile App'],
    year: '2025',
    role: 'UI/UX · Mobile App',
    summary:
      'Perancangan antarmuka aplikasi mobile untuk memesan layanan laundry, memilih mesin self-service, memantau progres cucian secara real-time, hingga pengisian saldo deposit pelanggan.',
  },
  {
    id: 'serenity',
    cat: 'mobile',
    n: 'Serenity',
    d: 'Aplikasi penghubung senior, agenda & kas komunitas',
    img: '/porto/serenity.png',
    w: 1536,
    h: 1024,
    t: ['UI/UX', 'Mobile App', 'Komunitas'],
    year: '2025',
    role: 'UI/UX · Mobile App',
    summary:
      'Aplikasi mobile yang menjembatani komunikasi antara anggota senior dan komunitas, dilengkapi informasi agenda kegiatan terdekat, transparansi pemasukan-pengeluaran uang kas, serta direktori anggota.',
  },
  {
    id: 'library',
    cat: 'webapp',
    wide: true,
    matBg: 'linear-gradient(135deg, #0d2b63, #1e56b5)',
    n: 'E-Perpustakaan Sekolah',
    d: 'Portal katalog buku & profil perpustakaan SMK',
    img: '/porto/Library.png',
    w: 1672,
    h: 941,
    t: ['Website', 'Katalog Buku', 'UI/UX'],
    year: '2025',
    role: 'Website Pendidikan',
    summary:
      'Website E-Perpustakaan SMK Tadika Pertiwi yang memuat daftar buku populer, informasi profil dan struktur organisasi perpustakaan, serta akses pencarian koleksi literasi bagi siswa.',
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Diskusi',
    desc: 'Kami dengar kebutuhan, target pengguna, dan anggaran Anda.',
    dur: '1–2 hari',
  },
  {
    title: 'Desain',
    desc: 'Wireframe dan tampilan akhir Anda setujui sebelum coding dimulai.',
    dur: '1–2 minggu',
  },
  {
    title: 'Pengembangan',
    desc: 'Dibangun per tahap. Anda bisa melihat hasilnya setiap minggu.',
    dur: '2–6 minggu',
  },
  {
    title: 'Peluncuran',
    desc: 'Pengujian, deploy, dan pelatihan singkat untuk tim Anda.',
    dur: '3–5 hari',
  },
];

export const BRIEF_OPTIONS = {
  jenis: ['Website', 'Aplikasi web', 'Desain UI/UX', 'Branding'],
  dana: ['Di bawah 5 juta', '5–20 juta', '20–50 juta', 'Di atas 50 juta'],
  waktu: ['Secepatnya', '1–2 bulan', 'Fleksibel'],
};

export function buildBriefMessage({ jenis = 0, dana = 1, waktu = 1, name = '', note = '' }) {
  const cleanName = name.trim() || '[nama Anda]';
  const base = `Halo Nexira, saya ${cleanName}. Saya butuh ${BRIEF_OPTIONS.jenis[jenis].toLowerCase()} dengan anggaran ${BRIEF_OPTIONS.dana[dana].toLowerCase()} dan target ${BRIEF_OPTIONS.waktu[waktu].toLowerCase()}.`;
  return note.trim() ? `${base} Detail: ${note.trim()}` : base;
}
