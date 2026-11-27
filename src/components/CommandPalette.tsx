import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Layers, FileText, Database, ShieldCheck, Code2, Plus, Rocket } from 'lucide-react';
import { Locale, WorkspaceMode } from '../types/studio';
import { BLOCK_LIBRARY } from '../data/blockLibrary';

interface CommandPaletteProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onSwitchMode: (mode: WorkspaceMode) => void;
  onAddBlock: (templateId: string) => void;
  onOpenPublish: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  locale,
  onClose,
  onSwitchMode,
  onAddBlock,
  onOpenPublish,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: 'ws-canvas',
        group: 'Workspace',
        label: 'Canvas Studio (Page Builder)',
        icon: <Layers className="w-3.5 h-3.5 text-[#00E5FF]" />,
        action: () => onSwitchMode('canvas'),
      },
      {
        id: 'ws-pdf',
        group: 'Workspace',
        label: 'PDF Overlay Studio (EdTech)',
        icon: <FileText className="w-3.5 h-3.5 text-[#F59E0B]" />,
        action: () => onSwitchMode('pdf'),
      },
      {
        id: 'ws-data',
        group: 'Workspace',
        label: 'SQL / Data Engine (Directus)',
        icon: <Database className="w-3.5 h-3.5 text-[#22C55E]" />,
        action: () => onSwitchMode('data'),
      },
      {
        id: 'ws-rbac',
        group: 'Workspace',
        label: 'RBAC & Webhooks (Strapi / Eskiz / Telegram)',
        icon: <ShieldCheck className="w-3.5 h-3.5 text-[#A78BFA]" />,
        action: () => onSwitchMode('rbac'),
      },
      {
        id: 'ws-code',
        group: 'Workspace',
        label: 'Clean Code Compiler',
        icon: <Code2 className="w-3.5 h-3.5 text-[#9AA5B8]" />,
        action: () => onSwitchMode('code'),
      },
      {
        id: 'act-publish',
        group: 'Deploy',
        label: locale === 'uz' ? 'GitHub Pages’ga Publish qilish' : 'Publish to GitHub Pages',
        icon: <Rocket className="w-3.5 h-3.5 text-[#00E5FF]" />,
        action: () => onOpenPublish(),
      },
    ];

    const blockCmds: CommandItem[] = BLOCK_LIBRARY.map((b) => ({
      id: `blk-${b.id}`,
      group: 'Insert Block',
      label: `${locale === 'uz' ? b.nameUz : b.name} (${b.source})`,
      icon: <Plus className="w-3.5 h-3.5 text-[#9AA5B8]" />,
      action: () => {
        onSwitchMode('canvas');
        onAddBlock(b.id);
      },
    }));

    const q = query.trim().toLowerCase();
    const all = [...base, ...blockCmds];
    if (!q) return all.slice(0, 12);
    return all.filter((item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q));
  }, [query, locale, onSwitchMode, onAddBlock, onOpenPublish]);

  if (!open) return null;

  const runItem = (item: CommandItem) => {
    item.action();
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 flex items-start justify-center pt-20 px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#0B0E14] border border-[#2E384B] rounded-md shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-[#212836]">
          <Search className="w-4 h-4 text-[#00E5FF] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => Math.min(items.length - 1, i + 1));
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) => Math.max(0, i - 1));
              }
              if (e.key === 'Enter' && items[activeIndex]) {
                e.preventDefault();
                runItem(items[activeIndex]);
              }
            }}
            placeholder={
              locale === 'uz'
                ? 'Buyruq, modul yoki blok nomini yozing...'
                : 'Type a workspace, action, or block name...'
            }
            className="flex-1 bg-transparent text-sm text-[#EDF1F7] placeholder-[#647087] focus:outline-none"
          />
          <span className="text-[10px] font-mono text-[#647087] border border-[#212836] px-1.5 py-0.5 rounded">
            ESC
          </span>
        </div>

        <div className="max-h-80 overflow-y-auto py-1.5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => runItem(item)}
              onMouseEnter={() => setActiveIndex(idx)}
              className={`w-full px-3.5 py-2 flex items-center justify-between text-xs cursor-pointer ${
                idx === activeIndex
                  ? 'bg-[#151B26] text-[#EDF1F7]'
                  : 'text-[#9AA5B8] hover:bg-[#10141C]'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                {item.icon}
                <span className="truncate">{item.label}</span>
              </span>
              <span className="text-[10px] font-mono text-[#647087] ml-3 shrink-0">
                {item.group}
              </span>
            </button>
          ))}
          {items.length === 0 && (
            <div className="py-8 text-center text-xs text-[#647087]">Hech narsa topilmadi.</div>
          )}
        </div>
      </div>
    </div>
  );
};
