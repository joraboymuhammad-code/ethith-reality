import React, { useState } from 'react';
import { Sliders, Code2, Palette, RotateCcw, Copy, Check } from 'lucide-react';
import { BlockInstance, Locale, PdfSheetProject, SiteTheme } from '../types/studio';
import { getBlockTemplate } from '../data/blockLibrary';
import { renderBlockHtml } from '../utils/siteCompiler';
import { t } from '../i18n/strings';

interface RightInspectorProps {
  locale: Locale;
  selectedBlock: BlockInstance | null;
  theme: SiteTheme;
  pdfSheet: PdfSheetProject;
  onUpdateBlock: (uid: string, patch: Partial<BlockInstance>) => void;
  onUpdateBlockProp: (uid: string, key: string, value: string | number | boolean) => void;
  onUpdateTheme: (patch: Partial<SiteTheme>) => void;
}

const ACCENT_PRESETS = ['#00E5FF', '#22C55E', '#A78BFA', '#F59E0B', '#F43F5E', '#3B82F6'];

export const RightInspector: React.FC<RightInspectorProps> = ({
  locale,
  selectedBlock,
  theme,
  pdfSheet,
  onUpdateBlock,
  onUpdateBlockProp,
  onUpdateTheme,
}) => {
  const [tab, setTab] = useState<'props' | 'code' | 'theme'>('props');
  const [copied, setCopied] = useState(false);

  const tpl = selectedBlock ? getBlockTemplate(selectedBlock.templateId) : undefined;
  const generatedCode = selectedBlock ? renderBlockHtml(selectedBlock, theme, pdfSheet) : '';

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <aside className="w-[300px] bg-[#0B0E14] border-l border-[#212836] flex flex-col shrink-0 select-none z-20">
      {/* Inspector Tabs */}
      <div className="grid grid-cols-3 border-b border-[#212836] bg-[#07090D]">
        <button
          type="button"
          onClick={() => setTab('props')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-medium border-b-2 transition cursor-pointer ${
            tab === 'props'
              ? 'border-[#00E5FF] text-[#EDF1F7] bg-[#0B0E14]'
              : 'border-transparent text-[#647087] hover:text-[#9AA5B8]'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>{t(locale, 'inspector')}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('code')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-medium border-b-2 transition cursor-pointer ${
            tab === 'code'
              ? 'border-[#00E5FF] text-[#EDF1F7] bg-[#0B0E14]'
              : 'border-transparent text-[#647087] hover:text-[#9AA5B8]'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>{t(locale, 'codeTab')}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('theme')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-medium border-b-2 transition cursor-pointer ${
            tab === 'theme'
              ? 'border-[#00E5FF] text-[#EDF1F7] bg-[#0B0E14]'
              : 'border-transparent text-[#647087] hover:text-[#9AA5B8]'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>{t(locale, 'themeTab')}</span>
        </button>
      </div>

      {/* TAB 1: BLOCK PROPERTIES */}
      {tab === 'props' && (
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {!selectedBlock || !tpl ? (
            <div className="py-16 text-center space-y-2 px-4">
              <Sliders className="w-6 h-6 text-[#647087] mx-auto" />
              <p className="text-xs text-[#9AA5B8]">{t(locale, 'selectBlockHint')}</p>
            </div>
          ) : (
            <>
              <div className="pb-3 border-b border-[#212836] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#EDF1F7] truncate">
                    {selectedBlock.label}
                  </div>
                  <div className="text-[10px] font-mono text-[#647087] mt-0.5">
                    {tpl.source} · {selectedBlock.uid}
                  </div>
                </div>
              </div>

              {/* Dynamic Prop Fields */}
              <div className="space-y-3">
                {tpl.propSchema.map((field) => {
                  const val = String(selectedBlock.props[field.key] ?? '');
                  return (
                    <label key={field.key} className="block space-y-1">
                      <span className="text-[11px] font-medium text-[#9AA5B8]">
                        {locale === 'uz' ? field.labelUz : field.label}
                      </span>
                      {field.type === 'textarea' ? (
                        <textarea
                          rows={3}
                          value={val}
                          onChange={(e) => onUpdateBlockProp(selectedBlock.uid, field.key, e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7] resize-y"
                        />
                      ) : (
                        <input
                          type={field.type === 'url' ? 'url' : 'text'}
                          value={val}
                          onChange={(e) => onUpdateBlockProp(selectedBlock.uid, field.key, e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
                        />
                      )}
                    </label>
                  );
                })}
              </div>

              {/* Motion, Spacing, Custom Tailwind */}
              <div className="pt-3 border-t border-[#212836] space-y-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-medium text-[#9AA5B8]">{t(locale, 'animation')}</span>
                  <select
                    value={selectedBlock.animation}
                    onChange={(e) =>
                      onUpdateBlock(selectedBlock.uid, {
                        animation: e.target.value as BlockInstance['animation'],
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
                  >
                    <option value="none">None</option>
                    <option value="fade-up">Fade Up (Spring)</option>
                    <option value="scale-in">Scale In (0.96 → 1)</option>
                    <option value="slide-left">Slide In</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-medium text-[#9AA5B8]">{t(locale, 'spacing')}</span>
                  <div className="grid grid-cols-3 gap-1">
                    {(['compact', 'normal', 'spacious'] as const).map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => onUpdateBlock(selectedBlock.uid, { paddingY: sp })}
                        className={`py-1 text-[10px] font-mono uppercase rounded border cursor-pointer ${
                          selectedBlock.paddingY === sp
                            ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                            : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
                        }`}
                      >
                        {sp}
                      </button>
                    ))}
                  </div>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-medium text-[#9AA5B8]">
                    {t(locale, 'customClasses')}
                  </span>
                  <input
                    value={selectedBlock.customClasses}
                    onChange={(e) =>
                      onUpdateBlock(selectedBlock.uid, { customClasses: e.target.value })
                    }
                    placeholder="e.g. border-y border-cyan-500/30"
                    className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#00E5FF] placeholder-[#647087]"
                  />
                </label>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: PRO-CODE HTML INSPECTOR */}
      {tab === 'code' && (
        <div className="flex-1 flex flex-col p-3 gap-2 min-h-0">
          {!selectedBlock ? (
            <div className="py-16 text-center text-xs text-[#9AA5B8]">
              {t(locale, 'selectBlockHint')}
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-[#9AA5B8]">
                  PRO-CODE HTML / TAILWIND
                </span>
                <div className="flex items-center gap-1">
                  {selectedBlock.customHtmlOverride && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateBlock(selectedBlock.uid, { customHtmlOverride: undefined })
                      }
                      title={t(locale, 'resetHtml')}
                      className="p-1 text-[#F59E0B] hover:bg-[#151B26] rounded cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={copyCode}
                    className="p-1 text-[#9AA5B8] hover:text-[#00E5FF] rounded cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <textarea
                value={selectedBlock.customHtmlOverride ?? generatedCode}
                onChange={(e) =>
                  onUpdateBlock(selectedBlock.uid, { customHtmlOverride: e.target.value })
                }
                spellCheck={false}
                className="flex-1 w-full p-2.5 text-[11px] font-mono leading-relaxed bg-[#07090D] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#9AE6FF] resize-none"
              />
            </>
          )}
        </div>
      )}

      {/* TAB 3: GLOBAL SITE THEME */}
      {tab === 'theme' && (
        <div className="flex-1 overflow-y-auto p-3 space-y-5">
          <div className="space-y-2">
            <span className="text-[11px] font-medium text-[#9AA5B8]">
              {locale === 'uz' ? 'Sayt foni (Mode)' : 'Site Surface Mode'}
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(['dark', 'light'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onUpdateTheme({ mode: m })}
                  className={`studio-btn py-2 text-xs font-medium rounded border capitalize cursor-pointer ${
                    theme.mode === m
                      ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                      : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
                  }`}
                >
                  {m} Mode
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-medium text-[#9AA5B8]">
              {locale === 'uz' ? 'Aksent rangi' : 'Signal Accent Color'}
            </span>
            <div className="grid grid-cols-6 gap-2">
              {ACCENT_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => onUpdateTheme({ accent: hex })}
                  style={{ background: hex }}
                  aria-label={hex}
                  className={`h-7 rounded-sm border-2 transition cursor-pointer ${
                    theme.accent.toLowerCase() === hex.toLowerCase()
                      ? 'border-white scale-105'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
            <input
              type="text"
              value={theme.accent}
              onChange={(e) => onUpdateTheme({ accent: e.target.value })}
              className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#10141C] border border-[#212836] rounded text-[#EDF1F7]"
            />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-medium text-[#9AA5B8]">
              {locale === 'uz' ? 'Burchak shakli (Radius)' : 'Component Radius'}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['sharp', 'rounded', 'pill'] as const).map((rad) => (
                <button
                  key={rad}
                  type="button"
                  onClick={() => onUpdateTheme({ radius: rad })}
                  className={`studio-btn py-1.5 text-[11px] font-mono uppercase rounded border cursor-pointer ${
                    theme.radius === rad
                      ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                      : 'bg-[#10141C] border-[#212836] text-[#9AA5B8]'
                  }`}
                >
                  {rad}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
