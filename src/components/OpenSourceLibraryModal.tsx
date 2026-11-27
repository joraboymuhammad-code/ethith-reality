import React, { useMemo, useState } from 'react';
import { X, Search, Sparkles, Plus, Check } from 'lucide-react';
import {
  BlockCategory,
  BlockSourceLibrary,
  CanvasNode,
  Locale,
  ParametricConfig,
  ParametricDensity,
  ParametricFontPair,
} from '../types/studio';
import {
  ACCENT_PALETTES,
  OPEN_SOURCE_BLUEPRINTS,
  PARAMETRIC_COMBINATIONS_LABEL,
  STYLE_PRESETS,
} from '../data/openSourceLibrary';
import { elementStyleToReact } from '../utils/nodeTree';

interface OpenSourceLibraryModalProps {
  open: boolean;
  locale: Locale;
  initialAccent: string;
  initialMode: 'dark' | 'light';
  onClose: () => void;
  onInsertNode: (node: CanvasNode) => void;
}

const MiniNodePreview: React.FC<{ node: CanvasNode }> = ({ node }) => {
  if (node.hidden) return null;
  const style = elementStyleToReact(node.style);
  if (node.tag === 'img') {
    return <img src={node.src} alt={node.alt || ''} style={{ ...style, objectFit: 'cover' }} />;
  }
  if (node.tag === 'input' || node.tag === 'textarea') {
    return (
      <div style={{ ...style, opacity: 0.8 }}>
        {node.placeholder || 'Input'}
      </div>
    );
  }
  if (node.tag === 'audio') {
    return (
      <div
        style={{
          ...style,
          height: '32px',
          background: '#1E293B',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '12px',
          fontSize: '11px',
          color: '#94A3B8',
        }}
      >
        ▶ Audio Track Player
      </div>
    );
  }
  const Tag = node.tag as keyof React.JSX.IntrinsicElements;
  return (
    <Tag style={style}>
      {node.children && node.children.length > 0
        ? node.children.map((ch) => <MiniNodePreview key={ch.id} node={ch} />)
        : node.text}
    </Tag>
  );
};

const CATEGORIES: { id: BlockCategory | 'all'; labelUz: string; labelEn: string }[] = [
  { id: 'all', labelUz: 'Barchasi', labelEn: 'All' },
  { id: 'navigation', labelUz: 'Navigatsiya', labelEn: 'Navigation' },
  { id: 'hero', labelUz: 'Hero', labelEn: 'Hero' },
  { id: 'features', labelUz: 'Funksiyalar', labelEn: 'Features' },
  { id: 'commerce', labelUz: 'Do‘kon', labelEn: 'E-Commerce' },
  { id: 'pricing', labelUz: 'Tariflar', labelEn: 'Pricing' },
  { id: 'edtech', labelUz: 'EdTech & PDF', labelEn: 'EdTech' },
  { id: 'saas', labelUz: 'Statistika', labelEn: 'SaaS KPI' },
  { id: 'testimonials', labelUz: 'Fikrlar', labelEn: 'Reviews' },
  { id: 'forms', labelUz: 'Formalar', labelEn: 'Forms' },
  { id: 'footer', labelUz: 'Footer & CTA', labelEn: 'Footer' },
];

const SOURCES: (BlockSourceLibrary | 'all')[] = [
  'all',
  'Shadcn UI',
  'Flowbite',
  'Meraki UI',
  'Tailblocks',
  'HyperUI',
  'DaisyUI',
  'Preline UI',
  'HTMLRev',
  'FreeFrontend',
  'ETHITH EdTech',
];

