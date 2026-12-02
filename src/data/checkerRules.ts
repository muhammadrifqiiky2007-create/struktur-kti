import { AuditResult, CheckerFinding, CheckerPreset, DocumentTypeId } from '../types/academic';

export interface DocumentTypeOption {
  id: DocumentTypeId;
  label: string;
  materiRef: string;
  shortRule: string;
}

export const DOCUMENT_TYPE_OPTIONS: DocumentTypeOption[] = [
  {
    id: 'proposal-penelitian',
    label: 'Proposal Penelitian (Materi 1)',
    materiRef: 'Materi 1',
    shortRule: 'Wajib memuat Bab I Pendahuluan, Bab II Tinjauan Pustaka, Bab III Metode Penelitian, dan Daftar Pustaka. Tidak boleh ada Bab Pembahasan atau Simpulan.',
  },
  {
    id: 'proposal-bisnis',
    label: 'Proposal Bisnis / Startup (Materi 2)',
    materiRef: 'Materi 2',
    shortRule: 'Wajib memuat Ringkasan Eksekutif, Deskripsi Produk, Analisis Pasar, Strategi Pemasaran/Operasional, serta Proyeksi Keuangan / RAB.',
  },
  {
    id: 'proposal-proyek',
    label: 'Proposal Proyek Aplikasi (Materi 2)',
    materiRef: 'Materi 2',
    shortRule: 'Wajib memuat Latar Belakang & Tujuan, Ruang Lingkup (Scope), Metodologi Pengembangan Sistem, Timeline/Tim, dan RAB.',
  },
  {
    id: 'proposal-kegiatan',
    label: 'Proposal Kegiatan Kampus (Materi 2)',
    materiRef: 'Materi 2',
    shortRule: 'Wajib memuat Latar Belakang & Tujuan, Bentuk & Sasaran Acara, Waktu/Tempat & Rundown, Susunan Panitia, RAB, dan Pengesahan.',
  },
  {
    id: 'makalah-deduktif',
    label: 'Makalah Deduktif (Materi 3)',
    materiRef: 'Materi 3',
    shortRule: 'Wajib memuat Bagian Awal (Kata Pengantar/Daftar Isi), Bab I Pendahuluan, Bab II Pembahasan (Teori Umum -> Analisis Kasus), Bab III Penutup (Simpulan & Saran), dan Daftar Pustaka.',
  },
  {
    id: 'makalah-induktif',
    label: 'Makalah Induktif (Materi 3)',
    materiRef: 'Materi 3',
    shortRule: 'Wajib memuat Bagian Awal, Bab I Pendahuluan, Bab II Pembahasan (Data Empiris/Fakta -> Generalisasi), Bab III Penutup (Simpulan & Saran), dan Daftar Pustaka.',
  },
  {
    id: 'makalah-campuran',
    label: 'Makalah Campuran (Materi 3)',
    materiRef: 'Materi 3',
    shortRule: 'Wajib memuat Bagian Awal, Bab I Pendahuluan, Bab II Pembahasan (Kajian Teori + Data Empiris Terpadu), Bab III Penutup (Simpulan & Saran), dan Daftar Pustaka.',
  },
];

