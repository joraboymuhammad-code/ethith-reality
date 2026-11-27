import React, { useState } from 'react';
import {
  PlusSquare,
  ListTree,
  FileStack,
  Library,
  SlidersHorizontal,
  Image as ImageIcon,
  ShieldAlert,
  ChevronRight,
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  Trash2,
  FilePlus2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  CanvasNode,
  LeftRailPanel,
  Locale,
  SitePage,
  SiteTheme,
} from '../types/studio';
import { createPrimitiveNode, PARAMETRIC_COMBINATIONS_LABEL } from '../data/openSourceLibrary';
import { countAllNodes } from '../utils/nodeTree';

interface WebflowLeftRailProps {
  locale: Locale;
  activePanel: LeftRailPanel;
  pages: SitePage[];
  activePage: SitePage;
  theme: SiteTheme;
  selectedNodeId: string | null;
  onChangePanel: (panel: LeftRailPanel) => void;
  onOpenLibraryModal: () => void;
  onInsertNode: (node: CanvasNode, insideSelected?: boolean) => void;
  onSelectNode: (id: string) => void;
  onToggleHideNode: (id: string) => void;
  onDeleteNode: (id: string) => void;
  onSelectPage: (id: string) => void;
  onAddPage: () => void;
  onDeletePage: (id: string) => void;
  onUpdatePageMeta: (id: string, patch: Partial<SitePage>) => void;
  onUpdateTheme: (patch: Partial<SiteTheme>) => void;
}

const CURATED_ASSETS = [
  { name: 'Cyber Analytics', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Code Architecture', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Esports Arena', url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Studio Monitor', url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Abstract 3D', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Audio Studio', url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80' },
];

