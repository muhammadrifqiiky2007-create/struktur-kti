import { OralQuestion, QuizQuestion } from '../types/academic';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==================== MATERI 1 (9 Soal) ====================
  {
    id: 'm1-q1',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Mengapa Proposal Penelitian mahasiswa Informatika berhenti pada Bab III (Metode Penelitian) dan tidak memuat Bab IV Hasil Pembahasan maupun Bab Penutup (Simpulan)?',
    options: [
      'Karena proposal merupakan rencana penelitian masa depan yang belum dieksekusi pengujian dan pengambilan datanya.',
      'Karena Bab Hasil dan Simpulan hanya wajib ditulis pada proposal kegiatan dan proposal bisnis.',
      'Karena mahasiswa Informatika cukup melampirkan kode program tanpa perlu menganalisis hasil.',
      'Karena Tinjauan Pustaka pada Bab II sudah menggantikan fungsi simpulan penelitian.',
    ],
    correctIndex: 0,
    explanation:
      'Proposal Penelitian (Materi 1) disusun sebelum penelitian berjalan. Strukturnya memaparkan masalah (Bab I), landasan teori & state of the art (Bab II), serta rencana metode penelitian (Bab III).',
    keyTerm: 'Rencana Penelitian (Bab I–III)',
  },
  {
    id: 'm1-q2',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Fungsi utama penyajian tabel perbandingan penelitian terdahulu (State of the Art) pada Bab II Tinjauan Pustaka dalam proposal skripsi Informatika adalah...',
    options: [
      'Memperpanjang jumlah halaman agar memenuhi batas minimal dosen pembimbing.',
      'Membuktikan celah riset (research gap) dan posisi kebaruan metode yang diusulkan peneliti.',
      'Menghitung Rencana Anggaran Biaya (RAB) pembelian perangkat keras penelitian.',
      'Menggantikan kebutuhan penulisan Rumusan Masalah pada Bab I.',
    ],
    correctIndex: 1,
    explanation:
      'Tinjauan Pustaka bukan sekadar kumpulan definisi, melainkan pemetaan studi terdahulu untuk menunjukkan celah penelitian (research gap) yang akan dijawab oleh riset yang diusulkan.',
    keyTerm: 'Tinjauan Pustaka & State of the Art',
  },
  {
    id: 'm1-q3',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Manakah komponen berikut yang paling tepat diletakkan di dalam Bab III Metode Penelitian pada proposal riset klasifikasi citra medis?',
    options: [
      'Susunan Panitia Pelaksana dan Rundown Seminar Proposal.',
      'Kata Pengantar penulis dan ucapan terima kasih kepada keluarga.',
      'Sumber dataset, skenario preprocessing, pembagian data latih-uji, dan metrik evaluasi (Accuracy/F1-Score).',
      'Analisis pasar kompetitor dan strategi akuisisi pelanggan UMKM.',
    ],
    correctIndex: 2,
    explanation:
      'Bab III Metode Penelitian merinci prosedur ilmiah yang dapat direplikasi, meliputi objek/dataset, instrumen, tahapan eksperimen, dan teknik analisis/evaluasi data.',
    keyTerm: 'Metode Penelitian',
  },
  {
    id: 'm1-q4',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Seorang mahasiswa menulis bagian "Batasan Masalah" pada Bab I Proposal Penelitian. Apa tujuan akademis dari subbab tersebut?',
    options: [
      'Menghindari kritik penguji dengan meniadakan rumusan masalah.',
      'Menetapkan ruang lingkup kajian agar penelitian terfokus, terukur, dan tidak melebar di luar kapasitas sumber daya.',
      'Menjelaskan keterbatasan dana panitia acara di kampus.',
      'Menyimpulkan jawaban penelitian sebelum data dikumpulkan.',
    ],
    correctIndex: 1,
    explanation:
      'Batasan Masalah pada Bab I berfungsi memagari variabel, versi dataset, atau cakupan sistem sehingga penelitian dapat diselesaikan secara mendalam dan objektif.',
    keyTerm: 'Batasan Masalah (Bab I)',
  },
  {
    id: 'm1-q5',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Apa perbedaan paling mendasar antara "Tujuan Penelitian" dan "Manfaat Penelitian" pada Bab I Proposal Penelitian?',
    options: [
      'Tujuan merujuk target akademik yang hendak dicapai untuk menjawab rumusan masalah; Manfaat merujuk dampak praktis/teoretis setelah tujuan tercapai.',
      'Tujuan berisi anggaran dana riset; Manfaat berisi daftar pustaka.',
      'Tujuan ditulis dengan kalimat tanya; Manfaat ditulis dalam bentuk tabel jadwal.',
      'Tujuan hanya ada pada makalah induktif; Manfaat hanya ada pada proposal kegiatan.',
    ],
    correctIndex: 0,
    explanation:
      'Tujuan Penelitian berpasangan langsung dengan Rumusan Masalah (misal mengukur akurasi model), sedangkan Manfaat Penelitian menjelaskan kegunaan hasil riset bagi ilmu pengetahuan atau pengguna.',
    keyTerm: 'Tujuan vs Manfaat Penelitian',
  },
  {
    id: 'm1-q6',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Pada bagian awal Proposal Penelitian, dokumen identitas resmi apakah yang membuktikan usulan topik telah disetujui secara formal sebelum seminar proposal?',
    options: [
      'Ringkasan Eksekutif dan Proyeksi ROI.',
      'Halaman Judul dan Halaman Persetujuan / Pengesahan pembimbing.',
      'Susunan Acara (Rundown) dan Daftar Konsumsi.',
      'Bab Penutup berisi Simpulan dan Saran.',
    ],
    correctIndex: 1,
    explanation:
      'Bagian Awal Proposal Penelitian mencakup Halaman Judul/Sampul, Halaman Persetujuan/Pengesahan pembimbing atau instansi, serta Daftar Isi/Tabel/Gambar.',
    keyTerm: 'Bagian Awal Proposal Penelitian',
  },
  {
    id: 'm1-q7',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Di manakah posisi yang tepat untuk meletakkan "Kerangka Pemikiran" dan "Hipotesis Penelitian" dalam struktur Proposal Penelitian kuantitatif/eksperimental?',
    options: [
      'Di dalam Bab I setelah Latar Belakang Masalah.',
      'Di dalam Bab II setelah Kajian Penelitian Terdahulu dan Landasan Teori.',
      'Di dalam Bagian Akhir tepat setelah Daftar Pustaka.',
      'Di dalam Halaman Sampul sebelum Daftar Isi.',
    ],
    correctIndex: 1,
    explanation:
      'Kerangka Pemikiran merangkai hubungan antarvariabel/metode yang disarikan dari Landasan Teori di Bab II, lalu melahirkan Hipotesis sementara sebelum diuji di Bab III.',
    keyTerm: 'Kerangka Pemikiran & Hipotesis',
  },
  {
    id: 'm1-q8',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Kesalahan apakah yang terjadi apabila seorang mahasiswa menulis "Daftar Pustaka" berisi 15 sumber, tetapi hanya 7 sumber yang benar-benar dikutip dalam Bab I–III?',
    options: [
      'Ketidaksesuaian sitasi: setiap entri di Daftar Pustaka wajib terhubung langsung dengan kutipan di dalam naskah.',
      'Kelebihan referensi yang justru menambah nilai kebaruan penelitian.',
      'Kesalahan pola penalaran makalah induktif.',
      'Pelanggaran batas ruang lingkup proyek (Scope of Work).',
    ],
    correctIndex: 0,
    explanation:
      'Pada Bagian Akhir Proposal Penelitian, Daftar Pustaka hanya boleh mencantumkan referensi ilmiah yang benar-benar disitasi di dalam teks naskah secara konsisten (misal IEEE atau APA).',
    keyTerm: 'Konsistensi Daftar Pustaka',
  },
  {
    id: 'm1-q9',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Dalam Latar Belakang Masalah Proposal Penelitian, alur penulisan yang paling tepat secara logika ilmiah adalah...',
    options: [
      'Menyajikan kesenjangan antara kondisi ideal/literatur dan fakta masalah empiris hingga mengerucut pada urgensi riset.',
      'Menceritakan sejarah berdirinya internet sejak tahun 1969 hingga komputer modern.',
      'Langsung menuliskan potongan kode program backend secara lengkap.',
      'Menuliskan ucapan terima kasih kepada dosen penguji seminar.',
    ],
    correctIndex: 0,
    explanation:
      'Latar Belakang Masalah menggunakan pola piramida terbalik dari konteks masalah nyata dan kesenjangan penelitian terdahulu hingga memunculkan alasan mengapa riset ini mendesak dilakukan.',
    keyTerm: 'Latar Belakang Masalah (Gap)',
  },

  // ==================== MATERI 2 (9 Soal) ====================
  {
    id: 'm2-q1',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Sebuah tim mahasiswa IT mengajukan penawaran pembuatan aplikasi kasir & inventori kepada klien UMKM. Komponen manakah yang wajib menjadi penentu batas pengerjaan agar tidak terjadi penambahan fitur sepihak?',
    options: [
      'Ruang Lingkup Proyek (Scope of Work) dan daftar Deliverable.',
      'Hipotesis Statistik dan Tinjauan Pustaka.',
      'Susunan Panitia Divisi Konsumsi dan Dokumentasi.',
      'Simpulan dan Saran Induktif.',
    ],
    correctIndex: 0,
    explanation:
      'Pada Proposal Proyek (Materi 2), Scope of Work dan Deliverable menetapkan secara tegas fitur yang termasuk (in-scope) dan di luar kesepakatan (out-of-scope).',
    keyTerm: 'Scope of Work (Proposal Proyek)',
  },
  {
    id: 'm2-q2',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Perbedaan paling mencolok antara Proposal Bisnis (Startup/PKM-K) dengan Proposal Penelitian Skripsi adalah...',
    options: [
      'Proposal Bisnis tidak perlu memiliki latar belakang masalah sama sekali.',
      'Proposal Bisnis berorientasi pada nilai tambah ekonomi, analisis pasar/kompetitor, dan proyeksi keuangan (BEP/ROI), bukan pembuktian teori ilmiah.',
      'Proposal Bisnis wajib menggunakan pola Bab I–III dengan hipotesis nol.',
      'Proposal Bisnis hanya ditulis setelah produk laku selama lima tahun.',
    ],
    correctIndex: 1,
    explanation:
      'Proposal Bisnis (Materi 2) berfokus meyakinkan investor atau pemberi hibah terhadap kelayakan pasar, value proposition produk, strategi pemasaran, operasional tim, dan proyeksi keuangan.',
    keyTerm: 'Proposal Bisnis (Value Proposition & ROI)',
  },
  {
    id: 'm2-q3',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Himpunan Mahasiswa Informatika akan mengadakan "Workshop Docker & Hackathon 24 Jam". Komponen khas apa yang membedakan Proposal Kegiatan mereka dari Proposal Proyek Aplikasi?',
    options: [
      'Adanya Ringkasan Eksekutif untuk investor ventura.',
      'Adanya State of the Art dari 10 jurnal IEEE.',
      'Adanya Susunan Acara (Rundown), Sasaran Peserta, dan Susunan Kepanitiaan lengkap dengan Lembar Pengesahan.',
      'Adanya analisis Break-Even Point (BEP) saham pendiri.',
    ],
    correctIndex: 2,
    explanation:
      'Proposal Kegiatan (Materi 2) disusun untuk izin acara dan dukungan dana/sponsor sehingga wajib memuat bentuk acara, sasaran peserta, waktu/tempat, rundown, susunan panitia, dan RAB.',
    keyTerm: 'Proposal Kegiatan (Rundown & Kepanitiaan)',
  },
  {
    id: 'm2-q4',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Dalam Proposal Proyek Pengembangan Sistem, istilah apakah yang paling tepat digunakan untuk menjelaskan pendekatan pengerjaan aplikasi seperti Agile Scrum atau Waterfall?',
    options: [
      'Metode Pengumpulan Sampel Acak.',
      'Metodologi Pengembangan Sistem (SDLC).',
      'Kajian Pustaka Deduktif.',
      'Teras Berita Piramida Terbalik.',
    ],
    correctIndex: 1,
    explanation:
      'Untuk proyek rekayasa perangkat lunak (Materi 2), istilah akademik/profesional yang akurat adalah Metodologi Pengembangan Sistem (SDLC), misalnya Agile Scrum atau Waterfall.',
    keyTerm: 'Metodologi Pengembangan Sistem (SDLC)',
  },
  {
    id: 'm2-q5',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Mengapa investor selalu membaca bagian "Ringkasan Eksekutif" (Executive Summary) di halaman paling depan Proposal Bisnis sebelum membaca rincian teknis?',
    options: [
      'Karena Ringkasan Eksekutif merangkum masalah pasar, solusi produk, keunggulan kompetitif, dan kebutuhan pendanaan secara padat dalam satu halaman.',
      'Karena Ringkasan Eksekutif berisi daftar pustaka seluruh jurnal yang dikutip.',
      'Karena Ringkasan Eksekutif menggantikan susunan panitia pelaksana acara.',
      'Karena Ringkasan Eksekutif merupakan bagian akhir sebelum lampiran.',
    ],
    correctIndex: 0,
    explanation:
      'Ringkasan Eksekutif pada Proposal Bisnis memberi gambaran utuh nilai bisnis, target pasar, dan kebutuhan modal sehingga pengambil keputusan cepat memahami kelayakan usaha.',
    keyTerm: 'Ringkasan Eksekutif',
  },
  {
    id: 'm2-q6',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Dalam penyusunan Rencana Anggaran Biaya (RAB) pada Proposal Kegiatan atau Proyek, informasi minimal apa saja yang harus dicantumkan agar akuntabel?',
    options: [
      'Hanya satu angka total perkiraan kasar tanpa perincian item.',
      'Nama kebutuhan, volume/jumlah satuan, harga satuan, subtotal per pos, dan total keseluruhan anggaran.',
      'Daftar nama dosen penguji dan judul skripsi mahasiswa.',
      'Analisis sensitivitas algoritma machine learning.',
    ],
    correctIndex: 1,
    explanation:
      'RAB pada Materi 2 harus transparan dan dapat diaudit dengan menyertakan komponen item, kuantitas, harga satuan, serta total biaya yang konsisten.',
    keyTerm: 'Rencana Anggaran Biaya (RAB)',
  },
  {
    id: 'm2-q7',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Mengapa klaim "produk startup kami tidak memiliki kompetitor sama sekali" dianggap sebagai kelemahan dalam Proposal Bisnis?',
    options: [
      'Karena menunjukkan kurangnya riset pasar — pelanggan selalu memiliki alternatif pengganti, termasuk cara manual.',
      'Karena setiap proposal bisnis wajib mencantumkan Tinjauan Pustaka minimal 10 jurnal.',
      'Karena kompetitor hanya relevan pada proposal kegiatan seminar kampus.',
      'Karena investor lebih menyukai produk tanpa rencana pemasaran.',
    ],
    correctIndex: 0,
    explanation:
      'Analisis Pasar & Kompetitor di Proposal Bisnis justru menunjukkan pemahaman objektif terhadap peta persaingan (termasuk solusi konvensional) serta letak Value Proposition produk kita.',
    keyTerm: 'Analisis Pasar & Kompetitor',
  },
  {
    id: 'm2-q8',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Dalam Proposal Proyek IT untuk klien perusahaan, selain daftar fitur dan arsitektur, bagian apakah yang melindungi kedua pihak terkait jadwal serah terima dan tahapan pembayaran?',
    options: [
      'Lini Masa (Timeline / Milestone) dan Skema Termin Pembayaran.',
      'Kata Pengantar dan Simpulan Induktif.',
      'Kerangka Pemikiran dan Hipotesis Nol.',
      'Susunan Panitia Sie Konsumsi.',
    ],
    correctIndex: 0,
    explanation:
      'Proposal Proyek memerlukan Timeline/Milestone yang jelas (termasuk fase UAT dan deployment) serta skema termin pembayaran pada bagian RAB/penawaran.',
    keyTerm: 'Timeline & Termin Proyek',
  },
  {
    id: 'm2-q9',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Apakah tujuan pencantuman "Landasan Kegiatan" dan "Lembar Pengesahan" di dalam Proposal Kegiatan kemahasiswaan?',
    options: [
      'Menunjukkan dasar program kerja organisasi yang sah serta memperoleh legalitas persetujuan dari pembina atau pimpinan fakultas.',
      'Menjelaskan algoritma kriptografi yang digunakan pada sistem informasi akademik.',
      'Menggantikan kebutuhan penulisan Susunan Acara (Rundown).',
      'Membuktikan hipotesis penelitian kuantitatif di laboratorium.',
    ],
    correctIndex: 0,
    explanation:
      'Proposal Kegiatan kampus memerlukan Landasan Kegiatan (misal Proker Himpunan/Tri Dharma) dan Lembar Pengesahan resmi sebagai syarat izin tempat dan pencairan dana.',
    keyTerm: 'Landasan & Pengesahan Kegiatan',
  },

  // ==================== MATERI 3 (9 Soal) ====================
  {
    id: 'm3-q1',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Manakah urutan kerangka inti yang benar untuk sebuah Makalah akademik (Materi 3)?',
    options: [
      'Bab I Pendahuluan -> Bab II Tinjauan Pustaka -> Bab III Metode Penelitian',
      'Ringkasan Eksekutif -> Analisis Pasar -> Rencana Anggaran Biaya',
      'Bab I Pendahuluan -> Bab II Pembahasan -> Bab III Penutup (Simpulan dan Saran)',
      'Halaman Sampul -> Susunan Panitia -> Daftar Pustaka',
    ],
    correctIndex: 2,
    explanation:
      'Struktur umum Makalah terdiri atas Bagian Awal (Sampul, Kata Pengantar, Daftar Isi), Bagian Inti (Bab I Pendahuluan, Bab II Pembahasan, Bab III Penutup berisi Simpulan & Saran), dan Daftar Pustaka.',
    keyTerm: 'Kerangka Umum Makalah (Bab I–III)',
  },
  {
    id: 'm3-q2',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Seorang mahasiswa menyusun Bab II Pembahasan dengan memaparkan prinsip teori enkripsi asimetris RSA dari buku teks terlebih dahulu, lalu menerapkannya untuk menganalisis keamanan sertifikat HTTPS sebuah situs. Jenis makalah tersebut adalah...',
    options: [
      'Makalah Deduktif',
      'Makalah Induktif',
      'Proposal Proyek Keamanan',
      'Makalah Narasi Bebas',
    ],
    correctIndex: 0,
    explanation:
      'Makalah Deduktif disusun berdasarkan kajian teoretis/prinsip umum terlebih dahulu (konsep RSA), lalu ditarik ke analisis kasus spesifik.',
    keyTerm: 'Makalah Deduktif (Umum ke Khusus)',
  },
  {
    id: 'm3-q3',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Jika seorang mahasiswa memulai Bab II Pembahasan dengan menyajikan data empiris hasil observasi log error 10 server kampus terlebih dahulu, kemudian merumuskan pola kegagalan umum di bagian akhir pembahasan, maka makalah tersebut berjenis...',
    options: [
      'Makalah Deduktif',
      'Makalah Induktif',
      'Proposal Penelitian Eksperimen',
      'Makalah Komersial',
    ],
    correctIndex: 1,
    explanation:
      'Makalah Induktif berangkat dari data empiris atau fakta-fakta khusus di lapangan terlebih dahulu, lalu dianalisis untuk menghasilkan generalisasi atau prinsip umum.',
    keyTerm: 'Makalah Induktif (Khusus ke Umum)',
  },
  {
    id: 'm3-q4',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Kapan seorang penulis memilih jenis Makalah Campuran (Deduktif–Induktif)?',
    options: [
      'Ketika ingin menggabungkan proposal kegiatan dan proposal bisnis dalam satu berkas.',
      'Ketika ingin memadukan landasan kajian teoretis dengan data/fakta empiris lapangan secara berimbang untuk menganalisis suatu persoalan.',
      'Ketika makalah tidak memiliki Daftar Pustaka dan Kata Pengantar.',
      'Ketika penulis hanya menyalin definisi kamus tanpa studi kasus.',
    ],
    correctIndex: 1,
    explanation:
      'Makalah Campuran menggabungkan pendekatan deduktif (kajian teoretis) dan induktif (data empiris/observasi lapangan) sehingga teori dan fakta saling memvalidasi dalam pembahasan.',
    keyTerm: 'Makalah Campuran (Deduktif–Induktif)',
  },
  {
    id: 'm3-q5',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Apa fungsi utama subbab "Simpulan" pada Bab III Penutup dalam sebuah Makalah?',
    options: [
      'Menjawab secara ringkas dan tegas setiap butir Rumusan Masalah yang diajukan pada Bab I berdasarkan hasil pembahasan.',
      'Menambahkan teori baru dari buku teks yang belum dibahas di Bab II.',
      'Memaparkan rincian biaya cetak dan penjilidan makalah.',
      'Menuliskan kata pengantar dan ucapan terima kasih kepada orang tua.',
    ],
    correctIndex: 0,
    explanation:
      'Simpulan pada Bab III Makalah bukanlah ringkasan per paragraf atau pengenalan teori baru, melainkan sintesis jawaban langsung terhadap Rumusan Masalah di Bab I.',
    keyTerm: 'Simpulan (Bab III Penutup)',
  },
  {
    id: 'm3-q6',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Bagian awal sebuah Makalah kuliah yang lazim dijumpai namun tidak ada di dalam Proposal Penelitian singkat maupun Proposal Proyek komersial adalah...',
    options: [
      'Kata Pengantar',
      'Ringkasan Eksekutif',
      'Scope of Work',
      'Susunan Panitia',
    ],
    correctIndex: 0,
    explanation:
      'Bagian Awal Makalah standar terdiri atas Halaman Sampul (Judul), Kata Pengantar, dan Daftar Isi.',
    keyTerm: 'Bagian Awal Makalah',
  },
  {
    id: 'm3-q7',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Kesalahan apakah yang terjadi apabila penulis Makalah Campuran memaparkan teori di Subbab 2.1 dan data survei di Subbab 2.2, tetapi tidak pernah mengaitkan atau membandingkan keduanya?',
    options: [
      'Gagal melakukan sintesis analisis terpadu antara kerangka teoretis (deduktif) dan fakta empiris (induktif).',
      'Kelebihan jumlah lampiran pada Bagian Akhir.',
      'Terlalu cepat menarik kesimpulan di Halaman Sampul.',
      'Salah memilih gaya penulisan Daftar Pustaka.',
    ],
    correctIndex: 0,
    explanation:
      'Kekuatan Makalah Campuran terletak pada dialog antara standar teori dan bukti lapangan (analisis kesesuaian/kesenjangan), bukan sekadar menempelkan dua bagian terpisah.',
    keyTerm: 'Sintesis Makalah Campuran',
  },
  {
    id: 'm3-q8',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Mengapa Makalah Induktif dilarang menarik generalisasi berlebihan jika data observasi yang dikumpulkan hanya berasal dari satu kejadian tunggal yang tidak representatif?',
    options: [
      'Karena penalaran induktif bertumpu pada kecukupan bukti fakta empiris yang objektif sebelum merumuskan pola umum.',
      'Karena Makalah Induktif seharusnya dimulai dengan definisi kamus.',
      'Karena generalisasi hanya boleh dituliskan di dalam Daftar Pustaka.',
      'Karena Bab III Makalah tidak boleh berisi Saran.',
    ],
    correctIndex: 0,
    explanation:
      'Dalam pola penalaran Induktif (Khusus ke Umum), validitas kesimpulan umum sangat ditentukan oleh ketepatan dan kecukupan data empiris yang disajikan pada Bab II.',
    keyTerm: 'Validitas Penalaran Induktif',
  },
  {
    id: 'm3-q9',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Jika mahasiswa Informatika menamai Bab II makalahnya menjadi "Tinjauan Pustaka" dan Bab III menjadi "Metode Penelitian", kekeliruan konsep apakah yang sedang terjadi?',
    options: [
      'Tertukar antara kerangka Makalah (Materi 3: Pembahasan & Penutup) dengan kerangka Proposal Penelitian (Materi 1).',
      'Tertukar antara Makalah Deduktif dan Proposal Kegiatan.',
      'Kesalahan format penulisan Kata Pengantar.',
      'Tidak ada kekeliruan karena makalah dan proposal memiliki struktur yang identik.',
    ],
    correctIndex: 0,
    explanation:
      'Bab II Tinjauan Pustaka dan Bab III Metode Penelitian adalah ciri khas Proposal Penelitian (Materi 1). Pada Makalah (Materi 3), Bab II adalah Pembahasan dan Bab III adalah Penutup (Simpulan & Saran).',
    keyTerm: 'Perbedaan Makalah vs Proposal',
  },
];

