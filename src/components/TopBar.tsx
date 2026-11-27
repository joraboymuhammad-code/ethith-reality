import React from 'react';
import {
  Layers,
  FileText,
  Database,
  ShieldCheck,
  Code2,
  Undo2,
  Redo2,
  Rocket,
  Download,
  ExternalLink,
  Search,
  Globe,
} from 'lucide-react';
import { Locale, WorkspaceMode } from '../types/studio';
import { t } from '../i18n/strings';

interface TopBarProps {
  projectName: string;
  tenantId: string;
  mode: WorkspaceMode;
  locale: Locale;
  canUndo: boolean;
  canRedo: boolean;
  onModeChange: (mode: WorkspaceMode) => void;
  onProjectNameChange: (name: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onToggleLocale: () => void;
  onOpenCommand: () => void;
  onOpenPreview: () => void;
  onDownloadZip: () => void;
  onOpenPublish: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  projectName,
  tenantId,
  mode,
  locale,
  canUndo,
  canRedo,
  onModeChange,
  onProjectNameChange,
  onUndo,
  onRedo,
  onToggleLocale,
  onOpenCommand,
  onOpenPreview,
  onDownloadZip,
  onOpenPublish,
}) => {
  const workspaces: { id: WorkspaceMode; label: string; icon: React.ReactNode }[] = [
    { id: 'canvas', label: t(locale, 'modeCanvas'), icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'pdf', label: t(locale, 'modePdf'), icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'data', label: t(locale, 'modeData'), icon: <Database className="w-3.5 h-3.5" /> },
    { id: 'rbac', label: t(locale, 'modeRbac'), icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'code', label: t(locale, 'modeCode'), icon: <Code2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="h-11 bg-[#0B0E14] border-b border-[#212836] px-3 flex items-center justify-between gap-3 select-none shrink-0 z-40">
      {/* Left: Brand emblem + project title + undo/redo */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="2" y="2" width="20" height="20" stroke="#00E5FF" strokeWidth="1.6" />
            <path d="M7 8H17M7 12H14M7 16H17" stroke="#EDF1F7" strokeWidth="1.8" strokeLinecap="square" />
            <rect x="15.5" y="10.8" width="2.5" height="2.4" fill="#00E5FF" />
          </svg>
          <span className="font-semibold text-xs tracking-tight text-[#EDF1F7] hidden xl:inline">
            ETHITH Reality
          </span>
        </div>

        <span className="text-[#2E384B]">/</span>

        <input
          value={projectName}
          onChange={(e) => onProjectNameChange(e.target.value)}
          aria-label="Project Name"
          className="bg-transparent text-xs font-medium text-[#EDF1F7] hover:bg-[#151B26] focus:bg-[#151B26] px-1.5 py-1 rounded border border-transparent focus:border-[#00E5FF] focus:outline-none w-32 sm:w-40 truncate"
        />

        <span
          title="Multi-Tenant Isolation ID"
          className="hidden 2xl:inline-flex items-center gap-1.5 px-1.5 py-0.5 text-[10px] font-mono text-[#9AA5B8] bg-[#10141C] border border-[#212836] rounded tabular-nums"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
          {tenantId}
        </span>

        <div className="hidden md:flex items-center border-l border-[#212836] pl-2 gap-0.5">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title={`${t(locale, 'undo')} (Ctrl+Z)`}
            className="studio-btn studio-focus p-1.5 rounded text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26] disabled:opacity-30 disabled:pointer-events-none"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title={`${t(locale, 'redo')} (Ctrl+Shift+Z)`}
            className="studio-btn studio-focus p-1.5 rounded text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26] disabled:opacity-30 disabled:pointer-events-none"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center: Studio Workspace Switcher (Blender/Unreal style) */}
      <nav
        aria-label="Studio Workspaces"
        className="flex items-center bg-[#07090D] border border-[#212836] p-0.5 rounded overflow-x-auto max-w-full"
      >
        {workspaces.map((ws) => {
          const active = mode === ws.id;
          return (
            <button
              key={ws.id}
              type="button"
              onClick={() => onModeChange(ws.id)}
              className={`studio-btn studio-focus flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-sm whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#EDF1F7] text-[#07090D] font-semibold'
                  : 'text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26]'
              }`}
            >
              {ws.icon}
              <span className="hidden sm:inline">{ws.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right: Command Palette, Locale, Preview, Export, Publish */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onOpenCommand}
          title={t(locale, 'commandPalette')}
          className="studio-btn studio-focus hidden lg:flex items-center gap-1.5 px-2 py-1 text-[11px] font-mono text-[#9AA5B8] bg-[#10141C] border border-[#212836] hover:border-[#2E384B] hover:text-[#EDF1F7] rounded cursor-pointer"
        >
          <Search className="w-3 h-3" />
          <span>Ctrl+K</span>
        </button>

        <button
          type="button"
          onClick={onToggleLocale}
          title="Switch Language (UZ / EN)"
          className="studio-btn studio-focus flex items-center gap-1 px-2 py-1 text-[11px] font-mono text-[#9AA5B8] hover:text-[#EDF1F7] bg-[#10141C] border border-[#212836] rounded cursor-pointer"
        >
          <Globe className="w-3 h-3" />
          <span>{locale.toUpperCase()}</span>
        </button>

        <button
          type="button"
          onClick={onOpenPreview}
          title={t(locale, 'previewMode')}
          className="studio-btn studio-focus p-1.5 text-[#9AA5B8] hover:text-[#EDF1F7] bg-[#10141C] border border-[#212836] hover:border-[#2E384B] rounded cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onDownloadZip}
          title={t(locale, 'exportZip')}
          className="studio-btn studio-focus hidden sm:flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-[#EDF1F7] bg-[#10141C] border border-[#212836] hover:border-[#2E384B] rounded cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">ZIP</span>
        </button>

        <button
          type="button"
          onClick={onOpenPublish}
          className="studio-btn studio-focus flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold bg-[#00E5FF] text-[#07090D] hover:bg-[#33ECFF] rounded cursor-pointer"
        >
          <Rocket className="w-3.5 h-3.5" />
          <span>{t(locale, 'publish')}</span>
        </button>
      </div>
    </header>
  );
};