const NavigatorTreeItem: React.FC<{
  node: CanvasNode;
  depth: number;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onToggleHide: (id: string) => void;
  onDelete: (id: string) => void;
}> = ({ node, depth, selectedId, onSelect, onToggleHide, onDelete }) => {
  const [expanded, setExpanded] = useState(depth < 2);
  const hasKids = Boolean(node.children && node.children.length > 0);
  const selected = node.id === selectedId;

  return (
    <div>
      <div
        onClick={() => onSelect(node.id)}
        style={{ paddingLeft: `${8 + depth * 12}px` }}
        className={`group flex items-center justify-between pr-1.5 py-1 text-[11px] rounded-sm cursor-pointer ${
          selected
            ? 'bg-[#00E5FF]/15 text-[#EDF1F7] border border-[#00E5FF]/60'
            : 'text-[#9AA5B8] hover:bg-[#151B26] border border-transparent'
        }`}
      >
        <div className="flex items-center gap-1 min-w-0">
          {hasKids ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((v) => !v);
              }}
              className="p-0.5 text-[#647087] hover:text-white"
            >
              {expanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
            </button>
          ) : (
            <span className="w-4 shrink-0" />
          )}
          <span className="text-[9px] font-mono uppercase px-1 py-0.2 bg-[#10141C] border border-[#212836] text-[#00E5FF] rounded-sm shrink-0">
            {node.tag}
          </span>
          <span className={`truncate ml-1 ${node.hidden ? 'line-through opacity-45' : ''}`}>
            {node.name}
          </span>
          {node.locked && <Lock className="w-2.5 h-2.5 text-[#F59E0B] shrink-0" />}
        </div>

        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleHide(node.id);
            }}
            className="p-0.5 hover:text-white"
          >
            {node.hidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(node.id);
            }}
            className="p-0.5 hover:text-[#EF4444]"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {hasKids && expanded && (
        <div>
          {node.children!.map((child) => (
            <NavigatorTreeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
              onToggleHide={onToggleHide}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const WebflowLeftRail: React.FC<WebflowLeftRailProps> = ({
  locale,
  activePanel,
  pages,
  activePage,
  theme,
  selectedNodeId,
  onChangePanel,
  onOpenLibraryModal,
  onInsertNode,
  onSelectNode,
  onToggleHideNode,
  onDeleteNode,
  onSelectPage,
  onAddPage,
  onDeletePage,
  onUpdatePageMeta,
  onUpdateTheme,
}) => {
  const railButtons: { id: Exclude<LeftRailPanel, null>; icon: React.ReactNode; title: string; keyHint: string }[] = [
    { id: 'add', icon: <PlusSquare className="w-4 h-4" />, title: locale === 'uz' ? 'Element qo‘shish' : 'Add Elements', keyHint: 'A' },
    { id: 'navigator', icon: <ListTree className="w-4 h-4" />, title: 'Navigator (DOM)', keyHint: 'Z' },
    { id: 'pages', icon: <FileStack className="w-4 h-4" />, title: locale === 'uz' ? 'Sahifalar' : 'Pages', keyHint: 'P' },
    { id: 'libraries', icon: <Library className="w-4 h-4" />, title: '100,000+ Blocks Library', keyHint: 'L' },
    { id: 'variables', icon: <SlidersHorizontal className="w-4 h-4" />, title: locale === 'uz' ? 'O‘zgaruvchilar (Tokens)' : 'Variables', keyHint: 'V' },
    { id: 'assets', icon: <ImageIcon className="w-4 h-4" />, title: locale === 'uz' ? 'Media / Rasmlar' : 'Assets', keyHint: 'J' },
    { id: 'audits', icon: <ShieldAlert className="w-4 h-4" />, title: locale === 'uz' ? 'Sayt Auditi' : 'Audits', keyHint: 'U' },
  ];

  // Live Webflow-style DOM audit
  const auditIssues = (() => {
    const issues: { level: 'warn' | 'ok'; msg: string }[] = [];
    const walk = (nodes: CanvasNode[]) => {
      for (const n of nodes) {
        if (n.tag === 'img' && (!n.alt || n.alt.trim().length === 0)) {
          issues.push({ level: 'warn', msg: `Image "${n.name}" missing alt text` });
        }
        if (n.children) walk(n.children);
      }
    };
    walk(activePage.nodes);
    if (!activePage.title.trim()) issues.push({ level: 'warn', msg: 'Page SEO <title> is empty' });
    if (issues.length === 0) {
      issues.push({
        level: 'ok',
        msg: locale === 'uz'
          ? `Barcha ${countAllNodes(activePage.nodes)} ta element toza va nashrga tayyor!`
          : `All ${countAllNodes(activePage.nodes)} DOM nodes passed accessibility & SEO checks.`,
      });
    }
    return issues;
  })();

  const handleToggleRail = (id: Exclude<LeftRailPanel, null>) => {
    if (id === 'libraries') {
      onOpenLibraryModal();
      return;
    }
    onChangePanel(activePanel === id ? null : id);
  };

  return (
    <div className="flex shrink-0 z-20 select-none">
      {/* Slim 44px Webflow Designer Rail */}
      <div className="w-11 bg-[#07090D] border-r border-[#212836] flex flex-col items-center py-2 gap-1">
        {railButtons.map((btn) => {
          const active = activePanel === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => handleToggleRail(btn.id)}
              title={`${btn.title} (${btn.keyHint})`}
              className={`studio-btn w-8 h-8 rounded flex items-center justify-center relative cursor-pointer ${
                active
                  ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/60'
                  : btn.id === 'libraries'
                    ? 'text-[#00E5FF] hover:bg-[#151B26]'
                    : 'text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26]'
              }`}
            >
              {btn.icon}
            </button>
          );
        })}
      </div>

      {/* Expandable Docked Drawer (268px) */}
      {activePanel && activePanel !== 'libraries' && (
        <aside className="w-[268px] bg-[#0B0E14] border-r border-[#212836] flex flex-col min-h-0">
          {/* PANEL: ADD ELEMENTS */}
          {activePanel === 'add' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#EDF1F7]">
                  {locale === 'uz' ? 'Elementlar qo‘shish' : 'Add Elements'}
                </span>
                <span className="text-[10px] font-mono text-[#647087]">KEY: A</span>
              </div>

              {/* Big CTA to 276,480+ Open-Source Library */}
              <button
                type="button"
                onClick={onOpenLibraryModal}
                className="studio-btn w-full p-3 bg-[#10141C] hover:bg-[#151B26] border border-[#00E5FF]/60 rounded text-left space-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[#00E5FF]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{PARAMETRIC_COMBINATIONS_LABEL} Blocks</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#647087]">L</span>
                </div>
                <p className="text-[11px] text-[#9AA5B8]">
                  Shadcn, Flowbite, Meraki, Tailblocks, HyperUI, DaisyUI, HTMLRev, EdTech
                </p>
              </button>

              <div className="space-y-2">
                <div className="text-[10px] font-mono uppercase text-[#647087]">LAYOUT STRUCTURE</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      ['section', 'Section'],
                      ['container', 'Flex Box'],
                      ['grid2', '2-Col Grid'],
                      ['grid3', '3-Col Grid'],
                    ] as const
                  ).map(([kind, label]) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => onInsertNode(createPrimitiveNode(kind), false)}
                      className="studio-btn px-2.5 py-2 bg-[#10141C] hover:bg-[#151B26] border border-[#212836] hover:border-[#00E5FF]/60 rounded text-xs text-[#EDF1F7] text-left cursor-pointer"
                    >
                      + {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-mono uppercase text-[#647087]">
                  TYPOGRAPHY &amp; UI ({selectedNodeId ? 'Tanlangan ichiga' : 'Sahifaga'})
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      ['heading', 'Heading H2'],
                      ['paragraph', 'Paragraph'],
                      ['button', 'Button'],
                      ['badge', 'Badge'],
                      ['image', 'Image'],
                      ['input', 'Input Field'],
                      ['audio', 'Audio Player'],
                    ] as const
                  ).map(([kind, label]) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => onInsertNode(createPrimitiveNode(kind), Boolean(selectedNodeId))}
                      className="studio-btn px-2.5 py-2 bg-[#10141C] hover:bg-[#151B26] border border-[#212836] hover:border-[#00E5FF]/60 rounded text-xs text-[#EDF1F7] text-left cursor-pointer"
                    >
                      + {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PANEL: NAVIGATOR DOM TREE */}
          {activePanel === 'navigator' && (
            <div className="flex-1 flex flex-col min-h-0">
              <div className="p-3 border-b border-[#212836] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#EDF1F7]">Navigator (DOM Tree)</span>
                <span className="text-[10px] font-mono text-[#647087] tabular-nums">
                  {countAllNodes(activePage.nodes)} nodes
                </span>
              </div>
              <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
                {activePage.nodes.map((node) => (
                  <NavigatorTreeItem
                    key={node.id}
                    node={node}
                    depth={0}
                    selectedId={selectedNodeId}
                    onSelect={onSelectNode}
                    onToggleHide={onToggleHideNode}
                    onDelete={onDeleteNode}
                  />
                ))}
              </div>
            </div>
          )}

          {/* PANEL: PAGES */}
          {activePanel === 'pages' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#EDF1F7]">
                  {locale === 'uz' ? 'Sahifalar' : 'Site Pages'}
                </span>
                <button
                  type="button"
                  onClick={onAddPage}
                  className="studio-btn flex items-center gap-1 text-[11px] font-semibold text-[#00E5FF] cursor-pointer"
                >
                  <FilePlus2 className="w-3.5 h-3.5" />
                  <span>+ Page</span>
                </button>
              </div>
              <div className="space-y-1">
                {pages.map((pg) => (
                  <div
                    key={pg.id}
                    onClick={() => onSelectPage(pg.id)}
                    className={`flex items-center justify-between px-2.5 py-2 rounded text-xs cursor-pointer border ${
                      pg.id === activePage.id
                        ? 'bg-[#151B26] border-[#00E5FF]/60 text-[#EDF1F7]'
                        : 'border-transparent text-[#9AA5B8] hover:bg-[#10141C]'
                    }`}
                  >
                    <div className="truncate">
                      <span className="font-medium">{pg.name}</span>
                      <span className="ml-1.5 text-[10px] font-mono text-[#647087]">/{pg.slug}</span>
                    </div>
                    {pages.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeletePage(pg.id);
                        }}
                        className="p-0.5 text-[#647087] hover:text-[#EF4444]"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Active Page SEO Settings */}
              <div className="border-t border-[#212836] pt-3 space-y-2.5">
                <div className="text-[10px] font-mono uppercase text-[#647087]">PAGE SEO SETTINGS</div>
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#9AA5B8]">Page Title</span>
                  <input
                    value={activePage.title}
                    onChange={(e) => onUpdatePageMeta(activePage.id, { title: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#9AA5B8]">Slug</span>
                  <input
                    value={activePage.slug}
                    onChange={(e) => onUpdatePageMeta(activePage.id, { slug: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#00E5FF]"
                  />
                </label>
              </div>
            </div>
          )}

          {/* PANEL: VARIABLES / DESIGN TOKENS */}
          {activePanel === 'variables' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              <div className="text-xs font-semibold text-[#EDF1F7]">Design Variables &amp; Tokens</div>
              <div className="space-y-2">
                <span className="text-[11px] text-[#9AA5B8]">Theme Mode</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['dark', 'light'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onUpdateTheme({ mode: m })}
                      className={`py-1.5 text-xs rounded border capitalize cursor-pointer ${
                        theme.mode === m
                          ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                          : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <span className="text-[11px] text-[#9AA5B8]">Brand Signal Color</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={theme.accent}
                    onChange={(e) => onUpdateTheme({ accent: e.target.value })}
                    className="w-9 h-8 bg-transparent border border-[#212836] rounded cursor-pointer"
                  />
                  <input
                    value={theme.accent}
                    onChange={(e) => onUpdateTheme({ accent: e.target.value })}
                    className="flex-1 px-2 py-1.5 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <span className="text-[11px] text-[#9AA5B8]">Global Radius</span>
                <div className="grid grid-cols-3 gap-1">
                  {(['sharp', 'rounded', 'pill'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => onUpdateTheme({ radius: r })}
                      className={`py-1.5 text-[10px] font-mono uppercase rounded border cursor-pointer ${
                        theme.radius === r
                          ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                          : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PANEL: ASSETS */}
          {activePanel === 'assets' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              <div className="text-xs font-semibold text-[#EDF1F7]">Media Assets</div>
              <p className="text-[11px] text-[#9AA5B8]">
                {locale === 'uz'
                  ? 'Rasmni bosing — sahifaga tayyor Image bloki qo‘shiladi:'
                  : 'Click any asset to insert an Image node:'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CURATED_ASSETS.map((a) => (
                  <button
                    key={a.name}
                    type="button"
                    onClick={() => {
                      const imgNode = createPrimitiveNode('image');
                      imgNode.src = a.url;
                      imgNode.name = a.name;
                      imgNode.alt = a.name;
                      onInsertNode(imgNode, Boolean(selectedNodeId));
                    }}
                    className="group bg-[#10141C] border border-[#212836] hover:border-[#00E5FF] rounded overflow-hidden text-left cursor-pointer"
                  >
                    <img src={a.url} alt={a.name} className="w-full h-16 object-cover" loading="lazy" />
                    <div className="px-1.5 py-1 text-[10px] text-[#9AA5B8] truncate group-hover:text-white">
                      {a.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PANEL: AUDITS */}
          {activePanel === 'audits' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              <div className="text-xs font-semibold text-[#EDF1F7]">Webflow-Grade Audits</div>
              {auditIssues.map((it, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded border text-xs flex items-start gap-2 ${
                    it.level === 'ok'
                      ? 'bg-[#22C55E]/10 border-[#22C55E]/40 text-[#4ADE80]'
                      : 'bg-[#F59E0B]/10 border-[#F59E0B]/40 text-[#FCD34D]'
                  }`}
                >
                  {it.level === 'ok' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{it.msg}</span>
                </div>
              ))}
            </div>
          )}
        </aside>
      )}
    </div>
  );
};
