import React, { useState } from 'react';
import {
  Paintbrush,
  Settings2,
  Code2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Copy,
  Check,
  Plus,
  Trash2,
} from 'lucide-react';
import { CanvasNode, ElementStyle, Locale, SiteTheme } from '../types/studio';
import { createPrimitiveNode } from '../data/openSourceLibrary';
import { serializeNodeToHtml } from '../utils/siteCompiler';

interface WebflowStyleInspectorProps {
  locale: Locale;
  node: CanvasNode | null;
  theme: SiteTheme;
  onUpdateNode: (id: string, patch: Partial<CanvasNode>) => void;
  onUpdateStyle: (id: string, stylePatch: Partial<ElementStyle>) => void;
  onInsertChild: (parentId: string, child: CanvasNode) => void;
  onDeleteNode: (id: string) => void;
}

const SHADOW_PRESETS = [
  { label: 'None', value: '' },
  { label: 'Soft', value: '0 10px 28px rgba(0,0,0,0.28)' },
  { label: 'Deep', value: '0 24px 60px rgba(0,0,0,0.55)' },
  { label: 'Neon', value: '0 0 28px rgba(0,229,255,0.35)' },
  { label: 'Brutal', value: '5px 5px 0px #00E5FF' },
];

const GRADIENT_PRESETS = [
  { label: 'Solid', value: '' },
  { label: 'Cyber', value: 'linear-gradient(135deg, #0B1324 0%, #091E2C 100%)' },
  { label: 'Violet', value: 'linear-gradient(135deg, #1E1338 0%, #0C1022 100%)' },
  { label: 'Signal', value: 'linear-gradient(135deg, #00E5FF 0%, #22C55E 100%)' },
  { label: 'Amber', value: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)' },
];