export const CHECKER_PRESETS: CheckerPreset[] = [
  {
    id: 'preset-penelitian-valid',
    label: 'Contoh Benar: Proposal Penelitian Skripsi IT',
    docType: 'proposal-penelitian',
    quality: 'valid',
    description: 'Kerangka utuh Bab I–III tanpa Bab Simpulan karena penelitian baru direncanakan.',
    lines: [
      'Halaman Judul dan Pengesahan',
      'Daftar Isi',
      'BAB I Pendahuluan (Latar Belakang, Rumusan Masalah, Batasan Masalah, Tujuan, Manfaat)',
      'BAB II Tinjauan Pustaka dan Landasan Teori (State of the Art, Kerangka Pemikiran, Hipotesis)',
      'BAB III Metode Penelitian (Desain Eksperimen, Dataset, Preprocessing, Metrik Evaluasi, Jadwal)',
      'Daftar Pustaka',
    ],
  },
  {
    id: 'preset-penelitian-flawed',
    label: 'Contoh Keliru: Proposal Tertukar Makalah & RAB',
    docType: 'proposal-penelitian',
    quality: 'flawed',
    description: 'Kesalahan umum mahasiswa: memasukkan Simpulan & Saran serta Susunan Panitia ke dalam Proposal Penelitian.',
    lines: [
      'Halaman Sampul',
      'Kata Pengantar',
      'BAB I Pendahuluan',
      'BAB II Pembahasan Hasil Pengujian',
      'Susunan Panitia dan Rencana Anggaran Biaya',
      'BAB III Penutup: Simpulan dan Saran',
    ],
  },
  {
    id: 'preset-proyek-valid',
    label: 'Contoh Benar: Proposal Proyek Sistem Informasi',
    docType: 'proposal-proyek',
    quality: 'valid',
    description: 'Fokus pada Scope of Work, metodologi pengembangan perangkat lunak, timeline, dan RAB.',
    lines: [
      'Halaman Judul & Ringkasan Proyek',
      'Latar Belakang & Tujuan Proyek',
      'Ruang Lingkup Proyek (Scope of Work) & Deliverable',
      'Metodologi Pengembangan Sistem (Agile Scrum) & Arsitektur Teknis',
      'Lini Masa Pengerjaan (Timeline) & Struktur Tim',
      'Rencana Anggaran Biaya (RAB) & Manajemen Risiko',
      'Penutup & Lembar Persetujuan Klien',
    ],
  },
  {
    id: 'preset-kegiatan-valid',
    label: 'Contoh Benar: Proposal Kegiatan Hackathon',
    docType: 'proposal-kegiatan',
    quality: 'valid',
    description: 'Struktur lengkap acara kampus mencakup Rundown, Susunan Panitia, dan RAB.',
    lines: [
      'Nama dan Tema Kegiatan',
      'Latar Belakang & Landasan Kegiatan',
      'Tujuan, Bentuk Kegiatan, dan Sasaran Peserta',
      'Waktu, Tempat, dan Susunan Acara (Rundown)',
      'Susunan Kepanitiaan',
      'Rencana Anggaran Biaya (RAB)',
      'Penutup dan Lembar Pengesahan',
    ],
  },
  {
    id: 'preset-makalah-deduktif-valid',
    label: 'Contoh Benar: Makalah Deduktif',
    docType: 'makalah-deduktif',
    quality: 'valid',
    description: 'Membahas landasan teori umum lebih dulu di Bab II sebelum menganalisis kasus khusus.',
    lines: [
      'Halaman Sampul',
      'Kata Pengantar',
      'Daftar Isi',
      'BAB I Pendahuluan (Latar Belakang, Rumusan Masalah, Tujuan)',
      'BAB II Pembahasan: Kajian Teori Umum Normalisasi Basis Data',
      'BAB II Pembahasan: Analisis Penerapan Kasus Tabel Akademik',
      'BAB III Penutup (Simpulan dan Saran)',
      'Daftar Pustaka',
    ],
  },
  {
    id: 'preset-makalah-flawed',
    label: 'Contoh Keliru: Makalah Tanpa Penutup & Salah Istilah',
    docType: 'makalah-induktif',
    quality: 'flawed',
    description: 'Struktur rancu: mencampur istilah Metodologi Proyek, lupa Simpulan, dan urutan deduktif tertukar.',
    lines: [
      'Halaman Judul',
      'BAB I Pendahuluan',
      'BAB II Kajian Teori Umum dari Buku Teks',
      'Rencana Anggaran Biaya (RAB) dan Scope of Work',
      'Daftar Pustaka',
    ],
  },
];

interface RequirementRule {
  label: string;
  patterns: RegExp[];
}

