/* ===== DATA MATERI ===== */
const MATERI = [
  {
    id: "m1",
    tab: "Materi 1: Proposal Penelitian",
    judul: "Struktur Proposal Penelitian",
    ringkasan: "Proposal penelitian adalah rencana tertulis tentang penelitian yang AKAN dilakukan. Isinya meyakinkan pembaca bahwa masalah penting, teori memadai, dan metode tepat. Karena belum ada hasil, proposal hanya sampai Bab III (Bab I-III).",
    kelompok: [
      {
        nama: "Proposal Penelitian",
        bagian: [
          { judul: "Bagian Awal", isi: ["Halaman judul", "Lembar pengesahan", "Kata pengantar", "Daftar isi, daftar tabel, daftar gambar"] },
          { judul: "Bab I Pendahuluan", isi: ["Latar belakang masalah", "Rumusan masalah", "Tujuan penelitian", "Manfaat penelitian", "Batasan masalah"] },
          { judul: "Bab II Tinjauan Pustaka", isi: ["Landasan teori", "Penelitian terdahulu yang relevan", "Kerangka pemikiran", "Hipotesis (jika penelitian kuantitatif)"] },
          { judul: "Bab III Metode Penelitian", isi: ["Jenis/pendekatan penelitian", "Lokasi dan waktu penelitian", "Populasi dan sampel / subjek penelitian", "Teknik pengumpulan data", "Teknik analisis data", "Jadwal penelitian"] },
          { judul: "Bagian Akhir", isi: ["Daftar pustaka", "Lampiran (instrumen, jadwal, dll.)"] }
        ],
        catatan: "Contoh Informatika: penelitian analisis sentimen, perancangan sistem informasi, atau uji performa algoritma. Urutan dan nama bab dapat sedikit berbeda antar kampus, ikuti pedoman institusi."
      }
    ]
  },
  {
    id: "m2",
    tab: "Materi 2: Bisnis, Proyek, Kegiatan",
    judul: "Struktur Proposal Bisnis, Proyek, dan Kegiatan",
    ringkasan: "Ketiganya adalah proposal non-penelitian yang bersifat semiformal/praktis. Tujuannya meminta persetujuan, dana, atau kerja sama. Bedanya: proposal bisnis menawarkan usaha, proposal proyek menawarkan pekerjaan dengan hasil (deliverable) tertentu, proposal kegiatan menawarkan acara.",
    kelompok: [
      {
        nama: "Proposal Bisnis",
        bagian: [
          { judul: "Ringkasan Eksekutif", isi: ["Gambaran singkat usaha dan peluangnya"] },
          { judul: "Profil Usaha", isi: ["Visi dan misi", "Bidang usaha", "Struktur organisasi"] },
          { judul: "Analisis Pasar", isi: ["Target pasar", "Pesaing", "Analisis SWOT"] },
          { judul: "Produk / Layanan", isi: ["Deskripsi produk", "Keunggulan"] },
          { judul: "Strategi Pemasaran & Operasional", isi: ["Promosi, harga, distribusi", "Alur operasional"] },
          { judul: "Rencana Keuangan", isi: ["Modal awal", "Proyeksi pendapatan", "Break-even point"] },
          { judul: "Penutup", isi: ["Ajakan kerja sama / permohonan pendanaan"] }
        ],
        catatan: "Contoh Informatika: startup aplikasi, jasa pembuatan website."
      },
      {
        nama: "Proposal Proyek",
        bagian: [
          { judul: "Pendahuluan", isi: ["Latar belakang", "Tujuan proyek"] },
          { judul: "Ruang Lingkup & Deliverables", isi: ["Batasan pekerjaan", "Luaran yang diserahkan"] },
          { judul: "Metode & Tahapan Kerja", isi: ["Metodologi (mis. Agile/Waterfall)", "Tahap analisis, desain, implementasi, uji"] },
          { judul: "Jadwal & Tim", isi: ["Timeline", "Peran anggota tim"] },
          { judul: "Anggaran", isi: ["Rincian biaya"] },
          { judul: "Risiko & Penutup", isi: ["Mitigasi risiko", "Penutup"] }
        ],
        catatan: "Contoh Informatika: proposal pembuatan aplikasi untuk klien/instansi."
      },
      {
        nama: "Proposal Kegiatan",
        bagian: [
          { judul: "Pendahuluan", isi: ["Latar belakang", "Tujuan kegiatan"] },
          { judul: "Identitas Kegiatan", isi: ["Nama dan tema kegiatan", "Waktu dan tempat", "Sasaran peserta"] },
          { judul: "Susunan Panitia", isi: ["Penanggung jawab, ketua, sekretaris, bendahara, seksi"] },
          { judul: "Rencana Acara (Rundown)", isi: ["Jadwal kegiatan"] },
          { judul: "Rencana Anggaran Biaya (RAB)", isi: ["Pemasukan dan pengeluaran"] },
          { judul: "Penutup", isi: ["Harapan dan ucapan terima kasih", "Lampiran"] }
        ],
        catatan: "Contoh Informatika: proposal seminar teknologi, hackathon, atau workshop."
      }
    ]
  },
  {
    id: "m3",
    tab: "Materi 3: Makalah",
    judul: "Struktur Makalah",
    ringkasan: "Makalah adalah karya tulis ilmiah yang mengkaji suatu topik berdasarkan sumber/data yang SUDAH ada. Berdasarkan pola penalaran, makalah dibedakan menjadi deduktif, induktif, dan campuran. Jenis yang dipilih dinyatakan pada pendahuluan.",
    kelompok: [
      {
        nama: "Makalah Deduktif",
        bagian: [
          { judul: "Bagian Awal", isi: ["Cover", "Kata pengantar", "Daftar isi"] },
          { judul: "Bab I Pendahuluan", isi: ["Latar belakang", "Rumusan masalah", "Tujuan"] },
          { judul: "Bab II Pembahasan", isi: ["Teori/prinsip umum lebih dahulu", "Dilanjutkan penerapan pada kasus khusus"] },
          { judul: "Bab III Penutup", isi: ["Kesimpulan", "Saran"] },
          { judul: "Daftar Pustaka", isi: ["Daftar rujukan yang dikutip"] }
        ],
        catatan: "Pola: umum ke khusus. Contoh: dari teori keamanan informasi ke analisis satu kasus kebocoran data."
      },
      {
        nama: "Makalah Induktif",
        bagian: [
          { judul: "Bagian Awal", isi: ["Cover", "Kata pengantar", "Daftar isi"] },
          { judul: "Bab I Pendahuluan", isi: ["Latar belakang", "Rumusan masalah", "Tujuan"] },
          { judul: "Bab II Pembahasan", isi: ["Data/fakta/kasus khusus lebih dahulu", "Dianalisis hingga muncul pola/generalisasi"] },
          { judul: "Bab III Penutup", isi: ["Kesimpulan umum", "Saran"] },
          { judul: "Daftar Pustaka", isi: ["Daftar rujukan yang dikutip"] }
        ],
        catatan: "Pola: khusus ke umum. Contoh: dari beberapa kasus phishing ke simpulan pola serangan secara umum."
      },
      {
        nama: "Makalah Campuran",
        bagian: [
          { judul: "Bagian Awal", isi: ["Cover", "Kata pengantar", "Daftar isi"] },
          { judul: "Bab I Pendahuluan", isi: ["Latar belakang", "Rumusan masalah", "Tujuan"] },
          { judul: "Bab II Pembahasan", isi: ["Landasan teori (deduktif)", "Data/kasus dan analisis (induktif)", "Keterkaitan teori dan data"] },
          { judul: "Bab III Penutup", isi: ["Kesimpulan", "Saran"] },
          { judul: "Daftar Pustaka", isi: ["Daftar rujukan yang dikutip"] }
        ],
        catatan: "Pola: menggabungkan penalaran deduktif dan induktif dalam satu pembahasan."
      }
    ]
  }
];

