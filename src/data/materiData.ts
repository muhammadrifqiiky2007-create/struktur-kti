import { MateriModuleData } from '../types/academic';

export const MATERI_MODULES: MateriModuleData[] = [
  {
    id: 'materi-1',
    numberLabel: 'Materi 1',
    title: 'Struktur Proposal Penelitian',
    subtitle: 'Rencana ilmiah sistematis (Skripsi, Tugas Akhir, atau PKM-RE) sebelum pengambilan data dan pengujian.',
    coreFocus: 'Berorientasi pada pembuktian ilmiah atau eksplorasi rumusan masalah di masa depan menggunakan metode penelitian yang terukur.',
    academicTerms: [
      'Latar Belakang Masalah',
      'Rumusan Masalah',
      'Tinjauan Pustaka',
      'State of the Art',
      'Kerangka Pemikiran',
      'Metode Penelitian',
      'Daftar Pustaka',
    ],
    variants: [
      {
        id: 'penelitian-standar',
        label: 'Proposal Penelitian Ilmiah (Bab I–III)',
        summary:
          'Proposal penelitian Informatika berhenti pada rencana metode penelitian (Bab III). Karena penelitian belum dilaksanakan, tidak ada Bab Hasil/Pembahasan maupun Simpulan.',
        orientation: 'Rencana Ilmiah & Pengujian Hipotesis / Model Komputasi',
        keyDistinction:
          'Wajib memuat Tinjauan Pustaka (kajian terdahulu & teori) serta Metode Penelitian yang dapat direplikasi, dan tidak memiliki Bab Simpulan & Saran.',
        nodes: [
          {
            id: 'p1-awal',
            code: '00',
            title: 'Bagian Awal (Sampul, Halaman Pengesahan, Daftar Isi)',
            phase: 'Bagian Awal',
            description:
              'Memuat identitas resmi usulan penelitian: judul yang ringkas dan spesifik, nama peneliti, instansi/program studi, lembar persetujuan dosen pembimbing, serta daftar isi dan daftar gambar/tabel.',
            informaticsExample:
              'Judul: "Analisis Perbandingan Algoritma Random Forest dan XGBoost untuk Deteksi Intrusi Jaringan IoT pada Dataset CICIoT2023".',
            commonMistake:
              'Membuat judul terlalu luas seperti "Pembuatan Aplikasi Pintar" tanpa menyebut objek, metode komputasi, atau metrik evaluasi.',
            subItems: ['Halaman Judul / Sampul', 'Halaman Persetujuan / Pengesahan', 'Daftar Isi, Daftar Tabel, Daftar Gambar'],
          },
          {
            id: 'p1-bab1',
            code: 'Bab I',
            title: 'Pendahuluan',
            phase: 'Bagian Inti',
            description:
              'Menjawab pertanyaan "apa masalahnya dan mengapa perlu diteliti?". Menguraikan kesenjangan antara kondisi ideal dan fakta empiris/literatur hingga mengerucut ke pertanyaan penelitian.',
            informaticsExample:
              'Menunjukkan tingginya false-positive rate (18%) pada IDS berbasis signature saat menangani trafik IoT yang terenkripsi, sehingga dirumuskan pertanyaan efektivitas model ensemble.',
            commonMistake:
              'Menulis latar belakang seperti buku teks sejarah komputer yang terlalu jauh, atau menyamakan Tujuan Penelitian dengan Manfaat Penelitian.',
            subItems: [
              'Latar Belakang Masalah',
              'Rumusan Masalah',
              'Batasan Masalah / Ruang Lingkup',
              'Tujuan Penelitian',
              'Manfaat Penelitian',
            ],
          },
          {
            id: 'p1-bab2',
            code: 'Bab II',
            title: 'Tinjauan Pustaka dan Landasan Teori',
            phase: 'Bagian Inti',
            description:
              'Memetakan penelitian terdahulu (state of the art) untuk membuktikan celah riset (research gap) sekaligus memaparkan konsep, teori, algoritma, dan kerangka pemikiran yang menjadi pijakan studi.',
            informaticsExample:
              'Tabel perbandingan 5–10 jurnal IEEE/ACM terkait deteksi anomali IoT (tahun, dataset, algoritma, akurasi), penjelasan matematis Gini Impurity & Gradient Boosting, serta diagram kerangka pemikiran.',
            commonMistake:
              'Hanya menyalin definisi kamus atau dokumentasi API tanpa membandingkan penelitian terdahulu untuk menunjukkan kebaruan (novelty).',
            subItems: [
              'Kajian Penelitian Terdahulu (State of the Art)',
              'Landasan Teori / Konsep Algoritma',
              'Kerangka Pemikiran',
              'Hipotesis Penelitian (jika kuantitatif/eksperimental)',
            ],
          },
          {
            id: 'p1-bab3',
            code: 'Bab III',
            title: 'Metode Penelitian',
            phase: 'Bagian Inti',
            description:
              'Merinci langkah teknis dan prosedural yang akan dijalankan untuk menjawab rumusan masalah secara objektif: jenis penelitian, sumber dataset, tahapan eksperimen/rekayasa, hingga metrik evaluasi.',
            informaticsExample:
              'Tahapan: Akuisisi Dataset -> Preprocessing (Normalisasi Min-Max & SMOTE) -> Split Data 80:20 -> Pelatihan Model -> Evaluasi Confusion Matrix (Accuracy, Precision, Recall, F1-Score) + Jadwal Penelitian.',
            commonMistake:
              'Mencantumkan hasil akurasi fiktif atau menulis "Hasil Pembahasan" di dalam proposal, padahal eksperimen baru akan dijalankan setelah proposal disetujui.',
            subItems: [
              'Desain / Pendekatan Penelitian',
              'Objek, Populasi, Sampel / Dataset',
              'Teknik Pengumpulan Data & Instrumen',
              'Alur Eksperimen / Pengembangan & Teknik Analisis Data',
              'Jadwal Pelaksanaan Penelitian',
            ],
          },
          {
            id: 'p1-akhir',
            code: 'Akhir',
            title: 'Daftar Pustaka dan Lampiran',
            phase: 'Bagian Akhir',
            description:
              'Daftar seluruh rujukan ilmiah yang benar-benar disitasi pada Bab I–III dengan gaya sitasi konsisten (IEEE atau APA), diikuti lampiran pendukung seperti kuesioner atau sampel data.',
            informaticsExample:
              'Minimal 10–15 referensi primer (jurnal terindeks Scopus/SINTA dan prosiding konferensi) dengan format sitasi IEEE [1], [2].',
            commonMistake:
              'Memasukkan sumber blog anonim tanpa kredibilitas ilmiah atau mencantumkan referensi di Daftar Pustaka yang tidak pernah dikutip di naskah.',
            subItems: ['Daftar Pustaka (IEEE / APA)', 'Lampiran Instrumen / Surat Izin'],
          },
        ],
      },
    ],
  },
  {
    id: 'materi-2',
    numberLabel: 'Materi 2',
    title: 'Struktur Proposal Bisnis, Proyek, dan Kegiatan',
    subtitle: 'Dokumen usulan implementasi praktis dengan orientasi nilai ekonomi, penyelesaian proyek teknis, atau penyelenggaraan acara.',
    coreFocus: 'Berbeda dari proposal penelitian, kelompok proposal ini tidak menggunakan format kaku Bab I–III penelitian, melainkan fokus pada kelayakan, jadwal, tim, dan Rencana Anggaran Biaya (RAB).',
    academicTerms: [
      'Ringkasan Eksekutif',
      'Value Proposition',
      'Scope of Work',
      'Metodologi Pengembangan (SDLC)',
      'Rencana Anggaran Biaya (RAB)',
      'Susunan Panitia',
      'Lini Masa (Timeline)',
    ],
    variants: [
      {
        id: 'proposal-bisnis',
        label: 'Proposal Bisnis (Startup / Technopreneurship)',
        summary:
          'Ditujukan kepada investor, mitra usaha, atau hibah kewirausahaan (seperti PKM-K / P2MW) untuk membuktikan kelayakan model bisnis dan potensi profitabilitas produk teknologi.',
        orientation: 'Kelayakan Pasar, Model Pendapatan & Return on Investment (ROI)',
        keyDistinction:
          'Menonjolkan Ringkasan Eksekutif, analisis pasar/kompetitor, dan proyeksi keuangan (BEP/ROI), bukan kajian pustaka akademis.',
        nodes: [
          {
            id: 'pb-1',
            code: '01',
            title: 'Ringkasan Eksekutif (Executive Summary)',
            phase: 'Bagian Awal',
            description:
              'Gambaran padat 1 halaman yang merangkum masalah pasar, solusi produk, target segmen, keunggulan kompetitif, dan kebutuhan pendanaan agar investor memahami inti bisnis dalam sekali baca.',
            informaticsExample:
              'Platform SaaS kasir & manajemen inventori berbasis AI prediksi stok untuk UMKM kuliner dengan target 500 mitra pada tahun pertama.',
            commonMistake:
              'Menulis ringkasan eksekutif terlalu panjang dan teknis tanpa menyebut nilai bisnis atau proyeksi kebutuhan modal.',
          },
          {
            id: 'pb-2',
            code: '02',
            title: 'Latar Belakang & Masalah Pasar',
            phase: 'Bagian Inti',
            description:
              'Menjelaskan pain point pelanggan yang nyata serta peluang pasar yang belum terlayani secara optimal.',
            informaticsExample:
              '64% UMKM kuliner masih mencatat stok bahan baku secara manual sehingga sering mengalami food waste hingga 15% per bulan.',
            commonMistake:
              'Berfokus pada kecanggihan teknologi semata tanpa membuktikan bahwa pelanggan benar-benar mau membayar untuk solusi tersebut.',
          },
          {
            id: 'pb-3',
            code: '03',
            title: 'Deskripsi Produk & Analisis Pasar',
            phase: 'Bagian Inti',
            description:
              'Memaparkan fitur inti produk/jasa, Value Proposition, segmentasi pasar (TAM/SAM/SOM), serta matriks perbandingan dengan kompetitor.',
            informaticsExample:
              'Model langganan Rp99.000/bulan dengan fitur sinkronisasi POS real-time; dibandingkan terhadap 3 aplikasi kasir konvensional.',
            commonMistake:
              'Mengklaim "produk ini tidak memiliki kompetitor sama sekali" — dalam bisnis, selalu ada alternatif pengganti.',
          },
          {
            id: 'pb-4',
            code: '04',
            title: 'Strategi Pemasaran & Rencana Operasional',
            phase: 'Bagian Inti',
            description:
              'Strategi akuisisi pengguna (digital marketing, kemitraan komunitas), alur operasional harian, infrastruktur cloud, serta struktur tim pendiri (CEO, CTO, CMO).',
            informaticsExample:
              'Akuisisi awal melalui kemitraan asosiasi UMKM lokal dan onboarding gratis 14 hari; arsitektur server cloud terkelola oleh CTO.',
            commonMistake:
              'Tidak mencantumkan pembagian peran tim dan biaya akuisisi pelanggan (CAC).',
          },
          {
            id: 'pb-5',
            code: '05',
            title: 'Proyeksi Keuangan & Rencana Anggaran Biaya (RAB)',
            phase: 'Bagian Akhir',
            description:
              'Rincian penggunaan modal awal (CAPEX & OPEX), proyeksi arus kas, perhitungan Break-Even Point (BEP), serta mekanisme bagi hasil atau penutup.',
            informaticsExample:
              'Kebutuhan modal Rp25.000.000 (cloud server, pengembangan MVP, legalitas, pemasaran awal) dengan proyeksi titik impas pada bulan ke-11.',
            commonMistake:
              'Anggaran hanya menebak angka bulat tanpa rincian satuan biaya yang masuk akal.',
          },
        ],
      },
      {
        id: 'proposal-proyek',
        label: 'Proposal Proyek (Pengembangan Sistem / Klien)',
        summary:
          'Dokumen penawaran atau kontrak awal proyek IT (seperti pengembangan aplikasi, migrasi sistem, atau integrasi jaringan) kepada klien eksternal maupun manajemen internal.',
        orientation: 'Ketepatan Ruang Lingkup (Scope), Deliverable Teknis, Jadwal & Biaya',
        keyDistinction:
          'Berisi Scope of Work, metodologi pengembangan perangkat lunak (Agile/Waterfall), arsitektur sistem, dan SLA/manajemen risiko.',
        nodes: [
          {
            id: 'pp-1',
            code: '01',
            title: 'Latar Belakang & Tujuan Proyek',
            phase: 'Bagian Awal',
            description:
              'Menjelaskan kebutuhan operasional klien atau organisasi yang mendorong dibangunnya sistem baru beserta target terukur yang ingin dicapai.',
            informaticsExample:
              'Menggantikan sistem absensi spreadsheet yang terpisah-pisah di 4 cabang perusahaan menjadi portal HR terpusat berbasis web.',
            commonMistake:
              'Menggunakan gaya bahasa rumusan masalah riset akademis ("Apakah berpengaruh signifikan...") alih-alih target solusi proyek.',
          },
          {
            id: 'pp-2',
            code: '02',
            title: 'Ruang Lingkup Proyek (Scope of Work) & Deliverable',
            phase: 'Bagian Inti',
            description:
              'Menetapkan batas tegas modul apa saja yang dikerjakan (in-scope) dan yang tidak termasuk (out-of-scope), serta daftar luaran konkret yang diserahkan.',
            informaticsExample:
              'In-scope: Modul Autentikasi SSO, Manajemen Cuti, Payroll Export CSV, Dokumentasi API. Out-of-scope: Pengadaan perangkat keras fingerprint.',
            commonMistake:
              'Tidak menuliskan batas scope secara eksplisit sehingga rentan mengalami scope creep saat pengerjaan berlangsung.',
          },
          {
            id: 'pp-3',
            code: '03',
            title: 'Metodologi Pengembangan & Arsitektur Teknis',
            phase: 'Bagian Inti',
            description:
              'Menjelaskan pendekatan rekayasa perangkat lunak (Scrum/Agile sprint atau Waterfall), stack teknologi, desain basis data, dan standar keamanan.',
            informaticsExample:
              'Menggunakan Scrum 4 Sprint (2 minggu/sprint) dengan stack React, Node.js, PostgreSQL, serta enkripsi TLS dan audit log.',
            commonMistake:
              'Menyebut "Metode Penelitian Kuantitatif" di proposal proyek aplikasi komersial — istilah yang tepat adalah Metodologi Pengembangan Sistem.',
          },
          {
            id: 'pp-4',
            code: '04',
            title: 'Lini Masa (Timeline), Struktur Tim & Manajemen Risiko',
            phase: 'Bagian Inti',
            description:
              'Jadwal milestone pengerjaan (Gantt chart/tabel mingguan), peran tim (Project Manager, UI/UX, Backend, QA), dan mitigasi risiko keterlambatan.',
            informaticsExample:
              'Durasi 10 minggu: Minggu 1-2 Analisis & Desain, Minggu 3-7 Pengembangan, Minggu 8-9 UAT & QA, Minggu 10 Deployment & Pelatihan.',
            commonMistake:
              'Mengabaikan alokasi waktu untuk User Acceptance Testing (UAT) dan perbaikan bug.',
          },
          {
            id: 'pp-5',
            code: '05',
            title: 'Rencana Anggaran Biaya (RAB) & Ketentuan Penutup',
            phase: 'Bagian Akhir',
            description:
              'Estimasi biaya berdasarkan man-days atau paket fitur, termin pembayaran (DP, milestone, pelunasan), masa garansi/pemeliharaan, dan lembar persetujuan.',
            informaticsExample:
              'Total nilai proyek Rp38.500.000 dengan skema termin 30% di awal, 40% saat UAT, dan 30% saat serah terima produksi.',
            commonMistake:
              'Tidak menyertakan durasi masa garansi bug pasca-rilis.',
          },
        ],
      },
      {
        id: 'proposal-kegiatan',
        label: 'Proposal Kegiatan (Seminar / Hackathon / Workshop)',
        summary:
          'Dokumen pengajuan izin dan dukungan dana/sponsorship untuk menyelenggarakan acara kemahasiswaan, kompetisi pemrograman, atau pelatihan teknis di kampus.',
        orientation: 'Kejelasan Konsep Acara, Kepanitiaan, Rundown & Akuntabilitas Dana',
        keyDistinction:
          'Wajib memiliki Susunan Acara (Rundown), Susunan Panitia, Sasaran Peserta, serta Rincian Anggaran Biaya (RAB) dan Lembar Pengesahan.',
        nodes: [
          {
            id: 'pk-1',
            code: '01',
            title: 'Nama Kegiatan, Latar Belakang & Landasan',
            phase: 'Bagian Awal',
            description:
              'Memuat nama dan tema acara yang menarik, alasan urgensi penyelenggaraan kegiatan, serta dasar hukum atau program kerja organisasi.',
            informaticsExample:
              'Tema: "Informatics Hackathon 2026: Membangun Solusi Kota Cerdas Berkelanjutan" berdasarkan Program Kerja Himpunan Mahasiswa Informatika.',
            commonMistake:
              'Latar belakang terlalu bertele-tele dan tidak langsung menghubungkan kebutuhan mahasiswa dengan tema acara.',
          },
          {
            id: 'pk-2',
            code: '02',
            title: 'Tujuan, Bentuk Kegiatan & Sasaran Peserta',
            phase: 'Bagian Inti',
            description:
              'Menjelaskan luaran acara yang diharapkan, format pelaksanaan (luring/daring, seminar/lomba), serta profil dan target jumlah peserta.',
            informaticsExample:
              'Bentuk: Workshop Cloud & Kompetisi 24 Jam; Sasaran: 120 mahasiswa aktif Informatika dan Sistem Informasi se-wilayah.',
            commonMistake:
              'Target peserta tidak realistis atau tidak sebanding dengan kapasitas ruangan dan konsumsi di RAB.',
          },
          {
            id: 'pk-3',
            code: '03',
            title: 'Waktu, Tempat & Susunan Acara (Rundown)',
            phase: 'Bagian Inti',
            description:
              'Rincian tanggal, jam, lokasi ruangan/platform, dan jadwal menit-per-menit dari pembukaan hingga penutupan.',
            informaticsExample:
              'Sabtu, 14 November 2026 pukul 08.00–16.30 WIB di Auditorium Fakultas Teknik; mencakup sesi materi, mentoring, dan demo finalis.',
            commonMistake:
              'Menulis jadwal hanya "Pagi sampai Sore" tanpa durasi yang jelas untuk tiap mata acara.',
          },
          {
            id: 'pk-4',
            code: '04',
            title: 'Susunan Kepanitiaan',
            phase: 'Bagian Inti',
            description:
              'Struktur penanggung jawab (Pelindung, Pembina, Ketua Panitia, Sekretaris, Bendahara, hingga divisi Acara, Perlengkapan, Humas, PDD).',
            informaticsExample:
              'Ketua Pelaksana, Sekretaris, Bendahara, Sie Acara, Sie Teknis & Jaringan, Sie Publikasi & Dokumentasi, Sie Konsumsi.',
            commonMistake:
              'Mencantumkan nama tanpa pembagian tugas divisi yang relevan dengan kebutuhan teknis acara.',
          },
          {
            id: 'pk-5',
            code: '05',
            title: 'Rencana Anggaran Biaya (RAB) & Lembar Pengesahan',
            phase: 'Bagian Akhir',
            description:
              'Tabel pemasukan dan pengeluaran terperinci (volume, harga satuan, subtotal) serta kolom tanda tangan Ketua Panitia, Ketua Ormawa, dan Pembina/Dekanat.',
            informaticsExample:
              'Honorarium pemateri, sewa perangkat audio/jaringan, konsumsi 120 peserta, sertifikat, dan dana cadangan dengan total Rp8.450.000.',
            commonMistake:
              'Jumlah total pada tabel RAB tidak sinkron antara rincian item dengan total akhir, atau lupa mencantumkan lembar pengesahan resmi.',
          },
        ],
      },
    ],
  },
  {
    id: 'materi-3',
    numberLabel: 'Materi 3',
    title: 'Struktur Makalah',
    subtitle: 'Karya tulis ilmiah utuh yang mengkaji permasalahan berdasarkan teori dan/atau fakta empiris dengan pola penalaran tertentu.',
    coreFocus: 'Berbeda dengan proposal yang berisi rencana masa depan, makalah adalah kajian lengkap yang memiliki Bab Pembahasan serta Bab Penutup (Simpulan dan Saran).',
    academicTerms: [
      'Makalah Deduktif',
      'Makalah Induktif',
      'Makalah Campuran',
      'Kata Pengantar',
      'Rumusan Masalah',
      'Pembahasan',
      'Simpulan dan Saran',
    ],
    variants: [
      {
        id: 'makalah-deduktif',
        label: 'Makalah Deduktif',
        summary:
          'Makalah yang disusun atas dasar kajian teoretis yang relevan dengan permasalahan yang dibahas terlebih dahulu (dari prinsip umum menuju analisis kasus khusus).',
        orientation: 'Penalaran Umum -> Khusus (Kajian Teori Terlebih Dahulu -> Aplikasi/Analisis)',
        keyDistinction:
          'Bab II Pembahasan dibuka dengan landasan teori, konsep, atau prinsip ilmiah yang mapan sebelum diterapkan untuk membedah fenomena atau kasus spesifik.',
        nodes: [
          {
            id: 'md-awal',
            code: '00',
            title: 'Bagian Awal (Sampul, Kata Pengantar, Daftar Isi)',
            phase: 'Bagian Awal',
            description:
              'Memuat judul makalah, nama penyusun, mata kuliah/dosen pengampu, kata pengantar sebagai ucapan syukur dan tujuan singkat penyusunan, serta daftar isi.',
            informaticsExample:
              'Judul: "Penerapan Prinsip Normalisasi Basis Data Relasional (1NF–3NF) untuk Mengurangi Redundansi pada Sistem Akademik".',
            commonMistake:
              'Memasukkan Halaman Pengesahan Skripsi atau Ringkasan Eksekutif Bisnis ke dalam makalah kuliah biasa.',
            subItems: ['Halaman Sampul (Cover)', 'Kata Pengantar', 'Daftar Isi'],
          },
          {
            id: 'md-bab1',
            code: 'Bab I',
            title: 'Pendahuluan',
            phase: 'Bagian Inti',
            description:
              'Menjelaskan latar belakang topik yang dikaji, rumusan masalah dalam bentuk pertanyaan kajian, tujuan penulisan makalah, serta manfaat/sistematika singkat.',
            informaticsExample:
              'Rumusan Masalah: "Bagaimana konsep normalisasi 3NF diterapkan untuk menghilangkan anomali update pada tabel KRS mahasiswa?"',
            commonMistake:
              'Menulis hipotesis eksperimen laboratorium padahal jenis makalah hanya berupa kajian studi literatur deduktif.',
            subItems: ['Latar Belakang', 'Rumusan Masalah', 'Tujuan Penulisan'],
          },
          {
            id: 'md-bab2',
            code: 'Bab II',
            title: 'Pembahasan (Pola Deduktif: Teori -> Analisis Kasus)',
            phase: 'Bagian Inti',
            description:
              'Dimulai dari pemaparan teori/prinsip umum yang otoritatif (definisi, hukum/aturan normalisasi, konsep arsitektur), kemudian diturunkan langkah demi langkah untuk menganalisis studi kasus khusus.',
            informaticsExample:
              'Subbab 2.1 Konsep Ketergantungan Fungsional & Bentuk Normal (1NF–3NF) -> Subbab 2.2 Penerapan Dekomposisi pada Skema Tabel KRS yang Bermasalah.',
            commonMistake:
              'Langsung menceritakan kasus di awal tanpa memaparkan kerangka teori umumnya terlebih dahulu (itu ciri pola induktif, bukan deduktif).',
            subItems: ['Kajian Teori Umum / Prinsip Dasar', 'Analisis Penerapan pada Kasus Spesifik'],
          },
          {
            id: 'md-bab3',
            code: 'Bab III',
            title: 'Penutup (Simpulan dan Saran)',
            phase: 'Bagian Inti',
            description:
              'Merangkum jawaban langsung atas setiap butir rumusan masalah pada Bab I secara ringkas dan padat, diikuti saran konstruktif bagi pembaca atau pengembangan topik.',
            informaticsExample:
              'Simpulan menjawab bahwa pemecahan tabel ke bentuk 3NF mengeliminasi anomali penyisipan dan penghapusan data mahasiswa.',
            commonMistake:
              'Memasukkan kutipan teori baru atau tabel data mentah di dalam Simpulan, atau melupakan kesesuaian jumlah poin simpulan dengan rumusan masalah.',
            subItems: ['Simpulan', 'Saran'],
          },
          {
            id: 'md-akhir',
            code: 'Akhir',
            title: 'Daftar Pustaka',
            phase: 'Bagian Akhir',
            description:
              'Daftar rujukan buku teks, jurnal ilmiah, dan dokumentasi resmi yang dikutip selama menyusun kajian teori dan pembahasan.',
            informaticsExample:
              'Elmasri & Navathe (Fundamentals of Database Systems) dan artikel jurnal sistem informasi dengan format sitasi yang seragam.',
            commonMistake:
              'Menulis URL mentah tanpa nama penulis, tahun, dan judul artikel.',
          },
        ],
      },
      {
        id: 'makalah-induktif',
        label: 'Makalah Induktif',
        summary:
          'Makalah yang disusun berdasarkan data empiris atau temuan lapangan/observasi khusus terlebih dahulu, lalu dianalisis untuk menarik kesimpulan/generalisasi umum.',
        orientation: 'Penalaran Khusus -> Umum (Data Empiris / Fakta Lapangan -> Generalisasi)',
        keyDistinction:
          'Bab II Pembahasan didahului penyajian data empiris, hasil pengamatan, atau log pengujian nyata sebelum ditarik pola dan prinsip umumnya.',
        nodes: [
          {
            id: 'mi-awal',
            code: '00',
            title: 'Bagian Awal (Sampul, Kata Pengantar, Daftar Isi)',
            phase: 'Bagian Awal',
            description:
              'Identitas resmi makalah, kata pengantar yang menjelaskan konteks observasi/kajian lapangan, dan daftar isi terstruktur.',
            informaticsExample:
              'Judul: "Pola Kendala Aksesibilitas Web pada Portal Layanan Mahasiswa di Lima Perguruan Tinggi".',
            commonMistake:
              'Tidak menjelaskan sejak awal bahwa makalah berangkat dari pengamatan data empiris/studi lapangan.',
          },
          {
            id: 'mi-bab1',
            code: 'Bab I',
            title: 'Pendahuluan',
            phase: 'Bagian Inti',
            description:
              'Menguraikan fenomena nyata yang diamati di lapangan, rumusan masalah berbasis temuan faktual, serta tujuan penulisan untuk merumuskan pola umum.',
            informaticsExample:
              'Latar belakang: Banyak mahasiswa tunanetra kesulitan membaca formulir akademik kampus; Rumusan masalah: "Temuan masalah aksesibilitas apa yang paling dominan muncul?"',
            commonMistake:
              'Memasukkan seluruh rincian hasil audit ke dalam Bab I Pendahuluan sehingga Bab II kehilangan isi utama.',
          },
          {
            id: 'mi-bab2',
            code: 'Bab II',
            title: 'Pembahasan (Pola Induktif: Data Fakta -> Sintesis Pola)',
            phase: 'Bagian Inti',
            description:
              'Menyajikan data hasil observasi, wawancara, atau pengukuran fakta khusus secara objektif terlebih dahulu, baru kemudian dianalisis pola kesamaannya untuk melahirkan generalisasi atau rekomendasi prinsip umum.',
            informaticsExample:
              'Subbab 2.1 Temuan Audit Lighthouse & Screen Reader pada 5 Portal -> Subbab 2.2 Pola Kerusakan Umum (Hilangnya alt-text dan kontras rendah) -> Subbab 2.3 Prinsip Perbaikan.',
            commonMistake:
              'Memulai pembahasan dengan definisi teori panjang lebar dari buku teks sebelum menyajikan data empirisnya.',
          },
          {
            id: 'mi-bab3',
            code: 'Bab III',
            title: 'Penutup (Simpulan dan Saran)',
            phase: 'Bagian Inti',
            description:
              'Menarik simpulan umum dari rangkaian temuan empiris yang telah dibahas dan memberikan saran praktis berdasarkan bukti nyata.',
            informaticsExample:
              'Simpulan: Mayoritas hambatan aksesibilitas pada portal kampus disebabkan absennya atribut ARIA dan rasio kontras di bawah 4.5:1.',
            commonMistake:
              'Menarik generalisasi berlebihan yang tidak didukung oleh sampel data yang diamati.',
          },
          {
            id: 'mi-akhir',
            code: 'Akhir',
            title: 'Daftar Pustaka & Lampiran Data Observasi',
            phase: 'Bagian Akhir',
            description:
              'Sumber rujukan standar (seperti WCAG 2.1) dan lampiran ringkas tabel observasi atau dokumentasi lapangan.',
            informaticsExample:
              'Referensi W3C WCAG 2.1 dan lampiran skor hasil pengujian tiap portal.',
            commonMistake:
              'Menyajikan data observasi di pembahasan tanpa mencantumkan sumber standar atau lampiran tabel pengamatan secara transparan.',
          },
        ],
      },
      {
        id: 'makalah-campuran',
        label: 'Makalah Campuran (Deduktif–Induktif)',
        summary:
          'Makalah yang menggabungkan kajian teoretis (deduktif) dan data empiris/fakta lapangan (induktif) secara berimbang untuk menjawab persoalan secara menyeluruh.',
        orientation: 'Terpadu: Landasan Teori + Fakta Empiris -> Analisis Komparatif',
        keyDistinction:
          'Mengombinasikan dua kekuatan: kerangka teori sebagai kacamata analisis sekaligus bukti empiris lapangan untuk memvalidasi teori tersebut.',
        nodes: [
          {
            id: 'mc-awal',
            code: '00',
            title: 'Bagian Awal (Sampul, Kata Pengantar, Daftar Isi)',
            phase: 'Bagian Awal',
            description:
              'Struktur pembuka standar makalah akademik yang rapi dan konsisten.',
            informaticsExample:
              'Judul: "Kesesuaian Praktik Keamanan Kata Sandi Mahasiswa Informatika terhadap Standar NIST SP 800-63B".',
            commonMistake:
              'Lupa mencantumkan daftar tabel/gambar padahal makalah campuran memadukan tabel teori dan grafik data survei.',
          },
          {
            id: 'mc-bab1',
            code: 'Bab I',
            title: 'Pendahuluan',
            phase: 'Bagian Inti',
            description:
              'Memperkenalkan kesenjangan antara standar teori yang seharusnya berlaku dengan fenomena nyata di lapangan, lengkap dengan rumusan masalah dan tujuan.',
            informaticsExample:
              'Menyandingkan pedoman standar keamanan NIST dengan fakta masih seringnya penggunaan kata sandi berulang di kalangan pengguna muda.',
            commonMistake:
              'Rumusan masalah hanya menanyakan definisi teori ("Apa itu NIST?") tanpa menanyakan keterkaitannya dengan data lapangan.',
          },
          {
            id: 'mc-bab2',
            code: 'Bab II',
            title: 'Pembahasan (Pola Campuran: Kajian Teori + Data Empiris)',
            phase: 'Bagian Inti',
            description:
              'Memuat dua pilar pembahasan yang saling berdialog: (1) pemaparan konsep/standar teoretis secara deduktif, (2) penyajian data/fakta empiris secara induktif, dan (3) sintesis analisis kesesuaian keduanya.',
            informaticsExample:
              'Subbab 2.1 Standar Panjang & Entropi Kata Sandi (Deduktif) -> Subbab 2.2 Hasil Survei Kebiasaan 60 Mahasiswa (Induktif) -> Subbab 2.3 Analisis Kesenjangan & Solusi.',
            commonMistake:
              'Memisahkan bagian teori dan data tanpa pernah menyambungkan atau membandingkan keduanya dalam analisis.',
          },
          {
            id: 'mc-bab3',
            code: 'Bab III',
            title: 'Penutup (Simpulan dan Saran)',
            phase: 'Bagian Inti',
            description:
              'Menyimpulkan hasil dialog antara teori dan kenyataan lapangan secara tajam, disertai saran implementatif.',
            informaticsExample:
              'Simpulan merangkum aspek standar NIST yang paling banyak dilanggar berdasarkan data empiris serta rekomendasi penggunaan password manager.',
            commonMistake:
              'Simpulan hanya mengulang teori saja tanpa merujuk temuan data yang sudah dikumpulkan.',
          },
          {
            id: 'mc-akhir',
            code: 'Akhir',
            title: 'Daftar Pustaka',
            phase: 'Bagian Akhir',
            description:
              'Kumpulan sumber teoretis (jurnal, standar teknis) dan sumber data empiris yang digunakan dalam pembahasan.',
            informaticsExample:
              'Dokumen NIST SP 800-63B, jurnal keamanan siber, dan sumber statistik survei.',
            commonMistake:
              'Hanya mencantumkan sumber teori buku teks tanpa menuliskan referensi asal data survei atau dokumen observasi empiris.',
          },
        ],
      },
    ],
  },
];