export const ORAL_DEFENSE_QUESTIONS: OralQuestion[] = [
  {
    id: 'oral-1',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Mengapa Proposal Penelitian hanya berhenti di Bab III Metode Penelitian dan tidak boleh mencantumkan Bab Simpulan?',
    contextHint: 'Pertanyaan konfirmasi paling sering muncul untuk menguji pemahaman perbedaan logika rencana vs laporan hasil.',
    talkingPoints: [
      'Proposal bersifat prospektif (rencana masa depan yang belum dijalankan di laboratorium atau lapangan).',
      'Data belum dikumpulkan dan eksperimen belum diuji, sehingga belum ada temuan yang sah untuk disimpulkan.',
      'Bab Penutup (Simpulan & Saran) baru ditulis pada laporan hasil penelitian (Skripsi/Artikel) atau pada Makalah.',
    ],
    mandatoryTerms: ['Rencana Masa Depan', 'Metode Penelitian', 'Tinjauan Pustaka', 'State of the Art'],
  },
  {
    id: 'oral-2',
    materiId: 'materi-1',
    materiLabel: 'Materi 1 · Proposal Penelitian',
    question:
      'Apa bedanya menuliskan Tinjauan Pustaka pada Proposal Penelitian dengan sekadar menumpuk definisi istilah dari internet?',
    contextHint: 'Menguji ketepatan konsep Bab II Proposal Penelitian (Kriteria Wajib 2).',
    talkingPoints: [
      'Tinjauan Pustaka membandingkan penelitian terdahulu (State of the Art) untuk membuktikan adanya celah riset (research gap).',
      'Landasan teori memilih rumus, algoritma, atau arsitektur yang benar-benar dipakai pada Bab III, bukan definisi umum yang tidak relevan.',
    ],
    mandatoryTerms: ['State of the Art', 'Research Gap', 'Landasan Teori', 'Kerangka Pemikiran'],
  },
  {
    id: 'oral-3',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Jika mahasiswa Informatika ingin menawarkan pembuatan aplikasi absensi ke perusahaan, mengapa tidak menggunakan struktur Bab I–III Proposal Penelitian?',
    contextHint: 'Memastikan mahasiswa tidak tertukar antara proposal ilmiah dengan proposal proyek komersial.',
    talkingPoints: [
      'Klien/investor tidak menilai kebaruan hipotesis ilmiah, melainkan kejelasan solusi, batas fitur (Scope of Work), timeline rilis, dan Rencana Anggaran Biaya (RAB).',
      'Istilah yang digunakan adalah Metodologi Pengembangan Sistem (seperti Agile Scrum/SDLC), bukan Metode Penelitian eksperimental.',
    ],
    mandatoryTerms: ['Scope of Work', 'Metodologi Pengembangan (SDLC)', 'Lini Masa (Timeline)', 'Rencana Anggaran Biaya (RAB)'],
  },
  {
    id: 'oral-4',
    materiId: 'materi-2',
    materiLabel: 'Materi 2 · Proposal Bisnis, Proyek & Kegiatan',
    question:
      'Jelaskan perbedaan fokus antara Proposal Bisnis dan Proposal Kegiatan dalam lingkungan kampus IT!',
    contextHint: 'Menguji cakupan proporsional seluruh sub-materi di Materi 2.',
    talkingPoints: [
      'Proposal Bisnis menekankan kelayakan ekonomi, Value Proposition produk, analisis kompetitor, dan proyeksi profitabilitas (ROI/BEP) bagi investor/hibah usaha.',
      'Proposal Kegiatan berfokus pada penyelenggaraan acara (seperti Hackathon atau Seminar): sasaran peserta, susunan acara (rundown), susunan kepanitiaan, dan pertanggungjawaban RAB acara.',
    ],
    mandatoryTerms: ['Ringkasan Eksekutif', 'Value Proposition', 'Susunan Acara (Rundown)', 'Susunan Panitia'],
  },
  {
    id: 'oral-5',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Bagaimana cara membedakan Makalah Deduktif, Induktif, dan Campuran saat membaca bagian Bab II Pembahasan?',
    contextHint: 'Pertanyaan inti untuk memverifikasi penguasaan Materi 3 secara tepat istilah.',
    talkingPoints: [
      'Makalah Deduktif membuka Bab II dengan kajian teoretis/prinsip umum terlebih dahulu, lalu menurunkannya untuk menganalisis kasus khusus.',
      'Makalah Induktif membuka Bab II dengan penyajian data empiris atau temuan lapangan terlebih dahulu, lalu menarik generalisasi umum.',
      'Makalah Campuran memadukan kedua pilar tersebut: menyajikan landasan teori sekaligus data empiris lapangan lalu menganalisis kesesuaiannya.',
    ],
    mandatoryTerms: ['Makalah Deduktif', 'Makalah Induktif', 'Makalah Campuran', 'Simpulan dan Saran'],
  },
  {
    id: 'oral-6',
    materiId: 'materi-3',
    materiLabel: 'Materi 3 · Struktur Makalah',
    question:
      'Kesalahan struktur apa yang paling sering terdeteksi di fitur Structure Checker ketika mahasiswa membuat Makalah atau Proposal?',
    contextHint: 'Menghubungkan fitur aplikasi mini (Menu No. 8) dengan substansi Materi 1–3.',
    talkingPoints: [
      'Tertukar ruang lingkup istilah: memasukkan Simpulan & Saran ke dalam Proposal Penelitian, atau memasukkan Susunan Panitia/RAB ke dalam Makalah.',
      'Urutan penalaran terbalik pada Makalah Deduktif vs Induktif di Bab II Pembahasan.',
      'Bab III tertukar antara Metode Penelitian (milik Proposal Penelitian) dengan Bab III Penutup (milik Makalah).',
    ],
    mandatoryTerms: ['Bab III Metode Penelitian', 'Bab III Penutup', 'Kelengkapan Struktur', 'Ketepatan Istilah'],
  },
];