/* ===== ATURAN CHECKER =====
   Tiap bagian: nama, kunci (kata kunci yang dicari), saran bila tidak ditemukan */
const BAGIAN_MAKALAH_AWAL = [
  { nama: "Pendahuluan", kunci: ["pendahuluan"], saran: "Tambahkan Bab I Pendahuluan." },
  { nama: "Latar belakang", kunci: ["latar belakang"], saran: "Jelaskan latar belakang topik." },
  { nama: "Rumusan masalah", kunci: ["rumusan masalah"], saran: "Tuliskan rumusan masalah." },
  { nama: "Tujuan", kunci: ["tujuan"], saran: "Nyatakan tujuan penulisan." }
];
const AKHIR_MAKALAH = [
  { nama: "Kesimpulan", kunci: ["kesimpulan", "simpulan"], saran: "Tutup dengan kesimpulan." },
  { nama: "Saran", kunci: ["saran"], saran: "Tambahkan saran." },
  { nama: "Daftar pustaka", kunci: ["daftar pustaka", "referensi", "rujukan"], saran: "Cantumkan daftar pustaka." }
];

const CHECKER = {
  penelitian: {
    label: "Proposal Penelitian",
    bagian: [
      { nama: "Latar belakang", kunci: ["latar belakang"], saran: "Bab I perlu latar belakang masalah." },
      { nama: "Rumusan masalah", kunci: ["rumusan masalah"], saran: "Tambahkan rumusan masalah." },
      { nama: "Tujuan penelitian", kunci: ["tujuan"], saran: "Tambahkan tujuan penelitian." },
      { nama: "Manfaat penelitian", kunci: ["manfaat"], saran: "Tambahkan manfaat penelitian." },
      { nama: "Tinjauan pustaka / landasan teori", kunci: ["tinjauan pustaka", "landasan teori", "kajian pustaka", "kajian teori"], saran: "Bab II perlu tinjauan pustaka/landasan teori." },
      { nama: "Metode penelitian", kunci: ["metode penelitian", "metodologi"], saran: "Bab III perlu metode penelitian." },
      { nama: "Teknik pengumpulan data", kunci: ["pengumpulan data"], saran: "Jelaskan teknik pengumpulan data." },
      { nama: "Teknik analisis data", kunci: ["analisis data"], saran: "Jelaskan teknik analisis data." },
      { nama: "Daftar pustaka", kunci: ["daftar pustaka", "referensi"], saran: "Cantumkan daftar pustaka." }
    ]
  },
  bisnis: {
    label: "Proposal Bisnis",
    bagian: [
      { nama: "Ringkasan eksekutif", kunci: ["ringkasan eksekutif", "executive summary"], saran: "Awali dengan ringkasan eksekutif." },
      { nama: "Profil usaha", kunci: ["profil usaha", "profil perusahaan", "visi", "misi"], saran: "Tambahkan profil usaha (visi, misi)." },
      { nama: "Analisis pasar", kunci: ["analisis pasar", "target pasar", "swot"], saran: "Tambahkan analisis pasar/SWOT." },
      { nama: "Produk / layanan", kunci: ["produk", "layanan", "jasa"], saran: "Jelaskan produk/layanan." },
      { nama: "Strategi pemasaran", kunci: ["pemasaran", "promosi"], saran: "Tambahkan strategi pemasaran." },
      { nama: "Rencana keuangan", kunci: ["keuangan", "modal", "break even", "proyeksi"], saran: "Tambahkan rencana keuangan." },
      { nama: "Penutup", kunci: ["penutup"], saran: "Tutup dengan penutup." }
    ]
  },
  proyek: {
    label: "Proposal Proyek",
    bagian: [
      { nama: "Latar belakang", kunci: ["latar belakang", "pendahuluan"], saran: "Tambahkan latar belakang." },
      { nama: "Tujuan proyek", kunci: ["tujuan"], saran: "Nyatakan tujuan proyek." },
      { nama: "Ruang lingkup", kunci: ["ruang lingkup", "lingkup", "batasan"], saran: "Tentukan ruang lingkup." },
      { nama: "Deliverables / luaran", kunci: ["deliverable", "luaran", "output", "hasil akhir"], saran: "Sebutkan luaran proyek." },
      { nama: "Metode / tahapan kerja", kunci: ["metode", "tahapan", "metodologi"], saran: "Jelaskan metode/tahapan kerja." },
      { nama: "Jadwal", kunci: ["jadwal", "timeline"], saran: "Tambahkan jadwal." },
      { nama: "Anggaran", kunci: ["anggaran", "biaya"], saran: "Tambahkan anggaran." },
      { nama: "Risiko", kunci: ["risiko", "resiko"], saran: "Tambahkan analisis risiko." }
    ]
  },
  kegiatan: {
    label: "Proposal Kegiatan",
    bagian: [
      { nama: "Latar belakang", kunci: ["latar belakang"], saran: "Tambahkan latar belakang." },
      { nama: "Tujuan kegiatan", kunci: ["tujuan"], saran: "Tambahkan tujuan kegiatan." },
      { nama: "Nama / tema kegiatan", kunci: ["nama kegiatan", "tema"], saran: "Cantumkan nama dan tema kegiatan." },
      { nama: "Waktu dan tempat", kunci: ["waktu", "tempat", "tanggal"], saran: "Cantumkan waktu dan tempat." },
      { nama: "Sasaran peserta", kunci: ["sasaran", "peserta"], saran: "Tentukan sasaran peserta." },
      { nama: "Susunan panitia", kunci: ["panitia"], saran: "Tambahkan susunan panitia." },
      { nama: "Rencana anggaran biaya", kunci: ["anggaran", "rab"], saran: "Tambahkan RAB." },
      { nama: "Penutup", kunci: ["penutup"], saran: "Tutup dengan penutup." }
    ]
  },
  deduktif: {
    label: "Makalah Deduktif",
    bagian: [
      ...BAGIAN_MAKALAH_AWAL,
      { nama: "Teori / prinsip umum", kunci: ["teori", "prinsip umum", "landasan", "konsep umum"], saran: "Deduktif: mulai pembahasan dari teori/prinsip umum." },
      { nama: "Penerapan pada kasus khusus", kunci: ["penerapan", "kasus", "studi kasus", "contoh khusus"], saran: "Deduktif: lanjutkan ke penerapan pada kasus khusus." },
      ...AKHIR_MAKALAH
    ]
  },
  induktif: {
    label: "Makalah Induktif",
    bagian: [
      ...BAGIAN_MAKALAH_AWAL,
      { nama: "Data / fakta / kasus khusus", kunci: ["data", "fakta", "kasus", "observasi"], saran: "Induktif: mulai pembahasan dari data/fakta khusus." },
      { nama: "Analisis / pola / generalisasi", kunci: ["analisis", "pola", "generalisasi"], saran: "Induktif: tarik pola atau generalisasi dari data." },
      ...AKHIR_MAKALAH
    ]
  },
  campuran: {
    label: "Makalah Campuran",
    bagian: [
      ...BAGIAN_MAKALAH_AWAL,
      { nama: "Landasan teori (unsur deduktif)", kunci: ["teori", "landasan", "prinsip umum"], saran: "Campuran: sertakan landasan teori." },
      { nama: "Data / kasus (unsur induktif)", kunci: ["data", "fakta", "kasus", "observasi"], saran: "Campuran: sertakan data/kasus." },
      { nama: "Analisis keterkaitan teori dan data", kunci: ["analisis", "pembahasan", "keterkaitan"], saran: "Campuran: hubungkan teori dengan data." },
      ...AKHIR_MAKALAH
    ]
  }
};

