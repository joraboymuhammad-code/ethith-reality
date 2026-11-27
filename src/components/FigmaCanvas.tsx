import React, { useEffect, useRef, useState } from 'react';
import {
  Monitor,
  Tablet,
  Smartphone,
  MousePointer2,
  Hand,
  Square,
  Type,
  Image as ImageIcon,
  MessageSquarePlus,
  LayoutTemplate,
  RectangleHorizontal,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid3X3,
  Eye,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
  Check,
  ChevronRight,
} from 'lucide-react';
import {
  CanvasComment,
  CanvasNode,
  CanvasTool,
  Locale,
  SiteTheme,
  ViewportDevice,
} from '../types/studio';
import { createPrimitiveNode } from '../data/openSourceLibrary';
import { elementStyleToReact, findNodePath } from '../utils/nodeTree';

interface FigmaCanvasProps {
  locale: Locale;
  pageId: string;
  pageName: string;
  pageSlug: string;
  nodes: CanvasNode[];
  theme: SiteTheme;
  comments: CanvasComment[];
  selectedNodeId: string | null;
  authorName: string;
  onSelectNode: (id: string | null) => void;
  onInlineTextChange: (id: string, text: string) => void;
  onMoveNode: (id: string, dir: 'up' | 'down') => void;
  onDuplicateNode: (id: string) => void;
  onDeleteNode: (id: string) => void;
  onInsertNode: (node: CanvasNode, insideSelected?: boolean) => void;
  onAddComment: (x: number, y: number, text: string) => void;
  onResolveComment: (id: string) => void;
}

const TEXT_EDITABLE_TAGS = new Set(['h1', 'h2', 'h3', 'p', 'span', 'a', 'button']);