export const WebflowStyleInspector: React.FC<WebflowStyleInspectorProps> = ({
  locale,
  node,
  theme,
  onUpdateNode,
  onUpdateStyle,
  onInsertChild,
  onDeleteNode,
}) => {
  const [tab, setTab] = useState<'style' | 'settings' | 'code'>('style');
  const [individualCorners, setIndividualCorners] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!node) {
    return (
      <aside className="w-[310px] bg-[#0B0E14] border-l border-[#212836] p-6 flex flex-col items-center justify-center text-center shrink-0 select-none">
        <Paintbrush className="w-6 h-6 text-[#647087] mb-3" />
        <div className="text-xs font-semibold text-[#EDF1F7]">
          {locale === 'uz' ? 'Element tanlanmagan' : 'No Element Selected'}
        </div>
        <p className="text-[11px] text-[#9AA5B8] mt-1.5 leading-relaxed">
          {locale === 'uz'
            ? 'Webflow va Figma kabi har bir sarlavha, tugma, rasm yoki blokni maydonda bosing — barcha stil boshqaruvi shu yerda ochiladi.'
            : 'Click any heading, button, image, card, or section on the canvas to inspect Layout, Spacing Box Model, Typography, Fill, and Effects.'}
        </p>
      </aside>
    );
  }

  const s = node.style;
  const setS = (patch: Partial<ElementStyle>) => onUpdateStyle(node.id, patch);

  const nodeHtml = serializeNodeToHtml(node, theme, undefined, 0);

  return (
    <aside className="w-[310px] bg-[#0B0E14] border-l border-[#212836] flex flex-col shrink-0 select-none z-20">
      {/* Selected Selector Header */}
      <div className="px-3 py-2 bg-[#07090D] border-b border-[#212836] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase bg-[#00E5FF] text-[#07090D] rounded-xs">
            {node.tag}
          </span>
          <input
            value={node.name}
            onChange={(e) => onUpdateNode(node.id, { name: e.target.value })}
            className="bg-transparent text-xs font-semibold text-[#EDF1F7] focus:outline-none truncate w-40"
          />
        </div>
        <button
          type="button"
          onClick={() => onDeleteNode(node.id)}
          title="Delete element"
          className="p-1 text-[#647087] hover:text-[#EF4444] cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3 Tabs: Style | Settings | Code */}
      <div className="grid grid-cols-3 border-b border-[#212836] bg-[#07090D]">
        {(
          [
            { id: 'style', icon: <Paintbrush className="w-3.5 h-3.5" />, label: 'Style' },
            { id: 'settings', icon: <Settings2 className="w-3.5 h-3.5" />, label: 'Settings' },
            { id: 'code', icon: <Code2 className="w-3.5 h-3.5" />, label: 'Code' },
          ] as const
        ).map((tb) => (
          <button
            key={tb.id}
            type="button"
            onClick={() => setTab(tb.id)}
            className={`flex items-center justify-center gap-1.5 py-2 text-[11px] font-medium border-b-2 cursor-pointer ${
              tab === tb.id
                ? 'border-[#00E5FF] text-[#EDF1F7] bg-[#0B0E14]'
                : 'border-transparent text-[#647087] hover:text-[#9AA5B8]'
            }`}
          >
            {tb.icon}
            <span>{tb.label}</span>
          </button>
        ))}
      </div>

      {/* ==================== TAB 1: WEBFLOW + FIGMA STYLE PANEL ==================== */}
      {tab === 'style' && (
        <div className="flex-1 overflow-y-auto divide-y divide-[#212836] text-xs">
          {/* 1. LAYOUT */}
          <div className="p-3 space-y-2.5">
            <div className="text-[10px] font-mono uppercase text-[#647087]">LAYOUT</div>
            <div className="grid grid-cols-4 gap-1">
              {(['block', 'flex', 'grid', 'inline-flex'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setS({ display: d })}
                  className={`py-1 text-[10px] font-mono rounded border cursor-pointer ${
                    (s.display ?? 'block') === d
                      ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                      : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
                  }`}
                >
                  {d === 'inline-flex' ? 'inline' : d}
                </button>
              ))}
            </div>

            {(s.display === 'flex' || s.display === 'inline-flex') && (
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={s.flexDirection ?? 'row'}
                  onChange={(e) => setS({ flexDirection: e.target.value as ElementStyle['flexDirection'] })}
                  className="px-2 py-1 text-[11px] bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                >
                  <option value="row">Direction: Row →</option>
                  <option value="column">Direction: Col ↓</option>
                </select>
                <select
                  value={s.justifyContent ?? 'flex-start'}
                  onChange={(e) => setS({ justifyContent: e.target.value as ElementStyle['justifyContent'] })}
                  className="px-2 py-1 text-[11px] bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                >
                  <option value="flex-start">Justify: Start</option>
                  <option value="center">Justify: Center</option>
                  <option value="flex-end">Justify: End</option>
                  <option value="space-between">Space Between</option>
                </select>
                <select
                  value={s.alignItems ?? 'stretch'}
                  onChange={(e) => setS({ alignItems: e.target.value as ElementStyle['alignItems'] })}
                  className="px-2 py-1 text-[11px] bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                >
                  <option value="stretch">Align: Stretch</option>
                  <option value="flex-start">Align: Start</option>
                  <option value="center">Align: Center</option>
                  <option value="flex-end">Align: End</option>
                </select>
                <input
                  value={s.gap ?? ''}
                  onChange={(e) => setS({ gap: e.target.value })}
                  placeholder="Gap (e.g. 16px)"
                  className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </div>
            )}

            {s.display === 'grid' && (
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-0.5">
                  <span className="text-[10px] text-[#647087]">Columns</span>
                  <select
                    value={s.gridCols ?? '2'}
                    onChange={(e) => setS({ gridCols: e.target.value })}
                    className="w-full px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                  >
                    {['1', '2', '3', '4', '5', '6'].map((c) => (
                      <option key={c} value={c}>{c} cols</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-0.5">
                  <span className="text-[10px] text-[#647087]">Gap</span>
                  <input
                    value={s.gap ?? ''}
                    onChange={(e) => setS({ gap: e.target.value })}
                    placeholder="20px"
                    className="w-full px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                  />
                </label>
              </div>
            )}
          </div>

          {/* 2. WEBFLOW INTERACTIVE SPACING BOX MODEL (MARGIN + PADDING) */}
          <div className="p-3 space-y-2">
            <div className="text-[10px] font-mono uppercase text-[#647087]">
              SPACING (BOX MODEL)
            </div>
            <div className="border border-[#F59E0B]/45 bg-[#F59E0B]/5 rounded p-2 space-y-1.5">
              <div className="flex items-center justify-between text-[9px] font-mono text-[#F59E0B]">
                <span>MARGIN</span>
                <input
                  value={s.marginTop ?? ''}
                  onChange={(e) => setS({ marginTop: e.target.value })}
                  placeholder="0"
                  aria-label="Margin Top"
                  className="w-12 text-center bg-[#0B0E14] border border-[#F59E0B]/35 rounded text-[10px] text-[#EDF1F7]"
                />
                <span className="w-9" />
              </div>

              <div className="flex items-center gap-1.5">
                <input
                  value={s.marginLeft ?? ''}
                  onChange={(e) => setS({ marginLeft: e.target.value })}
                  placeholder="0"
                  aria-label="Margin Left"
                  className="w-10 text-center bg-[#0B0E14] border border-[#F59E0B]/35 rounded text-[10px] font-mono text-[#EDF1F7]"
                />

                {/* Inner Cyan Padding Box */}
                <div className="flex-1 border border-[#00E5FF]/55 bg-[#00E5FF]/8 rounded p-1.5 space-y-1">
                  <div className="flex items-center justify-between text-[8px] font-mono text-[#00E5FF]">
                    <span>PAD</span>
                    <input
                      value={s.paddingTop ?? ''}
                      onChange={(e) => setS({ paddingTop: e.target.value })}
                      placeholder="0"
                      aria-label="Padding Top"
                      className="w-11 text-center bg-[#0B0E14] border border-[#00E5FF]/40 rounded text-[10px] text-[#EDF1F7]"
                    />
                    <span className="w-5" />
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <input
                      value={s.paddingLeft ?? ''}
                      onChange={(e) => setS({ paddingLeft: e.target.value })}
                      placeholder="0"
                      aria-label="Padding Left"
                      className="w-10 text-center bg-[#0B0E14] border border-[#00E5FF]/40 rounded text-[10px] font-mono text-[#EDF1F7]"
                    />
                    <span className="text-[9px] font-mono text-[#647087]">BOX</span>
                    <input
                      value={s.paddingRight ?? ''}
                      onChange={(e) => setS({ paddingRight: e.target.value })}
                      placeholder="0"
                      aria-label="Padding Right"
                      className="w-10 text-center bg-[#0B0E14] border border-[#00E5FF]/40 rounded text-[10px] font-mono text-[#EDF1F7]"
                    />
                  </div>
                  <div className="flex justify-center">
                    <input
                      value={s.paddingBottom ?? ''}
                      onChange={(e) => setS({ paddingBottom: e.target.value })}
                      placeholder="0"
                      aria-label="Padding Bottom"
                      className="w-11 text-center bg-[#0B0E14] border border-[#00E5FF]/40 rounded text-[10px] font-mono text-[#EDF1F7]"
                    />
                  </div>
                </div>

                <input
                  value={s.marginRight ?? ''}
                  onChange={(e) => setS({ marginRight: e.target.value })}
                  placeholder="0"
                  aria-label="Margin Right"
                  className="w-10 text-center bg-[#0B0E14] border border-[#F59E0B]/35 rounded text-[10px] font-mono text-[#EDF1F7]"
                />
              </div>

              <div className="flex justify-center">
                <input
                  value={s.marginBottom ?? ''}
                  onChange={(e) => setS({ marginBottom: e.target.value })}
                  placeholder="0"
                  aria-label="Margin Bottom"
                  className="w-12 text-center bg-[#0B0E14] border border-[#F59E0B]/35 rounded text-[10px] font-mono text-[#EDF1F7]"
                />
              </div>
            </div>
          </div>

          {/* 3. SIZE & POSITION */}
          <div className="p-3 space-y-2">
            <div className="text-[10px] font-mono uppercase text-[#647087]">SIZE &amp; POSITION</div>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-0.5">
                <span className="text-[10px] text-[#647087]">Width</span>
                <input
                  value={s.width ?? ''}
                  onChange={(e) => setS({ width: e.target.value })}
                  placeholder="auto / 100%"
                  className="w-full px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] text-[#647087]">Height</span>
                <input
                  value={s.height ?? ''}
                  onChange={(e) => setS({ height: e.target.value })}
                  placeholder="auto / 320px"
                  className="w-full px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] text-[#647087]">Max Width</span>
                <input
                  value={s.maxWidth ?? ''}
                  onChange={(e) => setS({ maxWidth: e.target.value })}
                  placeholder="1160px"
                  className="w-full px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] text-[#647087]">Position</span>
                <select
                  value={s.position ?? 'static'}
                  onChange={(e) => setS({ position: e.target.value as ElementStyle['position'] })}
                  className="w-full px-2 py-1 text-[11px] bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                >
                  <option value="static">Static</option>
                  <option value="relative">Relative</option>
                  <option value="absolute">Absolute</option>
                  <option value="sticky">Sticky</option>
                </select>
              </label>
            </div>
          </div>

          {/* 4. TYPOGRAPHY */}
          <div className="p-3 space-y-2.5">
            <div className="text-[10px] font-mono uppercase text-[#647087]">TYPOGRAPHY</div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={s.fontFamily ?? ''}
                onChange={(e) => setS({ fontFamily: e.target.value })}
                className="col-span-2 px-2 py-1 text-[11px] bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              >
                <option value="">Inherit Font</option>
                <option value='"Geist", sans-serif'>Geist Sans</option>
                <option value='"JetBrains Mono", monospace'>JetBrains Mono</option>
                <option value="Georgia, serif">Editorial Serif</option>
              </select>
              <input
                value={s.fontSize ?? ''}
                onChange={(e) => setS({ fontSize: e.target.value })}
                placeholder="Size (16px)"
                className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              />
              <select
                value={s.fontWeight ?? ''}
                onChange={(e) => setS({ fontWeight: e.target.value })}
                className="px-2 py-1 text-[11px] bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              >
                <option value="">Weight</option>
                <option value="400">400 Regular</option>
                <option value="500">500 Medium</option>
                <option value="600">600 Semibold</option>
                <option value="700">700 Bold</option>
                <option value="800">800 Extrabold</option>
              </select>
              <input
                value={s.lineHeight ?? ''}
                onChange={(e) => setS({ lineHeight: e.target.value })}
                placeholder="Line H (1.5)"
                className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              />
              <input
                value={s.letterSpacing ?? ''}
                onChange={(e) => setS({ letterSpacing: e.target.value })}
                placeholder="Track (-0.02em)"
                className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-1">
                <input
                  type="color"
                  value={s.color?.startsWith('#') ? s.color : '#EDF1F7'}
                  onChange={(e) => setS({ color: e.target.value })}
                  className="w-7 h-7 bg-transparent border border-[#212836] rounded cursor-pointer"
                />
                <input
                  value={s.color ?? ''}
                  onChange={(e) => setS({ color: e.target.value })}
                  placeholder="#EDF1F7"
                  className="flex-1 min-w-0 px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </div>
              <div className="flex items-center border border-[#212836] rounded overflow-hidden">
                {(
                  [
                    ['left', <AlignLeft className="w-3.5 h-3.5" />],
                    ['center', <AlignCenter className="w-3.5 h-3.5" />],
                    ['right', <AlignRight className="w-3.5 h-3.5" />],
                  ] as const
                ).map(([al, icon]) => (
                  <button
                    key={al}
                    type="button"
                    onClick={() => setS({ textAlign: al })}
                    className={`p-1.5 cursor-pointer ${
                      s.textAlign === al ? 'bg-[#00E5FF] text-[#07090D]' : 'bg-[#10141C] text-[#9AA5B8]'
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5. FILL & BACKGROUND */}
          <div className="p-3 space-y-2.5">
            <div className="text-[10px] font-mono uppercase text-[#647087]">FILL &amp; BACKGROUND</div>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={s.backgroundColor?.startsWith('#') ? s.backgroundColor : '#10141C'}
                onChange={(e) => setS({ backgroundColor: e.target.value, backgroundGradient: '' })}
                className="w-7 h-7 bg-transparent border border-[#212836] rounded cursor-pointer"
              />
              <input
                value={s.backgroundColor ?? ''}
                onChange={(e) => setS({ backgroundColor: e.target.value })}
                placeholder="transparent / #0A0D14"
                className="flex-1 px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {GRADIENT_PRESETS.map((g) => (
                <button
                  key={g.label}
                  type="button"
                  onClick={() => setS({ backgroundGradient: g.value })}
                  className={`px-2 py-0.5 text-[10px] font-mono rounded border cursor-pointer ${
                    (s.backgroundGradient ?? '') === g.value
                      ? 'border-[#00E5FF] text-[#00E5FF] bg-[#00E5FF]/10'
                      : 'border-[#212836] text-[#9AA5B8] bg-[#10141C]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <label className="flex items-center justify-between gap-2 text-[11px] text-[#9AA5B8]">
              <span>Opacity</span>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={Number(s.opacity ?? 1)}
                onChange={(e) => setS({ opacity: e.target.value })}
                className="flex-1 accent-[#00E5FF]"
              />
              <span className="font-mono text-[10px] w-8 text-right tabular-nums">
                {Math.round(Number(s.opacity ?? 1) * 100)}%
              </span>
            </label>
          </div>

          {/* 6. BORDERS & INDIVIDUAL CORNERS */}
          <div className="p-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-[#647087]">BORDERS &amp; RADIUS</span>
              <button
                type="button"
                onClick={() => setIndividualCorners((v) => !v)}
                className="text-[10px] font-mono text-[#00E5FF] hover:underline cursor-pointer"
              >
                {individualCorners ? 'All Corners' : 'Individual'}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <input
                value={s.borderWidth ?? ''}
                onChange={(e) => setS({ borderWidth: e.target.value, borderStyle: s.borderStyle ?? 'solid' })}
                placeholder="1px"
                className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              />
              <select
                value={s.borderStyle ?? 'none'}
                onChange={(e) => setS({ borderStyle: e.target.value as ElementStyle['borderStyle'] })}
                className="px-1.5 py-1 text-[11px] bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              >
                <option value="none">None</option>
                <option value="solid">Solid</option>
                <option value="dashed">Dashed</option>
              </select>
              <input
                type="color"
                value={s.borderColor?.startsWith('#') ? s.borderColor : '#2E384B'}
                onChange={(e) => setS({ borderColor: e.target.value })}
                className="w-full h-7 bg-transparent border border-[#212836] rounded cursor-pointer"
              />
            </div>

            {!individualCorners ? (
              <input
                value={s.borderRadius ?? ''}
                onChange={(e) => setS({ borderRadius: e.target.value })}
                placeholder="Corner Radius (e.g. 12px)"
                className="w-full px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              />
            ) : (
              <div className="grid grid-cols-2 gap-1.5">
                <input value={s.borderTopLeftRadius ?? ''} onChange={(e) => setS({ borderTopLeftRadius: e.target.value })} placeholder="TL" className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]" />
                <input value={s.borderTopRightRadius ?? ''} onChange={(e) => setS({ borderTopRightRadius: e.target.value })} placeholder="TR" className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]" />
                <input value={s.borderBottomLeftRadius ?? ''} onChange={(e) => setS({ borderBottomLeftRadius: e.target.value })} placeholder="BL" className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]" />
                <input value={s.borderBottomRightRadius ?? ''} onChange={(e) => setS({ borderBottomRightRadius: e.target.value })} placeholder="BR" className="px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]" />
              </div>
            )}
          </div>

          {/* 7. EFFECTS & TRANSFORMS */}
          <div className="p-3 space-y-2.5">
            <div className="text-[10px] font-mono uppercase text-[#647087]">EFFECTS &amp; TRANSFORMS</div>
            <div className="flex flex-wrap gap-1">
              {SHADOW_PRESETS.map((sh) => (
                <button
                  key={sh.label}
                  type="button"
                  onClick={() => setS({ boxShadow: sh.value })}
                  className={`px-2 py-0.5 text-[10px] font-mono rounded border cursor-pointer ${
                    (s.boxShadow ?? '') === sh.value
                      ? 'border-[#00E5FF] text-[#00E5FF] bg-[#00E5FF]/10'
                      : 'border-[#212836] text-[#9AA5B8] bg-[#10141C]'
                  }`}
                >
                  {sh.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-0.5">
                <span className="text-[10px] text-[#647087]">Rotate (deg)</span>
                <input
                  type="number"
                  value={s.rotate ?? '0'}
                  onChange={(e) => setS({ rotate: e.target.value })}
                  className="w-full px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] text-[#647087]">Scale</span>
                <input
                  type="number"
                  step="0.05"
                  value={s.scale ?? '1'}
                  onChange={(e) => setS({ scale: e.target.value })}
                  className="w-full px-2 py-1 text-[11px] font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: ELEMENT CONTENT & SETTINGS ==================== */}
      {tab === 'settings' && (
        <div className="flex-1 overflow-y-auto p-3 space-y-3.5 text-xs">
          {node.text !== undefined && (
            <label className="block space-y-1">
              <span className="text-[11px] text-[#9AA5B8]">
                {locale === 'uz' ? 'Matn kontenti' : 'Text Content'}
              </span>
              <textarea
                rows={3}
                value={node.text}
                onChange={(e) => onUpdateNode(node.id, { text: e.target.value })}
                className="w-full px-2.5 py-1.5 bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
              />
            </label>
          )}

          {node.tag === 'a' && (
            <label className="block space-y-1">
              <span className="text-[11px] text-[#9AA5B8]">Link URL (href)</span>
              <input
                value={node.href ?? ''}
                onChange={(e) => onUpdateNode(node.id, { href: e.target.value })}
                className="w-full px-2.5 py-1.5 font-mono bg-[#10141C] border border-[#212836] rounded text-[#00E5FF]"
              />
            </label>
          )}

          {(node.tag === 'img' || node.tag === 'audio') && (
            <>
              <label className="block space-y-1">
                <span className="text-[11px] text-[#9AA5B8]">Source URL (src)</span>
                <input
                  value={node.src ?? ''}
                  onChange={(e) => onUpdateNode(node.id, { src: e.target.value })}
                  className="w-full px-2.5 py-1.5 font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                />
              </label>
              {node.tag === 'img' && (
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#9AA5B8]">Alt Text (SEO)</span>
                  <input
                    value={node.alt ?? ''}
                    onChange={(e) => onUpdateNode(node.id, { alt: e.target.value })}
                    className="w-full px-2.5 py-1.5 bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
                  />
                </label>
              )}
            </>
          )}

          {(node.tag === 'input' || node.tag === 'textarea') && (
            <label className="block space-y-1">
              <span className="text-[11px] text-[#9AA5B8]">Placeholder</span>
              <input
                value={node.placeholder ?? ''}
                onChange={(e) => onUpdateNode(node.id, { placeholder: e.target.value })}
                className="w-full px-2.5 py-1.5 bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
              />
            </label>
          )}

          <label className="block space-y-1">
            <span className="text-[11px] text-[#9AA5B8]">Custom Tailwind Classes</span>
            <input
              value={node.className ?? ''}
              onChange={(e) => onUpdateNode(node.id, { className: e.target.value })}
              placeholder="e.g. tracking-tight hover:opacity-90"
              className="w-full px-2.5 py-1.5 font-mono bg-[#10141C] border border-[#212836] rounded text-[#00E5FF]"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-[11px] text-[#9AA5B8]">Entrance Interaction</span>
            <select
              value={node.animation ?? 'none'}
              onChange={(e) =>
                onUpdateNode(node.id, { animation: e.target.value as CanvasNode['animation'] })
              }
              className="w-full px-2.5 py-1.5 bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
            >
              <option value="none">None</option>
              <option value="fade-up">Scroll Reveal: Fade Up</option>
              <option value="scale-in">Scroll Reveal: Scale In</option>
              <option value="slide-left">Scroll Reveal: Slide Left</option>
            </select>
          </label>

          {/* Insert Child Inside Container */}
          {(['section', 'header', 'footer', 'div', 'nav'] as string[]).includes(node.tag) && (
            <div className="pt-3 border-t border-[#212836] space-y-2">
              <div className="text-[10px] font-mono uppercase text-[#647087]">
                + ICHIGA ELEMENT QO‘SHISH
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {(['heading', 'paragraph', 'button', 'image', 'input', 'container'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => onInsertChild(node.id, createPrimitiveNode(k))}
                    className="studio-btn flex items-center gap-1 px-2 py-1.5 bg-[#10141C] hover:bg-[#151B26] border border-[#212836] hover:border-[#00E5FF] rounded text-[11px] text-[#EDF1F7] cursor-pointer"
                  >
                    <Plus className="w-3 h-3 text-[#00E5FF]" />
                    <span className="capitalize">{k}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 3: ELEMENT CLEAN CODE ==================== */}
      {tab === 'code' && (
        <div className="flex-1 flex flex-col p-3 gap-2 min-h-0">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase text-[#9AA5B8]">GENERATED HTML5</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(nodeHtml);
                setCopied(true);
                setTimeout(() => setCopied(false), 1400);
              }}
              className="studio-btn flex items-center gap-1 px-2 py-1 text-[10px] font-mono bg-[#151B26] border border-[#2E384B] text-[#EDF1F7] rounded cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-[#22C55E]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className="flex-1 overflow-auto p-2.5 text-[11px] font-mono bg-[#07090D] border border-[#212836] rounded text-[#9AE6FF] leading-relaxed select-text">
            {nodeHtml}
          </pre>
        </div>
      )}
    </aside>
  );
};