const CONTOH = {
  penelitian: "BAB I PENDAHULUAN\n1.1 Latar Belakang\n1.2 Rumusan Masalah\n1.3 Tujuan Penelitian\n1.4 Manfaat Penelitian\nBAB II TINJAUAN PUSTAKA\n2.1 Landasan Teori\nBAB III METODE PENELITIAN\n3.1 Teknik Pengumpulan Data\nDAFTAR PUSTAKA",
  bisnis: "Ringkasan Eksekutif\nProfil Usaha (visi dan misi)\nAnalisis Pasar dan SWOT\nProduk dan Layanan\nStrategi Pemasaran\nRencana Keuangan\nPenutup",
  proyek: "Latar Belakang\nTujuan Proyek\nRuang Lingkup\nDeliverables\nMetode dan Tahapan Kerja\nJadwal\nAnggaran",
  kegiatan: "Latar Belakang\nTujuan Kegiatan\nNama Kegiatan dan Tema\nWaktu dan Tempat\nSasaran Peserta\nSusunan Panitia\nRencana Anggaran Biaya\nPenutup",
  deduktif: "BAB I PENDAHULUAN\nLatar Belakang\nRumusan Masalah\nTujuan\nBAB II PEMBAHASAN\nTeori umum keamanan informasi\nPenerapan pada kasus kebocoran data\nBAB III PENUTUP\nKesimpulan\nSaran\nDaftar Pustaka",
  induktif: "BAB I PENDAHULUAN\nLatar Belakang\nRumusan Masalah\nTujuan\nBAB II PEMBAHASAN\nData kasus phishing\nAnalisis pola serangan\nBAB III PENUTUP\nKesimpulan\nSaran\nDaftar Pustaka",
  campuran: "BAB I PENDAHULUAN\nLatar Belakang\nRumusan Masalah\nTujuan\nBAB II PEMBAHASAN\nLandasan Teori\nData Kasus\nAnalisis keterkaitan teori dan data\nBAB III PENUTUP\nKesimpulan\nSaran\nDaftar Pustaka"
};

