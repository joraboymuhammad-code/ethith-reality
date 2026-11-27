import React, { useMemo, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import {
  Search,
  Plus,
  GripVertical,
  Eye,
  EyeOff,
  Trash2,
  LayoutGrid,
  Sparkles,
  Layers,
  FilePlus2,
  Check,
} from 'lucide-react';
import {
  BlockCategory,
  BlockInstance,
  BlockTemplate,
  Locale,
  SitePage,
  StarterSitePreset,
} from '../types/studio';
import { BLOCK_LIBRARY } from '../data/blockLibrary';
import { STARTER_PRESETS } from '../data/starterPresets';
import { t } from '../i18n/strings';

interface LeftDockProps {
  locale: Locale;
  pages: SitePage[];
  activePageId: string;
  blocks: BlockInstance[];
  selectedBlockUid: string | null;
  onAddBlock: (templateId: string) => void;
  onSelectBlock: (uid: string) => void;
  onToggleBlockHidden: (uid: string) => void;
  onDeleteBlock: (uid: string) => void;
  onSelectPage: (pageId: string) => void;
  onAddPage: () => void;
  onDeletePage: (pageId: string) => void;
  onApplyPreset: (preset: StarterSitePreset) => void;
}

const DraggableBlockCard: React.FC<{
  template: BlockTemplate;
  locale: Locale;
  onAdd: (id: string) => void;
}> = ({ template, locale, onAdd }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `lib::${template.id}`,
    data: { fromLibrary: true, templateId: template.id },
  });

  return (
    <div
      ref={setNodeRef}
      className={`group bg-[#10141C] border border-[#212836] hover:border-[#00E5FF]/60 rounded p-2.5 transition ${
        isDragging ? 'opacity-40 border-[#00E5FF]' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          {...listeners}
          {...attributes}
          className="flex items-start gap-2 min-w-0 flex-1 cursor-grab active:cursor-grabbing"
        >
          <GripVertical className="w-3.5 h-3.5 text-[#647087] group-hover:text-[#00E5FF] mt-0.5 shrink-0" />
          <div className="min-w-0">
            <div className="text-xs font-medium text-[#EDF1F7] truncate">
              {locale === 'uz' ? template.nameUz : template.name}
            </div>
            <p className="text-[11px] text-[#9AA5B8] line-clamp-2 mt-0.5 leading-snug">
              {locale === 'uz' ? template.descriptionUz : template.description}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onAdd(template.id)}
          title={locale === 'uz' ? 'Maydonga qo‘shish' : 'Insert to Canvas'}
          className="studio-btn studio-focus p-1 rounded bg-[#151B26] hover:bg-[#00E5FF] text-[#9AA5B8] hover:text-[#07090D] border border-[#212836] shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="mt-2 pt-1.5 border-t border-[#1B2230] flex items-center justify-between text-[10px] font-mono text-[#647087]">
        <span>{template.source}</span>
        <span className="uppercase text-[#9AA5B8]">{template.category}</span>
      </div>
    </div>
  );
};

export const LeftDock: React.FC<LeftDockProps> = ({
  locale,
  pages,
  activePageId,
  blocks,
  selectedBlockUid,
  onAddBlock,
  onSelectBlock,
  onToggleBlockHidden,
  onDeleteBlock,
  onSelectPage,
  onAddPage,
  onDeletePage,
  onApplyPreset,
}) => {
  const [tab, setTab] = useState<'blocks' | 'templates' | 'layers'>('blocks');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<BlockCategory | 'all'>('all');
  const [appliedPresetId, setAppliedPresetId] = useState<string | null>(null);

  const categories: { id: BlockCategory | 'all'; label: string }[] = [
    { id: 'all', label: t(locale, 'allCategories') },
    { id: 'navigation', label: t(locale, 'catNavigation') },
    { id: 'hero', label: t(locale, 'catHero') },
    { id: 'features', label: t(locale, 'catFeatures') },
    { id: 'commerce', label: t(locale, 'catCommerce') },
    { id: 'edtech', label: t(locale, 'catEdtech') },
    { id: 'saas', label: t(locale, 'catSaas') },
    { id: 'forms', label: t(locale, 'catForms') },
    { id: 'footer', label: t(locale, 'catFooter') },
  ];

  const filteredBlocks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOCK_LIBRARY.filter((b) => {
      if (category !== 'all' && b.category !== category) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.nameUz.toLowerCase().includes(q) ||
        b.source.toLowerCase().includes(q) ||
        b.descriptionUz.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <aside className="w-[272px] bg-[#0B0E14] border-r border-[#212836] flex flex-col shrink-0 select-none z-20">
      {/* Dock Tabs */}
      <div className="grid grid-cols-3 border-b border-[#212836] bg-[#07090D]">
        <button
          type="button"
          onClick={() => setTab('blocks')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-medium border-b-2 transition cursor-pointer ${
            tab === 'blocks'
              ? 'border-[#00E5FF] text-[#EDF1F7] bg-[#0B0E14]'
              : 'border-transparent text-[#647087] hover:text-[#9AA5B8]'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>{t(locale, 'blocks')}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('templates')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-medium border-b-2 transition cursor-pointer ${
            tab === 'templates'
              ? 'border-[#00E5FF] text-[#EDF1F7] bg-[#0B0E14]'
              : 'border-transparent text-[#647087] hover:text-[#9AA5B8]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t(locale, 'templates')}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('layers')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-medium border-b-2 transition cursor-pointer ${
            tab === 'layers'
              ? 'border-[#00E5FF] text-[#EDF1F7] bg-[#0B0E14]'
              : 'border-transparent text-[#647087] hover:text-[#9AA5B8]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{t(locale, 'layers')}</span>
        </button>
      </div>

      {/* TAB 1: BLOCKS LIBRARY */}
      {tab === 'blocks' && (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="p-2.5 space-y-2 border-b border-[#212836]">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#647087] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(locale, 'searchBlocks')}
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7] placeholder-[#647087]"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-2 py-0.5 text-[10px] rounded border transition cursor-pointer ${
                    category === cat.id
                      ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF] font-medium'
                      : 'bg-[#10141C] border-[#212836] text-[#9AA5B8] hover:text-[#EDF1F7]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {filteredBlocks.map((tpl) => (
              <DraggableBlockCard key={tpl.id} template={tpl} locale={locale} onAdd={onAddBlock} />
            ))}
            {filteredBlocks.length === 0 && (
              <div className="py-10 text-center text-xs text-[#647087]">
                {locale === 'uz' ? 'Mos blok topilmadi.' : 'No matching blocks.'}
              </div>
            )}
          </div>

          <div className="px-3 py-2 border-t border-[#212836] bg-[#07090D] flex items-center justify-between text-[10px] font-mono text-[#647087] tabular-nums">
            <span>TAILWIND + SHADCN</span>
            <span className="text-[#00E5FF]">{t(locale, 'parametricCombos')}</span>
          </div>
        </div>
      )}

      {/* TAB 2: FULL SITE TEMPLATES */}
      {tab === 'templates' && (
        <div className="flex-1 overflow-y-auto p-2.5 space-y-2.5">
          <div className="text-[11px] text-[#9AA5B8] px-1">
            {locale === 'uz'
              ? 'To‘liq tayyor ko‘p sahifali shablonni 1 bosishda maydonga yuklang:'
              : 'Load a complete multi-block starter site in one click:'}
          </div>
          {STARTER_PRESETS.map((preset) => {
            const isApplied = appliedPresetId === preset.id;
            return (
              <div
                key={preset.id}
                className="bg-[#10141C] border border-[#212836] hover:border-[#2E384B] rounded p-3 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ background: preset.theme.accent }}
                    />
                    <span className="text-xs font-semibold text-[#EDF1F7] truncate">
                      {locale === 'uz' ? preset.nameUz : preset.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#9AA5B8] px-1.5 py-0.5 bg-[#151B26] rounded">
                    {preset.category}
                  </span>
                </div>
                <p className="text-[11px] text-[#9AA5B8] leading-relaxed">
                  {locale === 'uz' ? preset.descriptionUz : preset.descriptionEn}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onApplyPreset(preset);
                    setAppliedPresetId(preset.id);
                    setTimeout(() => setAppliedPresetId(null), 1600);
                  }}
                  className="studio-btn studio-focus w-full py-1.5 text-[11px] font-semibold bg-[#151B26] hover:bg-[#00E5FF] text-[#EDF1F7] hover:text-[#07090D] border border-[#2E384B] hover:border-[#00E5FF] rounded flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isApplied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{locale === 'uz' ? 'Yuklandi' : 'Loaded'}</span>
                    </>
                  ) : (
                    <span>{locale === 'uz' ? 'Shablonni yuklash' : 'Load Template'}</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: PAGES & OUTLINER LAYERS */}
      {tab === 'layers' && (
        <div className="flex-1 flex flex-col min-h-0">
          {/* Pages List */}
          <div className="p-2.5 border-b border-[#212836] space-y-1.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[10px] font-mono uppercase text-[#647087]">{t(locale, 'pages')}</span>
              <button
                type="button"
                onClick={onAddPage}
                className="studio-btn flex items-center gap-1 text-[10px] font-medium text-[#00E5FF] hover:underline cursor-pointer"
              >
                <FilePlus2 className="w-3 h-3" />
                <span>{t(locale, 'addPage')}</span>
              </button>
            </div>
            <div className="space-y-1">
              {pages.map((pg) => {
                const active = pg.id === activePageId;
                return (
                  <div
                    key={pg.id}
                    onClick={() => onSelectPage(pg.id)}
                    className={`flex items-center justify-between px-2 py-1.5 rounded text-xs cursor-pointer ${
                      active
                        ? 'bg-[#151B26] text-[#EDF1F7] border border-[#00E5FF]/50'
                        : 'text-[#9AA5B8] hover:bg-[#10141C] border border-transparent'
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
                );
              })}
            </div>
          </div>

          {/* Outliner Block Hierarchy */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="text-[10px] font-mono uppercase text-[#647087]">OUTLINER TREE</span>
              <span className="text-[10px] font-mono text-[#647087] tabular-nums">
                {blocks.length} {t(locale, 'blocksCount')}
              </span>
            </div>
            {blocks.map((blk, i) => {
              const selected = blk.uid === selectedBlockUid;
              return (
                <div
                  key={blk.uid}
                  onClick={() => onSelectBlock(blk.uid)}
                  className={`group flex items-center justify-between gap-1.5 px-2 py-1.5 rounded text-xs cursor-pointer border ${
                    selected
                      ? 'bg-[#00E5FF]/10 border-[#00E5FF] text-[#EDF1F7]'
                      : 'bg-[#10141C]/60 border-transparent hover:border-[#212836] text-[#9AA5B8]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-mono text-[#647087] tabular-nums w-4">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`truncate ${blk.hidden ? 'line-through opacity-50' : ''}`}>
                      {blk.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 opacity-70 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBlockHidden(blk.uid);
                      }}
                      className="p-1 hover:text-[#EDF1F7]"
                    >
                      {blk.hidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteBlock(blk.uid);
                      }}
                      className="p-1 hover:text-[#EF4444]"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
};