const RULES_BY_TYPE: Record<DocumentTypeId, RequirementRule[]> = {
  'proposal-penelitian': [
    { label: 'Bagian Awal (Judul/Pengesahan/Daftar Isi)', patterns: [/judul|sampul|cover|pengesahan|persetujuan|daftar isi/i] },
    { label: 'BAB I Pendahuluan (Latar Belakang & Rumusan Masalah)', patterns: [/pendahuluan|latar belakang|rumusan masalah/i] },
    { label: 'BAB II Tinjauan Pustaka / Landasan Teori', patterns: [/tinjauan pustaka|landasan teori|kajian pustaka|state of the art|kerangka pemikiran/i] },
    { label: 'BAB III Metode Penelitian', patterns: [/metode penelitian|metodologi penelitian|desain penelitian|dataset|teknik analisis/i] },
    { label: 'Daftar Pustaka', patterns: [/daftar pustaka|referensi/i] },
  ],
  'proposal-bisnis': [
    { label: 'Ringkasan Eksekutif', patterns: [/ringkasan eksekutif|executive summary/i] },
    { label: 'Latar Belakang & Masalah Pasar', patterns: [/latar belakang|masalah pasar|peluang/i] },
    { label: 'Deskripsi Produk & Analisis Pasar/Kompetitor', patterns: [/deskripsi produk|value proposition|analisis pasar|kompetitor/i] },
    { label: 'Strategi Pemasaran & Operasional Tim', patterns: [/pemasaran|marketing|operasional|tim/i] },
    { label: 'Proyeksi Keuangan / RAB', patterns: [/keuangan|anggaran|rab|bep|roi|modal/i] },
  ],
  'proposal-proyek': [
    { label: 'Latar Belakang & Tujuan Proyek', patterns: [/latar belakang|tujuan proyek|ringkasan proyek/i] },
    { label: 'Ruang Lingkup (Scope of Work) & Deliverable', patterns: [/ruang lingkup|scope|deliverable/i] },
    { label: 'Metodologi Pengembangan Sistem & Arsitektur', patterns: [/metodologi pengembangan|sdlc|agile|scrum|arsitektur|spesifikasi teknis/i] },
    { label: 'Lini Masa (Timeline) & Struktur Tim', patterns: [/lini masa|timeline|jadwal|struktur tim/i] },
    { label: 'Rencana Anggaran Biaya (RAB)', patterns: [/anggaran|rab|biaya|termin/i] },
  ],
  'proposal-kegiatan': [
    { label: 'Nama, Latar Belakang & Tujuan Kegiatan', patterns: [/nama.*kegiatan|tema|latar belakang|tujuan/i] },
    { label: 'Bentuk Acara & Sasaran Peserta', patterns: [/bentuk kegiatan|konsep acara|sasaran|peserta/i] },
    { label: 'Waktu, Tempat & Susunan Acara (Rundown)', patterns: [/waktu|tempat|rundown|susunan acara/i] },
    { label: 'Susunan Kepanitiaan', patterns: [/panitia|kepanitiaan/i] },
    { label: 'Rencana Anggaran Biaya (RAB) & Pengesahan', patterns: [/anggaran|rab|pengesahan/i] },
  ],
  'makalah-deduktif': [
    { label: 'Bagian Awal (Sampul, Kata Pengantar, Daftar Isi)', patterns: [/sampul|judul|kata pengantar|daftar isi/i] },
    { label: 'BAB I Pendahuluan', patterns: [/pendahuluan|rumusan masalah|latar belakang/i] },
    { label: 'BAB II Pembahasan: Kajian Teori Umum', patterns: [/kajian teori|teori umum|landasan teori|konsep/i] },
    { label: 'BAB II Pembahasan: Analisis Kasus Khusus', patterns: [/analisis|penerapan|studi kasus|pembahasan/i] },
    { label: 'BAB III Penutup (Simpulan & Saran)', patterns: [/penutup|simpulan|kesimpulan|saran/i] },
    { label: 'Daftar Pustaka', patterns: [/daftar pustaka|referensi/i] },
  ],
  'makalah-induktif': [
    { label: 'Bagian Awal (Sampul, Kata Pengantar, Daftar Isi)', patterns: [/sampul|judul|kata pengantar|daftar isi/i] },
    { label: 'BAB I Pendahuluan', patterns: [/pendahuluan|rumusan masalah|latar belakang/i] },
    { label: 'BAB II Pembahasan: Data Empiris / Fakta Lapangan', patterns: [/data empiris|fakta|observasi|temuan|lapangan|pengujian/i] },
    { label: 'BAB II Pembahasan: Sintesis / Generalisasi Umum', patterns: [/generalisasi|sintesis|pola umum|pembahasan|prinsip/i] },
    { label: 'BAB III Penutup (Simpulan & Saran)', patterns: [/penutup|simpulan|kesimpulan|saran/i] },
    { label: 'Daftar Pustaka', patterns: [/daftar pustaka|referensi/i] },
  ],
  'makalah-campuran': [
    { label: 'Bagian Awal (Sampul, Kata Pengantar, Daftar Isi)', patterns: [/sampul|judul|kata pengantar|daftar isi/i] },
    { label: 'BAB I Pendahuluan', patterns: [/pendahuluan|rumusan masalah|latar belakang/i] },
    { label: 'BAB II Pembahasan: Kajian Teoretis (Deduktif)', patterns: [/teori|teoretis|konsep|standar/i] },
    { label: 'BAB II Pembahasan: Data Empiris & Analisis Terpadu (Induktif)', patterns: [/empiris|data|fakta|lapangan|observasi|analisis/i] },
    { label: 'BAB III Penutup (Simpulan & Saran)', patterns: [/penutup|simpulan|kesimpulan|saran/i] },
    { label: 'Daftar Pustaka', patterns: [/daftar pustaka|referensi/i] },
  ],
};

