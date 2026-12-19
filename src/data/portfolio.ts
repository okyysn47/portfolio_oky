export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: "Proyek Akademik" | "Publikasi Ilmiah";
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  doi?: string;
  href?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string[];
}

export const profile = {
  name: "Oky Setiawan",
  initials: "OS",
  headline: "Sarjana Sistem Informasi · Web, Data & Operasional",
  location: "Pekanbaru, Riau",
  email: "okysn76@gmail.com",
  phone: "+6282289046186",
  whatsappUrl: "https://wa.me/6282289046186",
  availability: "Terbuka untuk peluang kerja",
  shortBio:
    "Sarjana Sistem Informasi dengan pengalaman operasional, administrasi transaksi, pengelolaan stok, dan pengembangan sistem informasi berbasis web menggunakan Laravel dan MySQL.",
  aboutParagraphs: [
    "Sarjana Sistem Informasi dengan pengalaman di bidang operasional, administrasi transaksi, pengelolaan stok, dan pelayanan pelanggan. Memiliki pengalaman dalam perancangan dan pengembangan sistem informasi berbasis web melalui kegiatan Kerja Praktik, termasuk pengelolaan database, implementasi hak akses pengguna, pengembangan fitur sistem, dan pengujian aplikasi.",
    "Terbiasa bekerja secara disiplin, teliti, mengikuti prosedur kerja, mengolah data, serta bekerja secara individu maupun dalam tim. Memiliki kemampuan dalam Microsoft Office, administrasi, pengolahan data, database, dan pengembangan sistem informasi. Memiliki kemampuan beradaptasi dan kemauan belajar yang tinggi serta siap berkembang di lingkungan kerja profesional pada bidang IT, Sistem Informasi, Data, Administrasi, Operasional, maupun industri lainnya.",
  ],
  education: {
    degree: "S1 Sistem Informasi",
    institution: "Universitas Muhammadiyah Riau",
    period: "2022 – 2026",
  },
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Sistem Informasi",
    items: ["Analisis Sistem", "Pengembangan Web", "Database", "Laravel", "MySQL"],
  },
  {
    category: "Administrasi",
    items: ["Data Entry", "Dokumentasi", "Pengolahan Data", "Pencatatan Transaksi"],
  },
  {
    category: "Microsoft Office",
    items: ["Word", "Excel", "PowerPoint"],
  },
  {
    category: "Pengujian Sistem",
    items: ["Black Box Testing"],
  },
  {
    category: "Operasional",
    items: ["SOP", "Ketelitian", "Manajemen Waktu"],
  },
  {
    category: "Soft Skills",
    items: ["Komunikasi", "Kerja Sama Tim", "Problem Solving", "Adaptasi"],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "sistem-informasi-masjid-an-nur",
    title: "Sistem Informasi Manajemen Layanan dan Donasi Masjid",
    subtitle: "Masjid Raya An-Nur Pekanbaru",
    category: "Proyek Akademik",
    period: "Oktober – Desember 2025",
    summary:
      "Sistem berbasis web untuk mendukung pengelolaan layanan, donasi online, keuangan kas, dan administrasi masjid secara terkomputerisasi dengan hak akses bertingkat.",
    highlights: [
      "Mengembangkan Sistem Informasi Manajemen Layanan dan Donasi Masjid berbasis web untuk mendukung pengelolaan layanan, donasi, dan administrasi secara terkomputerisasi.",
      "Mengimplementasikan fitur donasi online, kalkulator zakat, booking fasilitas, pendaftaran qurban, pengelolaan kas, data petugas, gaji, serta laporan dan monitoring.",
      "Mengimplementasikan Role-Based Access Control (RBAC) dengan pembagian hak akses untuk User, Sekretaris, dan Admin.",
      "Merancang dan mengelola database untuk data pengguna, transaksi donasi, booking fasilitas, qurban, kas masuk/keluar, dan laporan.",
      "Mengembangkan sistem menggunakan Laravel dan database MySQL.",
      "Melakukan pengujian sistem menggunakan metode Black Box Testing untuk memastikan fungsi sistem berjalan sesuai kebutuhan.",
      "Melakukan observasi, pengumpulan kebutuhan, perancangan, implementasi, pengujian, dan pemeliharaan sistem dengan pendekatan SDLC Waterfall.",
    ],
    tags: ["Laravel", "MySQL", "RBAC", "Black Box Testing", "SDLC Waterfall"],
    href: "/demo/donasi-masjid",
    repoUrl: "https://github.com/okyysn47/DonasiOnline",
  },
  {
    slug: "web-based-inventory-indofarma",
    title: "Designing a Web-Based Inventory System at PT. Indofarma Global Medika",
    subtitle: "Jurnal CoSciTech, Vol. 4 No. 2 (hlm. 341–348)",
    category: "Publikasi Ilmiah",
    period: "2023",
    summary:
      "Publikasi ilmiah sebagai Co-Author mengenai perancangan sistem inventaris berbasis web untuk membantu pencatatan dan pengelolaan stok barang secara terstruktur.",
    highlights: [
      "Dipublikasikan pada Jurnal CoSciTech (Computer Science and Information Technology), Vol. 4 No. 2, 2023, halaman 341–348.",
      "Berperan sebagai Co-Author bersama tim penulis dalam penyusunan perancangan sistem inventaris berbasis web.",
      "Membahas kebutuhan pencatatan stok dan alur informasi inventaris pada studi kasus PT. Indofarma Global Medika.",
    ],
    tags: ["Publikasi Ilmiah", "Inventory System", "Analisis Sistem", "CoSciTech"],
    doi: "10.37859/coscitech.v4i2.5398",
    href: "https://doi.org/10.37859/coscitech.v4i2.5398",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Waiter",
    company: "Bakso Mas Ardi",
    period: "2023 – 2024",
    points: [
      "Melaksanakan pekerjaan operasional sesuai prosedur dan standar pelayanan.",
      "Berkoordinasi dengan tim untuk memastikan kegiatan operasional berjalan lancar.",
      "Bekerja secara cepat dan teliti dalam kondisi kerja yang dinamis.",
      "Memastikan pesanan sesuai dengan permintaan pelanggan sebelum diserahkan.",
      "Menjaga kebersihan dan kerapian area kerja sesuai standar yang ditetapkan.",
      "Berkomunikasi secara profesional dengan pelanggan dan rekan kerja.",
    ],
  },
  {
    role: "Staf Operasional / Kasir",
    company: "Konter Saudara Ponsel",
    period: "2022 – 2023",
    points: [
      "Melakukan pencatatan transaksi dan administrasi operasional harian secara teliti.",
      "Mengelola dan memantau stok barang serta melakukan pengecekan kesesuaian antara data dan kondisi barang.",
      "Memastikan proses operasional berjalan sesuai prosedur yang ditetapkan.",
      "Menangani kebutuhan pelanggan dengan cepat dan profesional.",
      "Bertanggung jawab terhadap ketelitian transaksi dan pencatatan pekerjaan.",
      "Berkoordinasi dalam menyelesaikan kebutuhan operasional sehari-hari.",
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "implementasi-rbac-sistem-layanan-masjid-laravel",
    title: "Menerapkan Role-Based Access Control (RBAC) pada Sistem Layanan Masjid",
    excerpt:
      "Catatan implementasi pembagian hak akses User, Sekretaris, dan Admin agar pengelolaan donasi, booking fasilitas, dan laporan kas tetap tertib dan aman.",
    date: "Desember 2025",
    readTime: "4 menit baca",
    tags: ["Laravel", "RBAC", "MySQL"],
    content: [
      "Saat mengembangkan Sistem Informasi Manajemen Layanan dan Donasi Masjid untuk Masjid Raya An-Nur Pekanbaru, salah satu kebutuhan utama yang muncul sejak tahap observasi adalah pemisahan kewenangan pengguna.",
      "Dalam operasional masjid, aktivitas pencatatan transaksi donasi, persetujuan booking fasilitas, pendaftaran qurban, hingga pengelolaan kas masuk dan keluar tidak boleh diakses secara terbuka oleh sembarang peran.",
      "Dengan menerapkan Role-Based Access Control (RBAC) di Laravel, hak akses dibagi menjadi tiga peran utama: User (jemaah/pengguna umum yang dapat berdonasi, menggunakan kalkulator zakat, mendaftar qurban, dan mengajukan booking fasilitas), Sekretaris (pengelola administrasi layanan dan pencatatan harian), serta Admin (pengawas penuh terhadap data petugas, gaji, laporan, dan monitoring sistem).",
      "Pemisahan peran ini juga memudahkan perancangan skema database MySQL agar setiap perubahan data transaksi memiliki jejak tanggung jawab yang jelas serta meminimalkan kesalahan input di lingkungan operasional.",
    ],
  },
  {
    slug: "black-box-testing-dan-sdlc-waterfall",
    title: "Mengawal Kualitas Fitur dengan Black Box Testing pada Alur SDLC Waterfall",
    excerpt:
      "Bagaimana pendekatan bertahap mulai dari observasi hingga Black Box Testing membantu memastikan setiap modul sistem berjalan sesuai kebutuhan pengguna.",
    date: "November 2025",
    readTime: "3 menit baca",
    tags: ["Black Box Testing", "SDLC Waterfall", "Sistem Informasi"],
    content: [
      "Dalam proyek Kerja Praktik dengan kebutuhan administrasi yang terstruktur, pendekatan SDLC Waterfall membantu menyusun tahapan kerja secara runtut: dimulai dari observasi lapangan, pengumpulan kebutuhan, perancangan sistem dan database, implementasi, pengujian, hingga pemeliharaan.",
      "Setelah seluruh fitur—mulai dari donasi online, kalkulator zakat, pengelolaan kas, hingga laporan—selesai diimplementasikan, tahap pengujian menjadi kunci sebelum sistem digunakan.",
      "Metode Black Box Testing berfokus pada kesesuaian input dan output tiap fungsionalitas tanpa bergantung pada detail internal kode. Setiap skenario diuji layaknya pengguna nyata: apakah validasi formulir bekerja, apakah perhitungan kas masuk/keluar akurat, dan apakah pembatasan akses antar peran berjalan semestinya.",
      "Pendekatan pengujian yang disiplin membantu menemukan celah alur kerja lebih awal sehingga sistem lebih siap dipakai dalam operasional sehari-hari.",
    ],
  },
  {
    slug: "ketelitian-data-dari-operasional-ke-sistem-inventaris",
    title: "Dari Kasir & Stok Harian ke Sistem Inventaris: Pentingnya Ketelitian Data",
    excerpt:
      "Refleksi pengalaman mengelola pencatatan transaksi dan stok barang di lapangan serta relevansinya terhadap perancangan sistem informasi inventaris.",
    date: "Agustus 2024",
    readTime: "3 menit baca",
    tags: ["Operasional", "Administrasi", "Inventory"],
    content: [
      "Sebelum mendalami pengembangan sistem informasi di proyek kampus, pengalaman bekerja sebagai Staf Operasional/Kasir dan Waiter mengajarkan satu hal mendasar: sistem apa pun hanya akan seandal data yang dicatat di dalamnya.",
      "Di Konter Saudara Ponsel, pengecekan kesesuaian antara catatan stok dan kondisi fisik barang harus dilakukan secara rutin dan teliti. Selisih kecil dalam pencatatan transaksi harian dapat berdampak langsung pada laporan operasional.",
      "Pengalaman lapangan inilah yang juga terasa sangat relevan saat terlibat sebagai Co-Author pada publikasi mengenai perancangan sistem inventaris berbasis web untuk PT. Indofarma Global Medika.",
      "Memahami SOP kerja dan titik rawan kesalahan manusia di lapangan membuat perancangan form, validasi input, dan struktur laporan pada sebuah sistem informasi menjadi jauh lebih tepat sasaran.",
    ],
  },
];