/* ===== SOAL KUIS ===== */
const KUIS = [
  {
    q: "Proposal penelitian pada umumnya terdiri dari bab apa saja?",
    o: ["Bab I-V lengkap dengan hasil dan pembahasan", "Bab I Pendahuluan, Bab II Tinjauan Pustaka, Bab III Metode Penelitian", "Hanya Pendahuluan dan Penutup", "Ringkasan eksekutif dan rencana keuangan"],
    a: 1,
    e: "Proposal adalah rencana, jadi belum memuat hasil dan pembahasan. Strukturnya berhenti di Bab III."
  },
  {
    q: "Bagian mana yang menjelaskan teknik pengumpulan dan analisis data dalam proposal penelitian?",
    o: ["Bab I Pendahuluan", "Bab II Tinjauan Pustaka", "Bab III Metode Penelitian", "Lampiran"],
    a: 2,
    e: "Teknik pengumpulan dan analisis data dibahas pada Bab III Metode Penelitian."
  },
  {
    q: "Hipotesis biasanya dicantumkan pada proposal penelitian jenis...",
    o: ["Kualitatif murni", "Kuantitatif", "Proposal kegiatan", "Proposal bisnis"],
    a: 1,
    e: "Hipotesis umumnya dipakai pada penelitian kuantitatif dan diletakkan di Bab II (kerangka pemikiran dan hipotesis)."
  },
  {
    q: "Bagian yang WAJIB ada pada proposal bisnis namun tidak ada pada proposal kegiatan adalah...",
    o: ["Penutup", "Latar belakang", "Rencana keuangan dan analisis pasar", "Susunan panitia"],
    a: 2,
    e: "Proposal bisnis memuat analisis pasar dan rencana keuangan usaha. Proposal kegiatan memuat panitia dan RAB."
  },
  {
    q: "Susunan panitia dan rundown acara merupakan ciri khas proposal...",
    o: ["Penelitian", "Bisnis", "Proyek", "Kegiatan"],
    a: 3,
    e: "Proposal kegiatan (misalnya seminar atau hackathon) memuat susunan panitia dan rencana acara."
  },
  {
    q: "Istilah 'deliverables' pada proposal proyek berarti...",
    o: ["Daftar pustaka proyek", "Luaran/hasil yang diserahkan kepada klien", "Biaya operasional", "Visi dan misi tim"],
    a: 1,
    e: "Deliverables adalah luaran konkret proyek, misalnya aplikasi, dokumentasi, atau laporan pengujian."
  },
  {
    q: "Makalah yang pembahasannya bergerak dari teori umum ke kasus khusus disebut makalah...",
    o: ["Induktif", "Deduktif", "Campuran", "Naratif"],
    a: 1,
    e: "Penalaran deduktif bergerak dari umum ke khusus. Induktif sebaliknya (khusus ke umum)."
  },
  {
    q: "Makalah induktif dimulai dari...",
    o: ["Teori umum", "Kesimpulan", "Data, fakta, atau kasus khusus", "Daftar pustaka"],
    a: 2,
    e: "Makalah induktif memulai dari data/fakta khusus, lalu menarik pola atau generalisasi."
  },
  {
    q: "Perbedaan mendasar proposal dengan makalah adalah...",
    o: ["Proposal merencanakan hal yang akan dilakukan, makalah mengkaji topik berdasarkan sumber/data yang sudah ada", "Proposal selalu lebih panjang", "Makalah wajib memakai metode penelitian Bab III", "Tidak ada perbedaan"],
    a: 0,
    e: "Proposal bersifat rencana masa depan, sedangkan makalah adalah kajian atas data/sumber yang sudah tersedia."
  },
  {
    q: "Pada makalah, jenis makalah (deduktif/induktif/campuran) sebaiknya dinyatakan di bagian...",
    o: ["Pendahuluan", "Daftar pustaka", "Lampiran", "Kata pengantar saja"],
    a: 0,
    e: "Jenis makalah dinyatakan pada pendahuluan agar pembaca memahami pola penalarannya."
  }
];