export function auditOutline(docType: DocumentTypeId, rawLines: string[]): AuditResult {
  const lines = rawLines.map((l) => l.trim()).filter((l) => l.length > 0);
  const joined = lines.join('\n');
  const option = DOCUMENT_TYPE_OPTIONS.find((d) => d.id === docType)!;
  const rules = RULES_BY_TYPE[docType];

  const matchedRequired: string[] = [];
  const missingRequired: string[] = [];

  for (const rule of rules) {
    const isMatched = rule.patterns.some((rx) => rx.test(joined));
    if (isMatched) {
      matchedRequired.push(rule.label);
    } else {
      missingRequired.push(rule.label);
    }
  }

  const completenessPercent = rules.length > 0 ? Math.round((matchedRequired.length / rules.length) * 100) : 0;
  const findings: CheckerFinding[] = [];

  if (lines.length === 0) {
    return {
      docTypeLabel: option.label,
      completenessPercent: 0,
      matchedRequired: [],
      missingRequired: rules.map((r) => r.label),
      findings: [
        {
          id: 'empty',
          severity: 'keliru',
          statusLabel: 'KOSONG',
          title: 'Belum ada baris struktur yang dimasukkan',
          detail: 'Tambahkan bab/bagian dokumen di editor sebelah kiri atau pilih salah satu contoh preset untuk memulai audit struktur.',
        },
      ],
      overallStatus: 'TIDAK SESUAI',
      summaryText: 'Kerangka masih kosong. Silakan isi struktur bagian/bab terlebih dahulu.',
    };
  }

  // Check missing parts
  if (missingRequired.length === 0) {
    findings.push({
      id: 'complete-ok',
      severity: 'sesuai',
      statusLabel: 'LENGKAP',
      title: 'Seluruh komponen inti terpenuhi',
      detail: `Semua ${rules.length} komponen wajib untuk ${option.label} terdeteksi dalam kerangka Anda.`,
    });
  } else {
    findings.push({
      id: 'missing-parts',
      severity: 'peringatan',
      statusLabel: 'KURANG LENGKAP',
      title: `Ditemukan ${missingRequired.length} komponen wajib yang belum tercantum`,
      detail: `Tambahkan bagian berikut agar memenuhi standar: ${missingRequired.join('; ')}.`,
    });
  }

  // Cross-type conceptual anomaly detection (Kriteria Wajib #2: Ketepatan Istilah & Ragam Bahasa)
  if (docType === 'proposal-penelitian') {
    if (/simpulan|kesimpulan|penutup.*saran/i.test(joined)) {
      findings.push({
        id: 'prop-penelitian-simpulan',
        severity: 'keliru',
        statusLabel: 'SALAH KONSEP',
        title: 'Terdeteksi "Simpulan / Saran" pada Proposal Penelitian',
        detail:
          'Proposal penelitian merupakan rencana kerja ilmiah yang belum dilaksanakan sehingga struktur berhenti di Bab III Metode Penelitian & Jadwal. Simpulan dan Saran hanya ada pada Makalah atau Laporan Skripsi akhir.',
      });
    }
    if (/pembahasan hasil|hasil pengujian/i.test(joined)) {
      findings.push({
        id: 'prop-penelitian-hasil',
        severity: 'keliru',
        statusLabel: 'SALAH KONSEP',
        title: 'Terdeteksi "Hasil / Pembahasan" di dalam Proposal',
        detail:
          'Pada tahap proposal, penelitian belum dijalankan. Bagian setelah Pendahuluan seharusnya Tinjauan Pustaka (Bab II) dan Metode Penelitian (Bab III), bukan Pembahasan Hasil.',
      });
    }
    if (/susunan panitia|rundown|rencana anggaran biaya|\brab\b/i.test(joined)) {
      findings.push({
        id: 'prop-penelitian-panitia',
        severity: 'keliru',
        statusLabel: 'SALAH KAMAR',
        title: 'Terdeteksi istilah Proposal Kegiatan/Bisnis (Panitia/RAB) di Proposal Penelitian',
        detail:
          'Susunan Panitia dan RAB merupakan ciri Materi 2 (Proposal Kegiatan/Proyek/Bisnis). Proposal Penelitian akademik berfokus pada masalah ilmiah, kajian pustaka, dan metode penelitian.',
      });
    }
  }

  if (docType.startsWith('makalah-')) {
    if (/susunan panitia|rundown|\brab\b|rencana anggaran biaya|scope of work|ringkasan eksekutif/i.test(joined)) {
      findings.push({
        id: 'makalah-proposal-terms',
        severity: 'keliru',
        statusLabel: 'SALAH KAMAR',
        title: 'Terdeteksi komponen Proposal (RAB / Panitia / Scope / Executive Summary) di dalam Makalah',
        detail:
          'Makalah merupakan karya tulis kajian ilmiah (Materi 3) yang berpusat pada Pendahuluan, Pembahasan, dan Penutup (Simpulan & Saran), bukan dokumen pengajuan anggaran atau proyek.',
      });
    }
    if (/bab\s*iii.*metode penelitian/i.test(joined)) {
      findings.push({
        id: 'makalah-bab3-metode',
        severity: 'keliru',
        statusLabel: 'SALAH KONSEP',
        title: 'Bab III pada Makalah tertulis "Metode Penelitian"',
        detail:
          'Bab III Metode Penelitian adalah kerangka Proposal Penelitian (Materi 1). Pada Makalah (Materi 3), Bab II adalah Pembahasan dan Bab III adalah Penutup (Simpulan dan Saran).',
      });
    }

    // Reasoning order check for Deduktif vs Induktif
    const idxTeori = lines.findIndex((l) => /kajian teori|teori umum|landasan teori/i.test(l));
    const idxKasus = lines.findIndex((l) => /kasus|penerapan|data empiris|fakta|observasi|temuan/i.test(l));

    if (docType === 'makalah-deduktif' && idxTeori !== -1 && idxKasus !== -1) {
      if (idxTeori < idxKasus) {
        findings.push({
          id: 'deduktif-order-ok',
          severity: 'sesuai',
          statusLabel: 'POLA TEPAT',
          title: 'Alur penalaran Deduktif sudah sesuai (Umum -> Khusus)',
          detail: 'Kajian Teori Umum muncul lebih dahulu sebelum Analisis Penerapan/Kasus Khusus.',
        });
      } else {
        findings.push({
          id: 'deduktif-order-bad',
          severity: 'keliru',
          statusLabel: 'URUTAN TERBALIK',
          title: 'Urutan Makalah Deduktif terbalik',
          detail:
            'Pada Makalah Deduktif, Kajian Teori Umum harus diletakkan lebih dahulu sebelum Analisis Kasus Khusus. Jika data/kasus didahulukan, polanya menjadi Induktif.',
        });
      }
    }

    if (docType === 'makalah-induktif') {
      if (idxTeori !== -1 && idxKasus === -1) {
        findings.push({
          id: 'induktif-missing-data',
          severity: 'keliru',
          statusLabel: 'POLA KELIRU',
          title: 'Makalah Induktif hanya berisi Kajian Teori Umum tanpa Data Empiris',
          detail:
            'Makalah Induktif wajib berangkat dari fakta lapangan, data empiris, atau hasil pengamatan nyata terlebih dahulu sebelum menarik generalisasi.',
        });
      } else if (idxKasus !== -1 && idxTeori !== -1 && idxKasus > idxTeori) {
        findings.push({
          id: 'induktif-order-bad',
          severity: 'peringatan',
          statusLabel: 'URUTAN PERLU CEK',
          title: 'Data Empiris muncul setelah Kajian Teori',
          detail:
            'Untuk pola Induktif murni, dahulukan penyajian fakta/data empiris sebelum menyusun generalisasi atau konsep umum. Jika keduanya dipadukan secara berimbang, gunakan kategori Makalah Campuran.',
        });
      }
    }
  }

  if (docType === 'proposal-proyek' || docType === 'proposal-kegiatan' || docType === 'proposal-bisnis') {
    if (/tinjauan pustaka|state of the art|hipotesis/i.test(joined)) {
      findings.push({
        id: 'm2-research-terms',
        severity: 'peringatan',
        statusLabel: 'ISTILAH TERTUKAR',
        title: 'Terdeteksi istilah riset akademis ("Tinjauan Pustaka / Hipotesis") pada Proposal Praktis',
        detail:
          'Materi 2 (Proposal Bisnis/Proyek/Kegiatan) berorientasi pada eksekusi praktis, nilai tambah, jadwal, dan RAB. Hindari memaksakan format Tinjauan Pustaka/Hipotesis milik Proposal Penelitian.',
      });
    }
    if (/simpulan dan saran/i.test(joined)) {
      findings.push({
        id: 'm2-simpulan',
        severity: 'keliru',
        statusLabel: 'SALAH KONSEP',
        title: 'Terdeteksi "Simpulan dan Saran" di dalam Proposal',
        detail:
          'Bagian akhir proposal adalah Penutup (berisi harapan persetujuan/kerja sama dan lembar pengesahan), bukan Simpulan dan Saran hasil kajian.',
      });
    }
  }

  // Order check for Pendahuluan vs Penutup / Daftar Pustaka
  const idxPendahuluan = lines.findIndex((l) => /pendahuluan/i.test(l));
  const idxPenutup = lines.findIndex((l) => /penutup|simpulan/i.test(l));
  const idxDafpus = lines.findIndex((l) => /daftar pustaka/i.test(l));
  if (idxPendahuluan !== -1 && idxPenutup !== -1 && idxPendahuluan > idxPenutup) {
    findings.push({
      id: 'order-pendahuluan-penutup',
      severity: 'keliru',
      statusLabel: 'URUTAN SALAH',
      title: 'Pendahuluan diletakkan setelah Penutup',
      detail: 'BAB I Pendahuluan harus berada di awal bagian inti, sedangkan Penutup berada di akhir bagian inti.',
    });
  }
  if (idxDafpus !== -1 && idxPenutup !== -1 && idxDafpus < idxPenutup) {
    findings.push({
      id: 'order-dafpus',
      severity: 'peringatan',
      statusLabel: 'URUTAN KURANG TEPAT',
      title: 'Daftar Pustaka sebaiknya diletakkan setelah Bab Penutup',
      detail: 'Dalam konvensi karya tulis ilmiah, Daftar Pustaka termasuk Bagian Akhir setelah Bab Penutup.',
    });
  }

  const hasError = findings.some((f) => f.severity === 'keliru');
  const hasWarning = findings.some((f) => f.severity === 'peringatan');

  let overallStatus: AuditResult['overallStatus'] = 'LAYAK';
  let summaryText = `Struktur kerangka sudah selaras dengan kaidah ${option.label}.`;

  if (hasError) {
    overallStatus = 'TIDAK SESUAI';
    summaryText = 'Ditemukan kekeliruan konsep atau istilah lintas jenis dokumen yang harus diperbaiki.';
  } else if (hasWarning || completenessPercent < 100) {
    overallStatus = 'PERLU REVISI';
    summaryText = 'Kerangka dasar sudah mengarah benar, namun masih ada komponen wajib yang perlu dilengkapi atau disesuaikan urutannya.';
  }

  return {
    docTypeLabel: option.label,
    completenessPercent,
    matchedRequired,
    missingRequired,
    findings,
    overallStatus,
    summaryText,
  };
}
