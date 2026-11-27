import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  Upload,
  Type,
  Circle,
  X,
  Check,
  Volume2,
  Play,
  Edit3,
  Trash2,
  Layers,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { Locale, PdfOverlayItem, PdfSheetProject } from '../types/studio';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfOverlayWorkspaceProps {
  locale: Locale;
  sheet: PdfSheetProject;
  onChangeSheet: (sheet: PdfSheetProject) => void;
  onEmbedToCanvas: () => void;
}

export const PdfOverlayWorkspace: React.FC<PdfOverlayWorkspaceProps> = ({
  locale,
  sheet,
  onChangeSheet,
  onEmbedToCanvas,
}) => {
  const [previewMode, setPreviewMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(sheet.items[0]?.id ?? null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [studentAnswers, setStudentAnswers] = useState<Record<string, string>>({});
  const [studentToggles, setStudentToggles] = useState<Record<string, boolean>>({});
  const [gradeReport, setGradeReport] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const stageWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sheetScale, setSheetScale] = useState(1);

  useEffect(() => {
    const wrap = stageWrapRef.current;
    if (!wrap) return;
    const recalc = () => {
      const avail = Math.max(280, wrap.clientWidth - 36);
      setSheetScale(Math.min(1, +(avail / 780).toFixed(3)));
    };
    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);
  const dragState = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const selectedItem = sheet.items.find((i) => i.id === selectedId) ?? null;
  const pageItems = sheet.items.filter((i) => i.pageNumber === currentPage);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let cancelled = false;
    (async () => {
      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled) return;
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
      } catch (err) {
        if (!cancelled) setPdfError((err as Error).message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, currentPage]);

  const handleUploadPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfError(null);
    try {
      const buf = await file.arrayBuffer();
      const loaded = await pdfjsLib.getDocument({ data: buf }).promise;
      setPdfDoc(loaded);
      setCurrentPage(1);
      onChangeSheet({
        ...sheet,
        fileName: file.name,
        title: file.name.replace(/\.pdf$/i, ''),
        useSampleSheet: false,
        pageCount: loaded.numPages,
      });
    } catch (err) {
      setPdfError(`PDF yuklashda xatolik: ${(err as Error).message}`);
    }
  };

  const addOverlay = (type: PdfOverlayItem['type']) => {
    const defaults: Record<PdfOverlayItem['type'], Partial<PdfOverlayItem>> = {
      input: { width: 22, height: 6, label: 'Input katak', placeholder: 'Javob...', expectedAnswer: '', color: '#00E5FF' },
      circle: { width: 12, height: 8, label: 'Aylana (Circle)', color: '#22C55E' },
      cross: { width: 10, height: 8, label: 'Chizish (Cross)', color: '#EF4444' },
      check: { width: 8, height: 7, label: 'Belgi (Check)', color: '#22C55E' },
      audio: {
        width: 18,
        height: 7,
        label: 'Audio dars',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        color: '#F59E0B',
      },
    };
    const id = `ov_${Date.now().toString(36)}`;
    const next: PdfOverlayItem = {
      id,
      pageNumber: currentPage,
      type,
      x: 18 + ((sheet.items.length * 7) % 45),
      y: 22 + ((sheet.items.length * 8) % 50),
      width: defaults[type].width ?? 16,
      height: defaults[type].height ?? 7,
      label: defaults[type].label ?? type,
      placeholder: defaults[type].placeholder,
      expectedAnswer: defaults[type].expectedAnswer,
      audioUrl: defaults[type].audioUrl,
      color: defaults[type].color ?? '#00E5FF',
    };
    onChangeSheet({ ...sheet, items: [...sheet.items, next] });
    setSelectedId(id);
    setPreviewMode(false);
  };

  const updateItem = (id: string, patch: Partial<PdfOverlayItem>) => {
    onChangeSheet({
      ...sheet,
      items: sheet.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    });
  };

  const deleteItem = (id: string) => {
    onChangeSheet({
      ...sheet,
      items: sheet.items.filter((it) => it.id !== id),
    });
    if (selectedId === id) setSelectedId(null);
  };

  const startDrag = (e: React.PointerEvent, item: PdfOverlayItem) => {
    if (previewMode) return;
    e.stopPropagation();
    setSelectedId(item.id);
    dragState.current = {
      id: item.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: item.x,
      origY: item.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onDragMove = (e: React.PointerEvent) => {
    if (!dragState.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const dxPct = ((e.clientX - dragState.current.startClientX) / rect.width) * 100;
    const dyPct = ((e.clientY - dragState.current.startClientY) / rect.height) * 100;
    const nextX = Math.min(92, Math.max(0, +(dragState.current.origX + dxPct).toFixed(1)));
    const nextY = Math.min(92, Math.max(0, +(dragState.current.origY + dyPct).toFixed(1)));
    updateItem(dragState.current.id, { x: nextX, y: nextY });
  };

  const endDrag = () => {
    dragState.current = null;
  };

  const runAutoGrade = () => {
    const inputs = pageItems.filter((i) => i.type === 'input');
    if (inputs.length === 0) {
      setGradeReport(locale === 'uz' ? 'Tekshirish uchun input maydon yo‘q' : 'No input fields to grade');
      return;
    }
    let ok = 0;
    inputs.forEach((inp) => {
      const val = (studentAnswers[inp.id] ?? '').trim().toLowerCase();
      const exp = (inp.expectedAnswer ?? '').trim().toLowerCase();
      if (!exp || val === exp) ok++;
    });
    setGradeReport(`${ok} / ${inputs.length} ${locale === 'uz' ? 'to‘g‘ri javob' : 'correct'}`);
  };

  return (
    <div className="flex-1 flex min-h-0 bg-[#07090D]">
      {/* Left Tools Panel */}
      <aside className="w-[260px] bg-[#0B0E14] border-r border-[#212836] p-3 flex flex-col gap-4 shrink-0 overflow-y-auto">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#EDF1F7]">
            {locale === 'uz' ? 'PDF Darslik Yuklash' : 'Upload PDF Textbook'}
          </div>
          <label className="studio-btn flex items-center justify-center gap-2 w-full py-2 px-3 bg-[#10141C] hover:bg-[#151B26] border border-dashed border-[#2E384B] hover:border-[#00E5FF] rounded text-xs text-[#EDF1F7] cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>{locale === 'uz' ? 'PDF fayl tanlash' : 'Choose .PDF File'}</span>
            <input type="file" accept="application/pdf" onChange={handleUploadPdf} className="hidden" />
          </label>
          <div className="text-[10px] font-mono text-[#647087] truncate">{sheet.fileName}</div>
          {pdfError && <div className="text-[11px] text-[#EF4444]">{pdfError}</div>}
        </div>

        <div className="space-y-2 border-t border-[#212836] pt-3">
          <div className="text-[10px] font-mono uppercase text-[#647087]">
            {locale === 'uz' ? 'Interaktiv Qatlam Qo‘shish' : 'Add Overlay Layer'}
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                { type: 'input', icon: <Type className="w-3.5 h-3.5 text-[#00E5FF]" />, label: 'Input (Bo‘sh katak)' },
                { type: 'circle', icon: <Circle className="w-3.5 h-3.5 text-[#22C55E]" />, label: 'Circle (Aylana belgi)' },
                { type: 'cross', icon: <X className="w-3.5 h-3.5 text-[#EF4444]" />, label: 'Cross (X chiziq)' },
                { type: 'check', icon: <Check className="w-3.5 h-3.5 text-[#22C55E]" />, label: 'Check (Tasdiq ✓)' },
                { type: 'audio', icon: <Volume2 className="w-3.5 h-3.5 text-[#F59E0B]" />, label: 'Audio Listening Pin' },
              ] as const
            ).map((tool) => (
              <button
                key={tool.type}
                type="button"
                onClick={() => addOverlay(tool.type)}
                className="studio-btn flex items-center gap-2.5 px-2.5 py-2 bg-[#10141C] hover:bg-[#151B26] border border-[#212836] hover:border-[#00E5FF]/60 rounded text-xs text-[#EDF1F7] cursor-pointer"
              >
                {tool.icon}
                <span>{tool.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-[#212836] space-y-2">
          <button
            type="button"
            onClick={onEmbedToCanvas}
            className="studio-btn w-full py-2 px-3 bg-[#00E5FF] text-[#07090D] font-semibold text-xs rounded flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{locale === 'uz' ? 'Canvas sahifaga qo‘shish' : 'Embed into Page'}</span>
          </button>
        </div>
      </aside>

      {/* Center Interactive PDF Stage */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Stage Toolbar */}
        <div className="h-10 bg-[#0B0E14] border-b border-[#212836] px-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPreviewMode(false);
                setGradeReport(null);
              }}
              className={`studio-btn flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer ${
                !previewMode ? 'bg-[#EDF1F7] text-[#07090D]' : 'text-[#9AA5B8] hover:text-[#EDF1F7]'
              }`}
            >
              <Edit3 className="w-3 h-3" />
              <span>{locale === 'uz' ? 'Tahrirlash' : 'Author Mode'}</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode(true)}
              className={`studio-btn flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer ${
                previewMode ? 'bg-[#22C55E] text-[#07090D]' : 'text-[#9AA5B8] hover:text-[#EDF1F7]'
              }`}
            >
              <Play className="w-3 h-3" />
              <span>{locale === 'uz' ? 'O‘quvchi sinovi' : 'Student Preview'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {previewMode && (
              <button
                type="button"
                onClick={runAutoGrade}
                className="studio-btn flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#00E5FF]/15 border border-[#00E5FF] text-[#00E5FF] rounded cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{locale === 'uz' ? 'Avto-tekshirish' : 'Auto-Grade'}</span>
              </button>
            )}
            {gradeReport && (
              <span className="text-xs font-mono font-semibold text-[#22C55E]">{gradeReport}</span>
            )}
            <div className="flex items-center gap-1 text-xs font-mono text-[#9AA5B8] border-l border-[#212836] pl-2 tabular-nums">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="p-1 disabled:opacity-30 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span>
                {currentPage}/{sheet.pageCount}
              </span>
              <button
                type="button"
                disabled={currentPage >= sheet.pageCount}
                onClick={() => setCurrentPage((p) => Math.min(sheet.pageCount, p + 1))}
                className="p-1 disabled:opacity-30 hover:text-white cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* PDF Sheet Stage — Auto-scaled 780x536 coordinate plane so it never clips horizontally */}
        <div
          ref={stageWrapRef}
          className="flex-1 overflow-auto canvas-dot-grid p-4 flex items-start justify-center"
        >
          <div style={{ width: Math.round(780 * sheetScale), height: Math.round(536 * sheetScale) }} className="shrink-0">
          <div
            ref={stageRef}
            onPointerMove={onDragMove}
            onPointerUp={endDrag}
            onClick={() => setSelectedId(null)}
            style={{
              width: 780,
              height: 536,
              transform: `scale(${sheetScale})`,
              transformOrigin: 'top left',
            }}
            className="relative bg-[#F8FAFC] text-slate-900 border border-[#2E384B] shadow-[0_24px_70px_rgba(0,0,0,0.6)] overflow-hidden select-none"
          >
            {sheet.useSampleSheet || !pdfDoc ? (
              <div className="relative w-full h-full">
                {/* Fixed coordinate lines matching overlay percentage anchors */}
                <div className="absolute left-10 right-10 top-7 flex items-center justify-between border-b border-slate-300 pb-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    ETHITH EDTECH WORKBOOK // UNIT 04
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">PAGE 12</span>
                </div>
                <h2 className="absolute left-10 top-[76px] text-2xl font-bold text-slate-900 leading-none">
                  {sheet.title}
                </h2>
                <p className="absolute left-10 right-10 top-[116px] text-sm text-slate-600">
                  Complete the sentences by typing in the blanks, then circle the valid statement and cross the invalid one.
                </p>

                <div className="absolute left-10 right-10 top-[224px] text-[15px] text-slate-800 flex items-center">
                  <span>1. She usually</span>
                  <span className="inline-block w-[205px] border-b border-slate-400 mx-2 h-5" />
                  <span>English every morning.</span>
                </div>
                <div className="absolute left-10 right-10 top-[278px] text-[15px] text-slate-800 flex items-center">
                  <span>2. They have</span>
                  <span className="inline-block w-[205px] border-b border-slate-400 mx-2 h-5" />
                  <span>the blueprint on time.</span>
                </div>

                <div className="absolute left-10 right-10 top-[342px] border-t border-slate-200 pt-3 text-sm font-semibold text-slate-700">
                  3. Mark the correct architectural principle (Circle) and reject the legacy one (Cross):
                </div>
                <div className="absolute left-[138px] top-[398px] text-sm font-medium text-slate-800">
                  (A) Clean Static HTML + Tailwind
                </div>
                <div className="absolute left-[486px] top-[398px] text-sm font-medium text-slate-800">
                  (B) Legacy Monolithic Plugins
                </div>

                <div className="absolute left-10 right-10 bottom-5 text-[10px] font-mono text-slate-400 border-t border-slate-200 pt-2.5 flex justify-between">
                  <span>DRAG OVERLAYS IN AUTHOR MODE · TEST IN STUDENT PREVIEW</span>
                  <span>ETHITH PDF ENGINE</span>
                </div>
              </div>
            ) : (
              <canvas ref={canvasRef} className="w-full h-full object-contain bg-white" />
            )}

            {/* Overlay Items */}
            {pageItems.map((item) => {
              const isSelected = !previewMode && item.id === selectedId;
              const toggled = !!studentToggles[item.id];
              const answerVal = studentAnswers[item.id] ?? '';
              const isCheckedMatch =
                gradeReport &&
                item.type === 'input' &&
                (!item.expectedAnswer ||
                  answerVal.trim().toLowerCase() === item.expectedAnswer.trim().toLowerCase());

              return (
                <div
                  key={item.id}
                  onPointerDown={(e) => startDrag(e, item)}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!previewMode) setSelectedId(item.id);
                  }}
                  style={{
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    width: `${item.width}%`,
                    height: `${item.height}%`,
                  }}
                  className={`absolute flex items-center justify-center ${
                    !previewMode ? 'cursor-move' : ''
                  } ${isSelected ? 'ring-2 ring-[#00E5FF] ring-offset-2 ring-offset-white z-20' : 'z-10'}`}
                >
                  {item.type === 'input' && (
                    <input
                      readOnly={!previewMode}
                      value={previewMode ? answerVal : ''}
                      onChange={(e) =>
                        setStudentAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder={item.placeholder || item.label}
                      style={{
                        borderColor: gradeReport
                          ? isCheckedMatch
                            ? '#22C55E'
                            : '#EF4444'
                          : item.color,
                      }}
                      className="w-full h-full px-2 text-xs font-mono bg-white/95 text-slate-900 border-2 rounded shadow-sm focus:outline-none"
                    />
                  )}

                  {item.type === 'circle' && (
                    <button
                      type="button"
                      onClick={() =>
                        previewMode &&
                        setStudentToggles((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      style={{
                        borderColor: item.color,
                        backgroundColor: toggled ? `${item.color}30` : 'transparent',
                      }}
                      className="w-full h-full rounded-full border-2 flex items-center justify-center text-[10px] font-mono font-bold text-slate-900"
                    >
                      {!previewMode ? 'CIRCLE' : ''}
                    </button>
                  )}

                  {item.type === 'cross' && (
                    <button
                      type="button"
                      onClick={() =>
                        previewMode &&
                        setStudentToggles((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      style={{
                        borderColor: item.color,
                        color: item.color,
                        opacity: previewMode ? (toggled ? 1 : 0.35) : 0.9,
                      }}
                      className="w-full h-full border-2 flex items-center justify-center font-mono font-bold text-lg bg-white/40"
                    >
                      ✕
                    </button>
                  )}

                  {item.type === 'check' && (
                    <button
                      type="button"
                      onClick={() =>
                        previewMode &&
                        setStudentToggles((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      style={{
                        borderColor: item.color,
                        backgroundColor: toggled ? item.color : 'rgba(255,255,255,0.75)',
                        color: toggled ? '#07090D' : item.color,
                      }}
                      className="w-full h-full border-2 rounded flex items-center justify-center font-bold text-sm"
                    >
                      ✓
                    </button>
                  )}

                  {item.type === 'audio' && (
                    <button
                      type="button"
                      onClick={() => {
                        if (previewMode && item.audioUrl) {
                          new Audio(item.audioUrl).play().catch(() => {});
                        }
                      }}
                      style={{ backgroundColor: item.color }}
                      className="w-full h-full rounded px-2 text-[11px] font-mono font-bold text-slate-950 flex items-center justify-center gap-1 shadow"
                    >
                      <Volume2 className="w-3 h-3 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </div>

      {/* Right Overlay Inspector */}
      <aside className="w-[270px] bg-[#0B0E14] border-l border-[#212836] p-3 overflow-y-auto shrink-0">
        {!selectedItem ? (
          <div className="py-12 text-center text-xs text-[#647087]">
            {locale === 'uz'
              ? 'Sozlash uchun PDF ustidagi qatlamni bosing.'
              : 'Click an overlay item on the PDF sheet to configure it.'}
          </div>
        ) : (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between border-b border-[#212836] pb-2">
              <span className="text-xs font-semibold text-[#EDF1F7] uppercase font-mono">
                {selectedItem.type} LAYER
              </span>
              <button
                type="button"
                onClick={() => deleteItem(selectedItem.id)}
                className="p-1 text-[#9AA5B8] hover:text-[#EF4444] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <label className="block space-y-1">
              <span className="text-[11px] text-[#9AA5B8]">Label</span>
              <input
                value={selectedItem.label}
                onChange={(e) => updateItem(selectedItem.id, { label: e.target.value })}
                className="w-full px-2 py-1.5 text-xs bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              />
            </label>

            {selectedItem.type === 'input' && (
              <>
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#9AA5B8]">
                    {locale === 'uz' ? 'To‘g‘ri javob (Avto-baholash)' : 'Expected Answer'}
                  </span>
                  <input
                    value={selectedItem.expectedAnswer ?? ''}
                    onChange={(e) => updateItem(selectedItem.id, { expectedAnswer: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#22C55E]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#9AA5B8]">Placeholder</span>
                  <input
                    value={selectedItem.placeholder ?? ''}
                    onChange={(e) => updateItem(selectedItem.id, { placeholder: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                  />
                </label>
              </>
            )}

            {selectedItem.type === 'audio' && (
              <label className="block space-y-1">
                <span className="text-[11px] text-[#9AA5B8]">Audio MP3 URL</span>
                <input
                  value={selectedItem.audioUrl ?? ''}
                  onChange={(e) => updateItem(selectedItem.id, { audioUrl: e.target.value })}
                  className="w-full px-2 py-1.5 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
            )}

            <div className="grid grid-cols-2 gap-2">
              <label className="block space-y-1">
                <span className="text-[10px] font-mono text-[#647087]">X (%)</span>
                <input
                  type="number"
                  value={selectedItem.x}
                  onChange={(e) => updateItem(selectedItem.id, { x: Number(e.target.value) })}
                  className="w-full px-2 py-1 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[10px] font-mono text-[#647087]">Y (%)</span>
                <input
                  type="number"
                  value={selectedItem.y}
                  onChange={(e) => updateItem(selectedItem.id, { y: Number(e.target.value) })}
                  className="w-full px-2 py-1 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[10px] font-mono text-[#647087]">W (%)</span>
                <input
                  type="number"
                  value={selectedItem.width}
                  onChange={(e) => updateItem(selectedItem.id, { width: Number(e.target.value) })}
                  className="w-full px-2 py-1 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[10px] font-mono text-[#647087]">H (%)</span>
                <input
                  type="number"
                  value={selectedItem.height}
                  onChange={(e) => updateItem(selectedItem.id, { height: Number(e.target.value) })}
                  className="w-full px-2 py-1 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-[11px] text-[#9AA5B8]">Color</span>
              <input
                type="color"
                value={selectedItem.color}
                onChange={(e) => updateItem(selectedItem.id, { color: e.target.value })}
                className="w-full h-8 bg-[#10141C] border border-[#212836] rounded cursor-pointer"
              />
            </label>
          </div>
        )}
      </aside>
    </div>
  );
};