export const OpenSourceLibraryModal: React.FC<OpenSourceLibraryModalProps> = ({
  open,
  locale,
  initialAccent,
  initialMode,
  onClose,
  onInsertNode,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<BlockCategory | 'all'>('all');
  const [source, setSource] = useState<BlockSourceLibrary | 'all'>('all');
  const [insertedId, setInsertedId] = useState<string | null>(null);
  const [cfg, setCfg] = useState<ParametricConfig>({
    stylePreset: 'cyber',
    accent: initialAccent || '#00E5FF',
    mode: initialMode,
    density: 'balanced',
    radius: 'rounded',
    fontPair: 'geist',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPEN_SOURCE_BLUEPRINTS.filter((bp) => {
      if (category !== 'all' && bp.category !== category) return false;
      if (source !== 'all' && bp.source !== source) return false;
      if (!q) return true;
      return (
        bp.name.toLowerCase().includes(q) ||
        bp.nameUz.toLowerCase().includes(q) ||
        bp.source.toLowerCase().includes(q) ||
        bp.tags.some((tg) => tg.includes(q))
      );
    });
  }, [query, category, source]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1260px] h-[88vh] bg-[#0B0E14] border border-[#2E384B] rounded-md shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#07090D] border-b border-[#212836] flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#00E5FF]" />
            <h2 className="text-sm font-semibold text-[#EDF1F7]">
              {locale === 'uz'
                ? 'Ochiq Kodli Bloklar Kutubxonasi (Parametrik Generator)'
                : 'Open-Source UI Block Library & Parametric Engine'}
            </h2>
            <span className="px-2 py-0.5 text-[10px] font-mono bg-[#00E5FF]/15 text-[#00E5FF] rounded tabular-nums">
              {PARAMETRIC_COMBINATIONS_LABEL} VARIANTS
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative w-64">
              <Search className="w-3.5 h-3.5 text-[#647087] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale === 'uz' ? 'Shadcn, Hero, Pricing, PDF...' : 'Search blocks...'}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#9AA5B8] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Parametric Live Variant Bar (6 Styles × 8 Accents × 2 Modes × 4 Densities × 3 Radii × 4 Fonts) */}
        <div className="px-5 py-2.5 bg-[#0B0E14] border-b border-[#212836] flex flex-wrap items-center gap-3 text-[11px] shrink-0">
          <div className="flex items-center gap-1">
            {STYLE_PRESETS.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setCfg((c) => ({ ...c, stylePreset: sp.id }))}
                className={`px-2 py-1 rounded border cursor-pointer ${
                  cfg.stylePreset === sp.id
                    ? 'bg-[#EDF1F7] text-[#07090D] border-[#EDF1F7] font-semibold'
                    : 'bg-[#10141C] border-[#212836] text-[#9AA5B8] hover:text-white'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>

          <div className="h-4 w-px bg-[#212836]" />

          <div className="flex items-center gap-1">
            {ACCENT_PALETTES.map((a) => (
              <button
                key={a.hex}
                type="button"
                title={a.name}
                onClick={() => setCfg((c) => ({ ...c, accent: a.hex }))}
                style={{ background: a.hex }}
                className={`w-5 h-5 rounded-sm border-2 cursor-pointer ${
                  cfg.accent === a.hex ? 'border-white scale-110' : 'border-transparent opacity-75'
                }`}
              />
            ))}
          </div>

          <div className="h-4 w-px bg-[#212836]" />

          <div className="flex items-center gap-1">
            {(['dark', 'light'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setCfg((c) => ({ ...c, mode: m }))}
                className={`px-2 py-1 rounded border uppercase font-mono text-[10px] cursor-pointer ${
                  cfg.mode === m
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                    : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <select
            value={cfg.radius}
            onChange={(e) => setCfg((c) => ({ ...c, radius: e.target.value as ParametricConfig['radius'] }))}
            className="px-2 py-1 bg-[#10141C] border border-[#212836] rounded text-[11px] font-mono text-[#EDF1F7]"
          >
            <option value="sharp">Radius: 0px</option>
            <option value="rounded">Radius: 12px</option>
            <option value="pill">Radius: Pill</option>
          </select>

          <select
            value={cfg.density}
            onChange={(e) => setCfg((c) => ({ ...c, density: e.target.value as ParametricDensity }))}
            className="px-2 py-1 bg-[#10141C] border border-[#212836] rounded text-[11px] font-mono text-[#EDF1F7]"
          >
            <option value="compact">Density: Compact</option>
            <option value="balanced">Density: Balanced</option>
            <option value="spacious">Density: Spacious</option>
            <option value="editorial">Density: Editorial</option>
          </select>

          <select
            value={cfg.fontPair}
            onChange={(e) => setCfg((c) => ({ ...c, fontPair: e.target.value as ParametricFontPair }))}
            className="px-2 py-1 bg-[#10141C] border border-[#212836] rounded text-[11px] font-mono text-[#EDF1F7]"
          >
            <option value="geist">Font: Geist</option>
            <option value="serif">Font: Editorial Serif</option>
            <option value="mono">Font: JetBrains Mono</option>
          </select>
        </div>

        {/* Body: Left Filter Rail + Live Rendered Visual Grid */}
        <div className="flex-1 flex min-h-0">
          <aside className="w-[210px] bg-[#07090D] border-r border-[#212836] p-3 overflow-y-auto space-y-5 shrink-0">
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase text-[#647087] px-2 pb-1">
                {locale === 'uz' ? 'Kategoriyalar' : 'Categories'}
              </div>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded text-xs cursor-pointer ${
                    category === cat.id
                      ? 'bg-[#151B26] text-[#00E5FF] font-semibold'
                      : 'text-[#9AA5B8] hover:text-white hover:bg-[#10141C]'
                  }`}
                >
                  {locale === 'uz' ? cat.labelUz : cat.labelEn}
                </button>
              ))}
            </div>

            <div className="space-y-1 border-t border-[#212836] pt-3">
              <div className="text-[10px] font-mono uppercase text-[#647087] px-2 pb-1">
                OPEN-SOURCE ECOSYSTEMS
              </div>
              {SOURCES.map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSource(src)}
                  className={`w-full text-left px-2.5 py-1 rounded text-[11px] font-mono cursor-pointer ${
                    source === src
                      ? 'bg-[#00E5FF]/15 text-[#00E5FF]'
                      : 'text-[#9AA5B8] hover:text-white'
                  }`}
                >
                  {src === 'all' ? 'All Libraries (10)' : src}
                </button>
              ))}
            </div>
          </aside>

          {/* Visual Scaled Preview Cards — Scroll container wraps Grid to prevent row collapse */}
          <div className="flex-1 overflow-y-auto p-5 min-w-0">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {filtered.map((bp) => {
                const previewNode = bp.build(cfg);
                const justAdded = insertedId === bp.id;
                return (
                  <div
                    key={bp.id}
                    className="bg-[#07090D] border border-[#212836] hover:border-[#00E5FF]/70 rounded-md overflow-hidden flex flex-col"
                  >
                    {/* Live Scaled Visual Preview */}
                    <div className="h-[220px] shrink-0 overflow-hidden relative border-b border-[#212836] bg-[#05070A]">
                      <div
                        className="origin-top-left pointer-events-none select-none"
                        style={{ width: '1160px', transform: 'scale(0.39)' }}
                      >
                        <MiniNodePreview node={previewNode} />
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-3.5 py-2.5 shrink-0 flex items-center justify-between gap-2 bg-[#0B0E14]">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#EDF1F7] truncate">
                          {locale === 'uz' ? bp.nameUz : bp.name}
                        </div>
                        <div className="text-[10px] font-mono text-[#647087] mt-0.5">
                          {bp.source} · {cfg.stylePreset.toUpperCase()} · {cfg.mode.toUpperCase()}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onInsertNode(bp.build(cfg));
                          setInsertedId(bp.id);
                          setTimeout(() => setInsertedId(null), 1100);
                        }}
                        className="studio-btn px-3 py-1.5 text-[11px] font-semibold bg-[#00E5FF] hover:bg-[#33ECFF] text-[#07090D] rounded flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {justAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{justAdded ? (locale === 'uz' ? 'Qo‘shildi' : 'Added') : (locale === 'uz' ? 'Qo‘shish' : 'Insert')}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