const InteractiveNodeView: React.FC<{
  node: CanvasNode;
  selectedId: string | null;
  editingId: string | null;
  previewMode: boolean;
  onSelect: (id: string) => void;
  onStartEdit: (id: string) => void;
  onCommitEdit: (id: string, text: string) => void;
  onMove: (id: string, dir: 'up' | 'down') => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}> = ({
  node,
  selectedId,
  editingId,
  previewMode,
  onSelect,
  onStartEdit,
  onCommitEdit,
  onMove,
  onDuplicate,
  onDelete,
}) => {
  if (node.hidden) return null;

  const isSelected = !previewMode && node.id === selectedId;
  const isEditing = !previewMode && node.id === editingId;
  const style = elementStyleToReact(node.style);
  const canEditText = TEXT_EDITABLE_TAGS.has(node.tag) && (!node.children || node.children.length === 0);

  const selectionOutline: React.CSSProperties = previewMode
    ? {}
    : {
        outline: isSelected ? '2px solid #00E5FF' : undefined,
        outlineOffset: isSelected ? '-1px' : undefined,
        position: style.position ?? 'relative',
      };

  const handleClick = (e: React.MouseEvent) => {
    if (previewMode) return;
    e.stopPropagation();
    if (node.tag === 'a') e.preventDefault();
    onSelect(node.id);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (previewMode || !canEditText) return;
    e.stopPropagation();
    onStartEdit(node.id);
  };

  const overlayBadge = isSelected && (
    <div
      contentEditable={false}
      onClick={(e) => e.stopPropagation()}
      className="absolute -top-6 left-0 z-40 flex items-center gap-1 bg-[#00E5FF] text-[#07090D] px-1.5 py-0.5 rounded-t-sm text-[10px] font-mono font-bold shadow-lg whitespace-nowrap select-none"
    >
      <span>{node.tag.toUpperCase()}</span>
      <span className="font-sans font-semibold max-w-[130px] truncate">{node.name}</span>
      <span className="mx-0.5 opacity-40">|</span>
      <button type="button" onClick={() => onMove(node.id, 'up')} className="hover:opacity-60 cursor-pointer" title="Move Up">
        <ArrowUp className="w-3 h-3" />
      </button>
      <button type="button" onClick={() => onMove(node.id, 'down')} className="hover:opacity-60 cursor-pointer" title="Move Down">
        <ArrowDown className="w-3 h-3" />
      </button>
      <button type="button" onClick={() => onDuplicate(node.id)} className="hover:opacity-60 cursor-pointer" title="Duplicate">
        <Copy className="w-3 h-3" />
      </button>
      <button type="button" onClick={() => onDelete(node.id)} className="hover:opacity-60 cursor-pointer" title="Delete">
        <Trash2 className="w-3 h-3" />
      </button>
    </div>
  );

  if (node.tag === 'img') {
    return (
      <div
        onClick={handleClick}
        style={{ position: 'relative', width: style.width ?? '100%' }}
        className={!previewMode && !isSelected ? 'hover:outline hover:outline-1 hover:outline-[#00E5FF]/60' : ''}
      >
        {overlayBadge}
        <img
          src={node.src}
          alt={node.alt || node.name}
          style={{ ...style, objectFit: 'cover', display: 'block', ...selectionOutline }}
        />
      </div>
    );
  }

  if (node.tag === 'input' || node.tag === 'textarea') {
    const Field = node.tag;
    return (
      <div onClick={handleClick} style={{ position: 'relative' }}>
        {overlayBadge}
        <Field
          readOnly={!previewMode}
          placeholder={node.placeholder}
          style={{ ...style, ...selectionOutline }}
          className={!previewMode && !isSelected ? 'hover:outline hover:outline-1 hover:outline-[#00E5FF]/60' : ''}
        />
      </div>
    );
  }

  if (node.tag === 'audio') {
    return (
      <div onClick={handleClick} style={{ position: 'relative', ...selectionOutline }}>
        {overlayBadge}
        <audio controls preload="none" style={{ width: '100%' }}>
          <source src={node.src} type="audio/mpeg" />
        </audio>
      </div>
    );
  }

  const Tag = node.tag as keyof React.JSX.IntrinsicElements;

  return (
    <Tag
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      style={{ ...style, ...selectionOutline }}
      className={`${node.className ?? ''} ${
        !previewMode && !isSelected ? 'hover:outline hover:outline-1 hover:outline-[#00E5FF]/55' : ''
      }`}
    >
      {overlayBadge}
      {isEditing ? (
        <span
          contentEditable
          suppressContentEditableWarning
          autoFocus
          onBlur={(e) => onCommitEdit(node.id, e.currentTarget.textContent ?? '')}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              onCommitEdit(node.id, e.currentTarget.textContent ?? '');
            }
          }}
          className="outline-none bg-[#00E5FF]/15 px-1 rounded-xs inline-block min-w-[20px]"
        >
          {node.text}
        </span>
      ) : node.children && node.children.length > 0 ? (
        node.children.map((ch) => (
          <InteractiveNodeView
            key={ch.id}
            node={ch}
            selectedId={selectedId}
            editingId={editingId}
            previewMode={previewMode}
            onSelect={onSelect}
            onStartEdit={onStartEdit}
            onCommitEdit={onCommitEdit}
            onMove={onMove}
            onDuplicate={onDuplicate}
            onDelete={onDelete}
          />
        ))
      ) : (
        node.text
      )}
    </Tag>
  );
};

