import React, { useEffect, useRef, useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import {
  Monitor,
  Tablet,
  Smartphone,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid3X3,
  Hand,
  MousePointer2,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
} from 'lucide-react';
import { BlockInstance, Locale, PdfSheetProject, SiteTheme, ViewportDevice } from '../types/studio';
import { renderBlockHtml } from '../utils/siteCompiler';
import { t } from '../i18n/strings';

interface CanvasWorkspaceProps {
  locale: Locale;
  pageName: string;
  pageSlug: string;
  blocks: BlockInstance[];
  theme: SiteTheme;
  pdfSheet: PdfSheetProject;
  selectedBlockUid: string | null;
  isDraggingFromLib: boolean;
  onSelectBlock: (uid: string | null) => void;
  onMoveBlock: (uid: string, dir: 'up' | 'down') => void;
  onDuplicateBlock: (uid: string) => void;
  onDeleteBlock: (uid: string) => void;
}

const SortableArtboardBlock: React.FC<{
  block: BlockInstance;
  index: number;
  total: number;
  theme: SiteTheme;
  pdfSheet: PdfSheetProject;
  selected: boolean;
  onSelect: () => void;
  onMove: (dir: 'up' | 'down') => void;
  onDuplicate: () => void;
  onDelete: () => void;
}> = ({ block, index, total, theme, pdfSheet, selected, onSelect, onMove, onDuplicate, onDelete }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.uid,
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const html = renderBlockHtml(block, theme, pdfSheet);

  if (block.hidden) return null;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout="position"
      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      className={`relative group/blk transition-shadow ${
        isDragging ? 'opacity-50 z-50' : ''
      } ${
        selected
          ? 'ring-2 ring-[#00E5FF] ring-inset z-20'
          : 'hover:ring-1 hover:ring-[#00E5FF]/55 hover:ring-inset'
      }`}
    >
      {/* Floating Precision Block HUD */}
      <div
        className={`absolute top-2 left-2 right-2 z-30 flex items-center justify-between pointer-events-none transition-opacity duration-150 ${
          selected ? 'opacity-100' : 'opacity-0 group-hover/blk:opacity-100'
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-1 bg-[#07090D]/95 border border-[#00E5FF]/70 px-2 py-0.5 rounded-sm shadow-lg text-[10px] font-mono text-[#EDF1F7]">
          <button
            type="button"
            {...listeners}
            {...attributes}
            className="cursor-grab active:cursor-grabbing text-[#00E5FF] mr-0.5"
            title="Drag to reorder"
          >
            <GripVertical className="w-3 h-3" />
          </button>
          <span className="text-[#00E5FF]">{String(index + 1).padStart(2, '0')}</span>
          <span className="truncate max-w-[180px]">{block.label}</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-0.5 bg-[#07090D]/95 border border-[#2E384B] p-0.5 rounded-sm shadow-lg">
          <button
            type="button"
            disabled={index === 0}
            onClick={(e) => {
              e.stopPropagation();
              onMove('up');
            }}
            className="p-1 text-[#9AA5B8] hover:text-[#EDF1F7] disabled:opacity-30 cursor-pointer"
          >
            <ArrowUp className="w-3 h-3" />
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={(e) => {
              e.stopPropagation();
              onMove('down');
            }}
            className="p-1 text-[#9AA5B8] hover:text-[#EDF1F7] disabled:opacity-30 cursor-pointer"
          >
            <ArrowDown className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate();
            }}
            className="p-1 text-[#9AA5B8] hover:text-[#00E5FF] cursor-pointer"
          >
            <Copy className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1 text-[#9AA5B8] hover:text-[#EF4444] cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Rendered Clean Tailwind Block */}
      <div
        className="w-full"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </motion.div>
  );
};

export const CanvasWorkspace: React.FC<CanvasWorkspaceProps> = ({
  locale,
  pageName,
  pageSlug,
  blocks,
  theme,
  pdfSheet,
  selectedBlockUid,
  isDraggingFromLib,
  onSelectBlock,
  onMoveBlock,
  onDuplicateBlock,
  onDeleteBlock,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.78);
  const [pan, setPan] = useState({ x: 0, y: 24 });
  const [device, setDevice] = useState<ViewportDevice>('desktop');
  const [showGrid, setShowGrid] = useState(true);
  const [panMode, setPanMode] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0, originX: 0, originY: 0 });

  const { setNodeRef: setDropRef, isOver } = useDroppable({ id: 'canvas-artboard-drop' });

  const artboardWidth = device === 'desktop' ? 1200 : device === 'tablet' ? 768 : 390;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        setPanMode(true);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') setPanMode(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.07 : 0.07;
      setZoom((z) => Math.min(1.6, Math.max(0.3, +(z + delta).toFixed(2))));
    } else {
      setPan((p) => ({
        x: p.x - e.deltaX,
        y: p.y - e.deltaY,
      }));
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (panMode || e.button === 1) {
      e.preventDefault();
      setIsPanning(true);
      panStart.current = { x: e.clientX, y: e.clientY, originX: pan.x, originY: pan.y };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPanning) return;
    setPan({
      x: panStart.current.originX + (e.clientX - panStart.current.x),
      y: panStart.current.originY + (e.clientY - panStart.current.y),
    });
  };

  const handlePointerUp = () => {
    setIsPanning(false);
  };

  const fitToScreen = () => {
    const container = viewportRef.current;
    if (!container) return;
    const availW = container.clientWidth - 96;
    const targetZoom = Math.min(1, Math.max(0.4, +(availW / artboardWidth).toFixed(2)));
    setZoom(targetZoom);
    setPan({ x: 0, y: 24 });
  };

  const visibleRulerTicks = Array.from({ length: 16 }, (_, i) => i * 160);

  return (
    <main
      ref={viewportRef}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={() => onSelectBlock(null)}
      className={`relative flex-1 overflow-hidden select-none ${
        showGrid ? 'canvas-dot-grid' : 'bg-[#07090D]'
      } ${panMode || isPanning ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'}`}
    >
      {/* Top Architectural Coordinate Ruler */}
      <div className="absolute top-0 left-5 right-0 h-5 bg-[#0B0E14]/95 border-b border-[#212836] flex items-end overflow-hidden pointer-events-none z-20">
        {visibleRulerTicks.map((tick) => (
          <div
            key={tick}
            className="shrink-0 w-[120px] border-l border-[#2E384B] pl-1 text-[9px] font-mono text-[#647087] tabular-nums"
          >
            {Math.round((tick - pan.x) / zoom)}
          </div>
        ))}
      </div>

      {/* Left Architectural Coordinate Ruler */}
      <div className="absolute top-5 left-0 bottom-0 w-5 bg-[#0B0E14]/95 border-r border-[#212836] flex flex-col overflow-hidden pointer-events-none z-20">
        {visibleRulerTicks.map((tick) => (
          <div
            key={tick}
            className="shrink-0 h-[120px] border-t border-[#2E384B] pt-1 text-[8px] font-mono text-[#647087] [writing-mode:vertical-rl] rotate-180 tabular-nums"
          >
            {Math.round((tick - pan.y) / zoom)}
          </div>
        ))}
      </div>

      {/* Origin Corner Square */}
      <div className="absolute top-0 left-0 w-5 h-5 bg-[#0B0E14] border-r border-b border-[#212836] z-30 flex items-center justify-center">
        <span className="w-1.5 h-1.5 bg-[#00E5FF]" />
      </div>

      {/* Infinite Canvas Transform Layer */}
      <div className="w-full h-full flex justify-center pt-10 overflow-visible">
        <div
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transformOrigin: 'top center',
            width: artboardWidth,
          }}
          className="transition-transform duration-75 will-change-transform"
        >
          {/* Artboard Header Chrome */}
          <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-[#9AA5B8] px-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#00E5FF]" />
              <span className="text-[#EDF1F7] font-semibold">{pageName}</span>
              <span className="text-[#647087]">/{pageSlug}.html</span>
            </div>
            <div className="flex items-center gap-3 tabular-nums text-[#647087]">
              <span>W:{artboardWidth}px</span>
              <span>{blocks.length} {t(locale, 'blocksCount')}</span>
              <span className="uppercase">{theme.mode}</span>
            </div>
          </div>

          {/* Interactive Drop Artboard */}
          <div
            ref={setDropRef}
            className={`min-h-[740px] border transition-colors shadow-[0_28px_80px_rgba(0,0,0,0.65)] overflow-hidden ${
              theme.mode === 'dark' ? 'bg-[#0B0E14]' : 'bg-white'
            } ${
              isOver || isDraggingFromLib
                ? 'border-[#00E5FF] ring-2 ring-[#00E5FF]/25'
                : 'border-[#2E384B]'
            }`}
          >
            <SortableContext items={blocks.map((b) => b.uid)} strategy={verticalListSortingStrategy}>
              {blocks.map((blk, i) => (
                <SortableArtboardBlock
                  key={blk.uid}
                  block={blk}
                  index={i}
                  total={blocks.length}
                  theme={theme}
                  pdfSheet={pdfSheet}
                  selected={blk.uid === selectedBlockUid}
                  onSelect={() => onSelectBlock(blk.uid)}
                  onMove={(dir) => onMoveBlock(blk.uid, dir)}
                  onDuplicate={() => onDuplicateBlock(blk.uid)}
                  onDelete={() => onDeleteBlock(blk.uid)}
                />
              ))}
            </SortableContext>

            {/* Drop Signal Bar when dragging from Library */}
            {isDraggingFromLib && (
              <div className="p-4">
                <div className="h-1.5 w-full drop-signal-bar rounded-full" />
                <div className="text-center text-xs font-mono text-[#00E5FF] mt-2">
                  {locale === 'uz' ? 'Blokni shu yerga qo‘ying' : 'Drop block here'}
                </div>
              </div>
            )}

            {/* Empty State */}
            {blocks.length === 0 && (
              <div className="h-[520px] flex flex-col items-center justify-center text-center px-8">
                <div className="w-12 h-12 border border-[#2E384B] bg-[#10141C] flex items-center justify-center mb-4">
                  <Grid3X3 className="w-5 h-5 text-[#00E5FF]" />
                </div>
                <h2 className="text-base font-semibold text-[#EDF1F7]">
                  {t(locale, 'emptyCanvasTitle')}
                </h2>
                <p className="text-xs text-[#9AA5B8] mt-1.5 max-w-sm">
                  {t(locale, 'emptyCanvasDesc')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Floating Studio Telemetry & Viewport HUD */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-[#0B0E14]/95 border border-[#2E384B] px-2 py-1 rounded shadow-2xl backdrop-blur-md"
      >
        {/* Select / Hand Pan Mode */}
        <div className="flex items-center border-r border-[#212836] pr-1.5 gap-0.5">
          <button
            type="button"
            onClick={() => setPanMode(false)}
            title="Select Tool (V)"
            className={`studio-btn p-1.5 rounded cursor-pointer ${
              !panMode ? 'bg-[#00E5FF]/15 text-[#00E5FF]' : 'text-[#9AA5B8] hover:text-[#EDF1F7]'
            }`}
          >
            <MousePointer2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPanMode(true)}
            title="Pan Infinite Canvas (Space + Drag)"
            className={`studio-btn p-1.5 rounded cursor-pointer ${
              panMode ? 'bg-[#00E5FF]/15 text-[#00E5FF]' : 'text-[#9AA5B8] hover:text-[#EDF1F7]'
            }`}
          >
            <Hand className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Viewport Breakpoints */}
        <div className="flex items-center border-r border-[#212836] pr-1.5 gap-0.5">
          {(
            [
              { id: 'desktop', icon: <Monitor className="w-3.5 h-3.5" />, label: '1200px' },
              { id: 'tablet', icon: <Tablet className="w-3.5 h-3.5" />, label: '768px' },
              { id: 'mobile', icon: <Smartphone className="w-3.5 h-3.5" />, label: '390px' },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDevice(d.id)}
              title={d.label}
              className={`studio-btn p-1.5 rounded cursor-pointer ${
                device === d.id
                  ? 'bg-[#EDF1F7] text-[#07090D]'
                  : 'text-[#9AA5B8] hover:text-[#EDF1F7]'
              }`}
            >
              {d.icon}
            </button>
          ))}
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-0.5 border-r border-[#212836] pr-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.3, +(z - 0.1).toFixed(2)))}
            className="studio-btn p-1 text-[#9AA5B8] hover:text-[#EDF1F7] cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 24 });
            }}
            className="px-1.5 text-[11px] font-mono text-[#EDF1F7] tabular-nums hover:text-[#00E5FF] cursor-pointer"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))}
            className="studio-btn p-1 text-[#9AA5B8] hover:text-[#EDF1F7] cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={fitToScreen}
            title={t(locale, 'zoomFit')}
            className="studio-btn p-1 text-[#9AA5B8] hover:text-[#EDF1F7] cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Grid Toggle + Coordinates */}
        <button
          type="button"
          onClick={() => setShowGrid((g) => !g)}
          title={t(locale, 'gridToggle')}
          className={`studio-btn p-1.5 rounded cursor-pointer ${
            showGrid ? 'text-[#00E5FF]' : 'text-[#647087] hover:text-[#9AA5B8]'
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5" />
        </button>

        <span className="hidden md:inline text-[10px] font-mono text-[#647087] px-1.5 tabular-nums">
          X:{Math.round(pan.x)} Y:{Math.round(pan.y)}
        </span>
      </div>
    </main>
  );
};
