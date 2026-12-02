export type MateriId = 'materi-1' | 'materi-2' | 'materi-3';

export type DocumentTypeId =
  | 'proposal-penelitian'
  | 'proposal-bisnis'
  | 'proposal-proyek'
  | 'proposal-kegiatan'
  | 'makalah-deduktif'
  | 'makalah-induktif'
  | 'makalah-campuran';

export interface StructureNode {
  id: string;
  code: string;
  title: string;
  phase: 'Bagian Awal' | 'Bagian Inti' | 'Bagian Akhir';
  description: string;
  informaticsExample: string;
  commonMistake: string;
  subItems?: string[];
}

export interface MateriVariant {
  id: string;
  label: string;
  summary: string;
  orientation: string;
  keyDistinction: string;
  nodes: StructureNode[];
}

export interface MateriModuleData {
  id: MateriId;
  numberLabel: string;
  title: string;
  subtitle: string;
  coreFocus: string;
  academicTerms: string[];
  variants: MateriVariant[];
}

export interface CheckerPreset {
  id: string;
  label: string;
  docType: DocumentTypeId;
  quality: 'valid' | 'flawed';
  description: string;
  lines: string[];
}

export interface CheckerFinding {
  id: string;
  severity: 'sesuai' | 'peringatan' | 'keliru';
  statusLabel: string;
  title: string;
  detail: string;
}

export interface AuditResult {
  docTypeLabel: string;
  completenessPercent: number;
  matchedRequired: string[];
  missingRequired: string[];
  findings: CheckerFinding[];
  overallStatus: 'LAYAK' | 'PERLU REVISI' | 'TIDAK SESUAI';
  summaryText: string;
}

export interface QuizQuestion {
  id: string;
  materiId: MateriId;
  materiLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  keyTerm: string;
}

export interface OralQuestion {
  id: string;
  materiId: MateriId;
  materiLabel: string;
  question: string;
  contextHint: string;
  talkingPoints: string[];
  mandatoryTerms: string[];
}