export const FigmaCanvas: React.FC<FigmaCanvasProps> = ({
  locale,
  pageId,
  pageName,
  pageSlug,
  nodes,
  theme,
  comments,
  selectedNodeId,
  onSelectNode,
  onInlineTextChange,
  onMoveNode,
  onDuplicateNode,
  onDeleteNode,
  onInsertNode,
  onAddComment,
  onResolveComment,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const artboardRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.58);
  const [pan, setPan] = useState({ x: 0, y: 16 });
  const [device, setDevice] = useState<ViewportDevice>('desktop');
  const [tool, setTool] = useState<CanvasTool>('select');
  const [showGrid, setShowGrid] = useState(true);
  const [showComments, setShowComments] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [pendingComment, setPendingComment] = useState<{ x: number; y: number } | null>(null);
  const [commentDraft, setCommentDraft] = useState('');
  const panOrigin = useRef({ x: 0, y: 0, ox: 0, oy: 0 });

  const artboardWidth =
    device === 'desktop' ? 1240 : device === 'tablet' ? 991 : device === 'mobile-l' ? 767 : 390;

  // Auto-fit zoom cleanly to available center canvas width on mount and device switch
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const avail = Math.max(320, el.clientWidth - 64);
    const computed = Math.min(0.95, Math.max(0.28, +(avail / artboardWidth).toFixed(2)));
    setZoom(computed);
    setPan({ x: 0, y: 16 });
  }, [artboardWidth]);

  const pageComments = comments.filter((c) => c.pageId === pageId && !c.resolved);
  const breadcrumbPath = findNodePath(nodes, selectedNodeId);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA' || (document.activeElement as HTMLElement)?.isContentEditable) {
        return;
      }
      if (e.altKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setPreviewMode((v) => !v);
      } else if (e.code === 'Space') {
        setTool('pan');
      } else if (e.key.toLowerCase() === 'v') {
        setTool('select');
      } else if (e.key.toLowerCase() === 'h') {
        setTool('pan');
      } else if (e.key.toLowerCase() === 'c') {
        setTool('comment');
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') setTool('select');
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const d = e.deltaY > 0 ? -0.07 : 0.07;
      setZoom((z) => Math.min(1.6, Math.max(0.3, +(z + d).toFixed(2))));
    } else {
      setPan((p) => ({ x: p.x - e.deltaX, y: p.y - e.deltaY }));
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (tool === 'pan' || e.button === 1) {
      e.preventDefault();
      setIsPanning(true);
      panOrigin.current = { x: e.clientX, y: e.clientY, ox: pan.x, oy: pan.y };
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPanning) return;
    setPan({
      x: panOrigin.current.ox + (e.clientX - panOrigin.current.x),
      y: panOrigin.current.oy + (e.clientY - panOrigin.current.y),
    });
  };

  const handleArtboardClick = (e: React.MouseEvent) => {
    if (tool === 'comment' && artboardRef.current) {
      const rect = artboardRef.current.getBoundingClientRect();
      const x = Math.round((e.clientX - rect.left) / zoom);
      const y = Math.round((e.clientY - rect.top) / zoom);
      setPendingComment({ x, y });
      setCommentDraft('');
      return;
    }
    if (tool === 'section') {
      onInsertNode(createPrimitiveNode('section'), false);
      setTool('select');
      return;
    }
    if (tool === 'box') {
      onInsertNode(createPrimitiveNode('container'), Boolean(selectedNodeId));
      setTool('select');
      return;
    }
    if (tool === 'text') {
      onInsertNode(createPrimitiveNode('heading'), Boolean(selectedNodeId));
      setTool('select');
      return;
    }
    if (tool === 'button') {
      onInsertNode(createPrimitiveNode('button'), Boolean(selectedNodeId));
      setTool('select');
      return;
    }
    if (tool === 'image') {
      onInsertNode(createPrimitiveNode('image'), Boolean(selectedNodeId));
      setTool('select');
      return;
    }
  };

  const fitCanvas = () => {
    const el = viewportRef.current;
    if (!el) return;
    const avail = el.clientWidth - 96;
    setZoom(Math.min(1, Math.max(0.35, +(avail / artboardWidth).toFixed(2))));
    setPan({ x: 0, y: 20 });
  };

  const rulerTicks = Array.from({ length: 16 }, (_, i) => i * 160);

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#07090D]">
      {/* Webflow-Style Top Breakpoints & Canvas Controls Bar */}
      <div className="h-9 bg-[#0B0E14] border-b border-[#212836] px-2.5 flex items-center justify-between gap-2 shrink-0 select-none z-30 overflow-hidden">
        <div className="hidden xl:flex items-center gap-1.5 text-[11px] font-mono text-[#9AA5B8] min-w-0 truncate">
          <span className="text-[#EDF1F7] font-semibold truncate">{pageName}</span>
          <span className="text-[#647087]">/{pageSlug}.html</span>
        </div>

        {/* Exact Webflow Breakpoint Switcher */}
        <div className="flex items-center gap-0.5 bg-[#07090D] border border-[#212836] p-0.5 rounded shrink-0">
          {(
            [
              { id: 'desktop', icon: <Monitor className="w-3.5 h-3.5" />, label: 'Desktop 1240px' },
              { id: 'tablet', icon: <Tablet className="w-3.5 h-3.5" />, label: 'Tablet 991px' },
              { id: 'mobile-l', icon: <Smartphone className="w-3.5 h-3.5 rotate-90" />, label: 'Mobile L 767px' },
              { id: 'mobile', icon: <Smartphone className="w-3.5 h-3.5" />, label: 'Mobile 390px' },
            ] as const
          ).map((bp) => (
            <button
              key={bp.id}
              type="button"
              onClick={() => setDevice(bp.id)}
              title={bp.label}
              className={`studio-btn px-1.5 py-1 rounded-sm cursor-pointer ${
                device === bp.id
                  ? 'bg-[#EDF1F7] text-[#07090D]'
                  : 'text-[#9AA5B8] hover:text-white'
              }`}
            >
              {bp.icon}
            </button>
          ))}
          <span className="px-1.5 text-[10px] font-mono text-[#647087] tabular-nums border-l border-[#212836]">
            {artboardWidth}px
          </span>
        </div>

        {/* Preview & Comments */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className={`studio-btn px-2 py-1 text-[10px] font-mono rounded border cursor-pointer whitespace-nowrap ${
              showComments
                ? 'bg-[#F59E0B]/15 border-[#F59E0B]/60 text-[#F59E0B]'
                : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
            }`}
          >
            {pageComments.length} Cmt
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode((v) => !v)}
            title="Toggle Interactive Preview (Alt+P)"
            className={`studio-btn flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border cursor-pointer whitespace-nowrap ${
              previewMode
                ? 'bg-[#22C55E] border-[#22C55E] text-[#07090D] font-semibold'
                : 'bg-[#10141C] border-[#212836] text-[#EDF1F7] hover:border-[#00E5FF]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{previewMode ? (locale === 'uz' ? 'Tahrir' : 'Exit') : 'Preview'}</span>
          </button>
        </div>
      </div>

      {/* Main Infinite Canvas Viewport */}
      <main
        ref={viewportRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setIsPanning(false)}
        onClick={() => {
          setEditingId(null);
          if (tool === 'select') onSelectNode(null);
        }}
        className={`relative flex-1 overflow-hidden ${
          showGrid ? 'canvas-dot-grid' : 'bg-[#07090D]'
        } ${
          tool === 'pan' || isPanning
            ? 'cursor-grab active:cursor-grabbing'
            : tool === 'comment'
              ? 'cursor-crosshair'
              : 'cursor-default'
        }`}
      >
        {/* Top Ruler */}
        <div className="absolute top-0 left-5 right-0 h-5 bg-[#0B0E14]/95 border-b border-[#212836] flex items-end overflow-hidden pointer-events-none z-20">
          {rulerTicks.map((tk) => (
            <div
              key={tk}
              className="shrink-0 w-[120px] border-l border-[#2E384B] pl-1 text-[9px] font-mono text-[#647087] tabular-nums"
            >
              {Math.round((tk - pan.x) / zoom)}
            </div>
          ))}
        </div>

        {/* Left Ruler */}
        <div className="absolute top-5 left-0 bottom-0 w-5 bg-[#0B0E14]/95 border-r border-[#212836] flex flex-col overflow-hidden pointer-events-none z-20">
          {rulerTicks.map((tk) => (
            <div
              key={tk}
              className="shrink-0 h-[120px] border-t border-[#2E384B] pt-1 text-[8px] font-mono text-[#647087] [writing-mode:vertical-rl] rotate-180 tabular-nums"
            >
              {Math.round((tk - pan.y) / zoom)}
            </div>
          ))}
        </div>

        <div className="absolute top-0 left-0 w-5 h-5 bg-[#0B0E14] border-r border-b border-[#212836] z-30 flex items-center justify-center">
          <span className="w-1.5 h-1.5 bg-[#00E5FF]" />
        </div>

        {/* Transformable Infinite Canvas Stage */}
        <div className="w-full h-full flex justify-center pt-10 overflow-visible">
          <div
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transformOrigin: 'top center',
              width: artboardWidth,
            }}
            className="will-change-transform"
          >
            {/* Actual Editable Artboard */}
            <div
              ref={artboardRef}
              onClick={handleArtboardClick}
              className={`relative min-h-[780px] border border-[#2E384B] shadow-[0_32px_90px_rgba(0,0,0,0.7)] ${
                theme.mode === 'dark' ? 'bg-[#0A0D14]' : 'bg-white'
              }`}
            >
              {nodes.map((node) => (
                <InteractiveNodeView
                  key={node.id}
                  node={node}
                  selectedId={selectedNodeId}
                  editingId={editingId}
                  previewMode={previewMode}
                  onSelect={(id) => {
                    if (tool === 'select') onSelectNode(id);
                  }}
                  onStartEdit={(id) => setEditingId(id)}
                  onCommitEdit={(id, txt) => {
                    onInlineTextChange(id, txt);
                    setEditingId(null);
                  }}
                  onMove={onMoveNode}
                  onDuplicate={onDuplicateNode}
                  onDelete={onDeleteNode}
                />
              ))}

              {/* Canvas Collaborative Comment Pins (Figma / Webflow C tool) */}
              {showComments &&
                pageComments.map((cmt) => (
                  <div
                    key={cmt.id}
                    onClick={(e) => e.stopPropagation()}
                    style={{ left: cmt.x, top: cmt.y }}
                    className="group/cmt absolute z-40 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#F59E0B] text-[#07090D] font-mono text-[11px] font-bold flex items-center justify-center shadow-lg border-2 border-[#07090D] cursor-pointer">
                      {cmt.author[0]?.toUpperCase() || 'M'}
                    </div>
                    <div className="hidden group-hover/cmt:block absolute left-7 top-0 w-60 bg-[#0B0E14] border border-[#2E384B] rounded p-2.5 shadow-2xl text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-[#EDF1F7]">{cmt.author}</span>
                        <button
                          type="button"
                          onClick={() => onResolveComment(cmt.id)}
                          className="text-[10px] font-mono text-[#22C55E] flex items-center gap-0.5 hover:underline cursor-pointer"
                        >
                          <Check className="w-3 h-3" /> Resolve
                        </button>
                      </div>
                      <p className="text-[#9AA5B8] leading-snug">{cmt.text}</p>
                    </div>
                  </div>
                ))}

              {/* Pending Comment Input Box */}
              {pendingComment && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  style={{ left: pendingComment.x, top: pendingComment.y }}
                  className="absolute z-50 w-64 bg-[#0B0E14] border border-[#00E5FF] rounded p-2.5 shadow-2xl space-y-2"
                >
                  <textarea
                    autoFocus
                    rows={2}
                    value={commentDraft}
                    onChange={(e) => setCommentDraft(e.target.value)}
                    placeholder={locale === 'uz' ? 'Izoh qoldiring...' : 'Write a canvas comment...'}
                    className="w-full p-2 text-xs bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7] focus:outline-none"
                  />
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPendingComment(null)}
                      className="px-2 py-1 text-[11px] text-[#9AA5B8] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (commentDraft.trim()) {
                          onAddComment(pendingComment.x, pendingComment.y, commentDraft.trim());
                        }
                        setPendingComment(null);
                        setTool('select');
                      }}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-[#00E5FF] text-[#07090D] rounded cursor-pointer"
                    >
                      Post
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Figma-Style Floating Bottom Application Tool Dock */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-0.5 bg-[#0B0E14]/95 border border-[#2E384B] px-1.5 py-1 rounded-md shadow-2xl backdrop-blur-md select-none max-w-[calc(100%-28px)] overflow-x-auto"
        >
          {(
            [
              { id: 'select', icon: <MousePointer2 className="w-3.5 h-3.5" />, tip: 'Select / Move (V)' },
              { id: 'pan', icon: <Hand className="w-3.5 h-3.5" />, tip: 'Hand Pan (H / Space)' },
              { id: 'section', icon: <LayoutTemplate className="w-3.5 h-3.5" />, tip: 'Add Section Frame (F)' },
              { id: 'box', icon: <Square className="w-3.5 h-3.5" />, tip: 'Add Flex Box (R)' },
              { id: 'text', icon: <Type className="w-3.5 h-3.5" />, tip: 'Add Heading Text (T)' },
              { id: 'button', icon: <RectangleHorizontal className="w-3.5 h-3.5" />, tip: 'Add Button (B)' },
              { id: 'image', icon: <ImageIcon className="w-3.5 h-3.5" />, tip: 'Add Image (I)' },
              { id: 'comment', icon: <MessageSquarePlus className="w-3.5 h-3.5" />, tip: 'Pin Comment (C)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTool(item.id)}
              title={item.tip}
              className={`studio-btn p-1 rounded cursor-pointer shrink-0 ${
                tool === item.id
                  ? 'bg-[#00E5FF] text-[#07090D]'
                  : 'text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26]'
              }`}
            >
              {item.icon}
            </button>
          ))}

          <div className="h-4 w-px bg-[#212836] mx-0.5 shrink-0" />

          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.3, +(z - 0.1).toFixed(2)))}
            className="studio-btn p-1 text-[#9AA5B8] hover:text-white cursor-pointer shrink-0"
          >
            <ZoomOut className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 20 });
            }}
            className="px-1 text-[10px] font-mono text-[#EDF1F7] tabular-nums cursor-pointer shrink-0"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))}
            className="studio-btn p-1 text-[#9AA5B8] hover:text-white cursor-pointer shrink-0"
          >
            <ZoomIn className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={fitCanvas}
            title="Fit to screen"
            className="studio-btn p-1 text-[#9AA5B8] hover:text-white cursor-pointer shrink-0"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            title="Toggle Grid"
            className={`studio-btn p-1 rounded cursor-pointer shrink-0 ${showGrid ? 'text-[#00E5FF]' : 'text-[#647087]'}`}
          >
            <Grid3X3 className="w-3 h-3" />
          </button>
        </div>
      </main>

      {/* Webflow Bottom DOM Breadcrumb Bar */}
      <div className="h-7 bg-[#0B0E14] border-t border-[#212836] px-3 flex items-center justify-between text-[11px] font-mono text-[#9AA5B8] shrink-0 select-none overflow-hidden whitespace-nowrap">
        <div className="flex items-center gap-1 overflow-x-auto min-w-0">
          <button
            type="button"
            onClick={() => onSelectNode(null)}
            className="hover:text-white cursor-pointer"
          >
            Body
          </button>
          {breadcrumbPath.map((node) => (
            <React.Fragment key={node.id}>
              <ChevronRight className="w-3 h-3 text-[#647087] shrink-0" />
              <button
                type="button"
                onClick={() => onSelectNode(node.id)}
                className={`px-1 rounded cursor-pointer ${
                  node.id === selectedNodeId ? 'bg-[#00E5FF]/15 text-[#00E5FF]' : 'hover:text-white'
                }`}
              >
                {node.name}
              </button>
            </React.Fragment>
          ))}
        </div>
        <span className="hidden xl:inline text-[10px] text-[#647087]">
          {locale === 'uz'
            ? 'Matnni tahrirlash: 2x bosing · Pan: Space + sudrang'
            : 'Double-click text to edit inline · Space + Drag to pan'}
        </span>
      </div>
    </div>
  );
};
