import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { auditOutline, CHECKER_PRESETS, DOCUMENT_TYPE_OPTIONS } from '../data/checkerRules';
import { DocumentTypeId } from '../types/academic';

interface StructureCheckerProps {
  docType: DocumentTypeId;
  lines: string[];
  onChangeDocType: (docType: DocumentTypeId) => void;
  onChangeLines: (lines: string[]) => void;
}

export default function StructureChecker({
  docType,
  lines,
  onChangeDocType,
  onChangeLines,
}: StructureCheckerProps) {
  const [editorMode, setEditorMode] = useState<'list' | 'textarea'>('list');
  const [newLineInput, setNewLineInput] = useState('');
  const [activePresetId, setActivePresetId] = useState<string>('preset-penelitian-valid');

  const currentDocOption =
    DOCUMENT_TYPE_OPTIONS.find((opt) => opt.id === docType) || DOCUMENT_TYPE_OPTIONS[0];

  const audit = useMemo(() => auditOutline(docType, lines), [docType, lines]);

  const handleLoadPreset = (presetId: string) => {
    const preset = CHECKER_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    onChangeDocType(preset.docType);
    onChangeLines([...preset.lines]);
  };

  const handleAddLine = () => {
    const trimmed = newLineInput.trim();
    if (!trimmed) return;
    setActivePresetId('');
    onChangeLines([...lines, trimmed]);
    setNewLineInput('');
  };

  const handleMoveLine = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= lines.length) return;
    const copy = [...lines];
    const temp = copy[index];
    copy[index] = copy[target];
    copy[target] = temp;
    setActivePresetId('');
    onChangeLines(copy);
  };

  const handleRemoveLine = (index: number) => {
    setActivePresetId('');
    onChangeLines(lines.filter((_, i) => i !== index));
  };

  const handleUpdateLine = (index: number, value: string) => {
    const copy = [...lines];
    copy[index] = value;
    setActivePresetId('');
    onChangeLines(copy);
  };

  const handleClear = () => {
    setActivePresetId('');
    onChangeLines([]);
  };

  const statusBadgeStyle =
    audit.overallStatus === 'LAYAK'
      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
      : audit.overallStatus === 'PERLU REVISI'
      ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
      : 'bg-[#FEF3F2] border-[#FECACA] text-[#991B1B]';

  return (
    <section id="checker" className="py-12 sm:py-16 lg:py-20 bg-[#F9F8F6] border-b border-[#E5E3DC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <p className="text-xs sm:text-sm font-semibold text-[#0F5C4D] mb-2">
            Simulasi Fitur Wajib Menu 08 · Auditor Otomatis
          </p>
          <h2
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
            style={{ textWrap: 'balance' }}
          >
            Structure Checker Proposal &amp; Makalah
          </h2>
          <p className="text-sm sm:text-base text-[#52524E] mt-2 leading-relaxed">
            Pilih jenis dokumen, muat contoh kasus, atau susun kerangka Anda sendiri untuk memeriksa kelengkapan bab, ketepatan istilah, dan urutan penalaran.
          </p>
        </div>

        {/* Preset Strip: Horizontal Swipeable Rail on Android, 3-Column Grid on Desktop */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-[#52524E]">
              Contoh Preset Cepat (Klik untuk Simulasi)
            </span>
            <span className="text-xs text-[#787872] lg:hidden">Geser ke samping →</span>
          </div>

          <div className="flex lg:grid lg:grid-cols-3 gap-3 overflow-x-auto no-scrollbar pb-2 lg:pb-0 snap-x">
            {CHECKER_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleLoadPreset(preset.id)}
                  className={`snap-start min-w-[240px] lg:min-w-0 text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-white border-[#0F5C4D] shadow-xs'
                      : 'bg-white/75 border-[#E2E0D8] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[11px] font-bold tracking-wide ${
                        preset.quality === 'valid' ? 'text-[#0D6E48]' : 'text-[#B42318]'
                      }`}
                    >
                      {preset.quality === 'valid' ? 'STANDAR BENAR' : 'KASUS KELIRU'}
                    </span>
                    <span className="font-mono text-[11px] text-[#787872] tabular-nums">
                      {preset.lines.length} bagian
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#141413] leading-snug">
                    {preset.label.replace(/^(Contoh Benar|Contoh Keliru): /, '')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Quick Status Bar (Android users immediately see current status above editor) */}
        <div className={`lg:hidden border rounded-xl px-4 py-3 mb-5 flex items-center justify-between gap-3 ${statusBadgeStyle}`}>
          <div className="flex items-center gap-2 min-w-0">
            {audit.overallStatus === 'LAYAK' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
            {audit.overallStatus === 'PERLU REVISI' && <AlertTriangle className="w-4 h-4 shrink-0" />}
            {audit.overallStatus === 'TIDAK SESUAI' && <AlertCircle className="w-4 h-4 shrink-0" />}
            <span className="text-xs font-bold truncate">
              {audit.overallStatus} · {audit.completenessPercent}%
            </span>
          </div>
          <a
            href="#audit-output"
            className="text-xs font-semibold underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Lihat Audit ↓
          </a>
        </div>

        {/* Two-Zone Checker Workspace (Open White Sheet on Right, Clean Editor on Left — No Box-in-Box) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Zone: Editor */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <label htmlFor="doc-type-select" className="block text-sm font-bold text-[#141413] mb-2">
                1. Jenis Dokumen Target
              </label>
              <select
                id="doc-type-select"
                value={docType}
                onChange={(e) => {
                  setActivePresetId('');
                  onChangeDocType(e.target.value as DocumentTypeId);
                }}
                className="w-full min-h-[44px] bg-white border border-[#D4D1C7] rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#141413] focus:outline-none focus:ring-2 focus:ring-[#0F5C4D]"
              >
                {DOCUMENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#52524E] mt-2 leading-relaxed">
                {currentDocOption.shortRule}
              </p>
            </div>

            <div className="pt-5 border-t border-[#E5E3DC]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="text-sm font-bold text-[#141413]">
                  2. Susunan Kerangka Bab / Bagian
                </span>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 p-1 bg-[#ECEAE4] rounded-lg">
                    <button
                      type="button"
                      onClick={() => setEditorMode('list')}
                      className={`px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        editorMode === 'list' ? 'bg-white text-[#141413] shadow-xs' : 'text-[#52524E]'
                      }`}
                    >
                      Daftar
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorMode('textarea')}
                      className={`px-3 py-1.5 min-h-[34px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        editorMode === 'textarea' ? 'bg-white text-[#141413] shadow-xs' : 'text-[#52524E]'
                      }`}
                    >
                      Teks Bebas
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-xs font-medium text-[#52524E] hover:text-[#B42318] bg-white border border-[#DCDAD2] rounded-lg transition-colors cursor-pointer"
                    title="Kosongkan kerangka"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {editorMode === 'list' ? (
                <div>
                  <div className="border-t border-[#E5E3DC] divide-y divide-[#E5E3DC] bg-white rounded-xl border mb-4 overflow-hidden">
                    {lines.length === 0 ? (
                      <div className="p-6 text-center text-sm text-[#6B6B66]">
                        Belum ada baris struktur. Tambahkan bagian di bawah atau pilih contoh preset di atas.
                      </div>
                    ) : (
                      lines.map((line, index) => (
                        <div
                          key={`${index}-${line.slice(0, 12)}`}
                          className="flex items-center gap-1.5 px-3 py-2 min-h-[50px]"
                        >
                          <span className="font-mono text-xs text-[#787872] w-6 text-center shrink-0 tabular-nums">
                            {index + 1}.
                          </span>
                          <input
                            type="text"
                            value={line}
                            onChange={(e) => handleUpdateLine(index, e.target.value)}
                            aria-label={`Bagian struktur ${index + 1}`}
                            className="flex-1 min-w-0 text-sm text-[#141413] bg-transparent px-1.5 py-1.5 focus:outline-none focus:bg-[#F9F8F6] rounded"
                          />
                          <div className="flex items-center shrink-0">
                            <button
                              type="button"
                              onClick={() => handleMoveLine(index, -1)}
                              disabled={index === 0}
                              aria-label="Pindah ke atas"
                              className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-md text-[#52524E] hover:bg-[#F2F0EB] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <ArrowUp className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveLine(index, 1)}
                              disabled={index === lines.length - 1}
                              aria-label="Pindah ke bawah"
                              className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-md text-[#52524E] hover:bg-[#F2F0EB] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <ArrowDown className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveLine(index)}
                              aria-label="Hapus baris"
                              className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-md text-[#52524E] hover:text-[#B42318] hover:bg-[#FEF3F2] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add New Line */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      value={newLineInput}
                      onChange={(e) => setNewLineInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddLine();
                        }
                      }}
                      placeholder="Contoh: BAB III Metode Penelitian"
                      className="flex-1 min-w-0 min-h-[44px] bg-white border border-[#D4D1C7] rounded-lg px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8C8C85] focus:outline-none focus:ring-2 focus:ring-[#0F5C4D]"
                    />
                    <button
                      type="button"
                      onClick={handleAddLine}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#0F5C4D] rounded-lg hover:bg-[#0B463A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Tambah Bagian</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <label htmlFor="outline-textarea" className="sr-only">
                    Tempel atau ketik daftar bab per baris
                  </label>
                  <textarea
                    id="outline-textarea"
                    rows={10}
                    value={lines.join('\n')}
                    onChange={(e) => {
                      setActivePresetId('');
                      onChangeLines(e.target.value.split('\n'));
                    }}
                    placeholder="Ketik satu bagian/bab per baris, misalnya:&#10;Halaman Judul&#10;BAB I Pendahuluan&#10;BAB II Tinjauan Pustaka&#10;BAB III Metode Penelitian&#10;Daftar Pustaka"
                    className="w-full bg-white border border-[#D4D1C7] rounded-xl p-4 text-sm text-[#141413] font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0F5C4D]"
                  />
                  <p className="text-xs text-[#6B6B66] mt-2">
                    Satu baris mewakili satu bagian/bab. Hasil audit diperbarui otomatis.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Zone: Clean Editorial Audit Report Card */}
          <div
            id="audit-output"
            className="lg:col-span-6 bg-white border border-[#E2E0D8] rounded-2xl p-5 sm:p-7 shadow-[0_2px_12px_rgba(20,20,19,0.04)]"
          >
            {/* Status Header */}
            <div className={`border rounded-xl p-4 sm:p-5 mb-6 ${statusBadgeStyle}`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
                <div className="flex items-center gap-2">
                  {audit.overallStatus === 'LAYAK' && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                  {audit.overallStatus === 'PERLU REVISI' && <AlertTriangle className="w-5 h-5 shrink-0" />}
                  {audit.overallStatus === 'TIDAK SESUAI' && <AlertCircle className="w-5 h-5 shrink-0" />}
                  <span className="text-sm font-bold tracking-wide">
                    STATUS: {audit.overallStatus}
                  </span>
                </div>
                <span className="font-mono text-sm font-semibold tabular-nums">
                  {audit.completenessPercent}% Lengkap
                </span>
              </div>
              <p className="text-sm leading-relaxed">{audit.summaryText}</p>
            </div>

            {/* Required Checklist */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-semibold text-[#52524E] mb-2">
                <span>Komponen Wajib ({audit.docTypeLabel})</span>
                <span className="font-mono tabular-nums">
                  {audit.matchedRequired.length}/{audit.matchedRequired.length + audit.missingRequired.length}
                </span>
              </div>

              <div className="w-full h-1.5 bg-[#ECEAE4] rounded-full overflow-hidden mb-4">
                <div
                  className={`h-full transition-all duration-200 ${
                    audit.completenessPercent === 100
                      ? 'bg-[#0D6E48]'
                      : audit.completenessPercent >= 60
                      ? 'bg-[#D97706]'
                      : 'bg-[#B42318]'
                  }`}
                  style={{ width: `${audit.completenessPercent}%` }}
                />
              </div>

              <ul className="divide-y divide-[#ECEAE4] border-y border-[#ECEAE4]">
                {audit.matchedRequired.map((req) => (
                  <li key={req} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2.5 text-[#141413]">
                      <CheckCircle2 className="w-4 h-4 text-[#0D6E48] shrink-0" />
                      <span>{req}</span>
                    </div>
                    <span className="text-xs font-bold text-[#0D6E48] shrink-0">ADA</span>
                  </li>
                ))}

                {audit.missingRequired.map((req) => (
                  <li key={req} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2.5 text-[#7F1D1D]">
                      <AlertCircle className="w-4 h-4 text-[#B42318] shrink-0" />
                      <span>{req}</span>
                    </div>
                    <span className="text-xs font-bold text-[#B42318] shrink-0">HILANG</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Diagnostic Findings */}
            <div>
              <h3 className="text-sm font-bold text-[#141413] mb-3">
                Temuan Diagnostik &amp; Ketepatan Istilah
              </h3>
              <div className="space-y-3">
                {audit.findings.map((finding) => {
                  const style =
                    finding.severity === 'sesuai'
                      ? 'bg-[#ECFDF5]/60 border-[#A7F3D0]'
                      : finding.severity === 'peringatan'
                      ? 'bg-[#FFFBEB] border-[#FDE68A]'
                      : 'bg-[#FEF3F2] border-[#FECACA]';
                  const labelColor =
                    finding.severity === 'sesuai'
                      ? 'text-[#065F46]'
                      : finding.severity === 'peringatan'
                      ? 'text-[#92400E]'
                      : 'text-[#991B1B]';

                  return (
                    <div key={finding.id} className={`border rounded-xl p-4 ${style}`}>
                      <div className={`text-xs font-bold mb-1 ${labelColor}`}>
                        {finding.statusLabel} · {finding.title}
                      </div>
                      <p className="text-sm text-[#333330] leading-relaxed">{finding.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
