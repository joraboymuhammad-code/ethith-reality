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
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';
import { Locale, UserProfile, WorkspaceMode } from '../types/studio';
import { t } from '../i18n/strings';

interface TopBarProps {
  user: UserProfile;
  projectName: string;
  tenantId: string;
  mode: WorkspaceMode;
  locale: Locale;
  canUndo: boolean;
  canRedo: boolean;
  onBackToDashboard: () => void;
  onModeChange: (mode: WorkspaceMode) => void;
  onProjectNameChange: (name: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onToggleLocale: () => void;
  onOpenLibrary: () => void;
  onOpenCommand: () => void;
  onOpenPreview: () => void;
  onDownloadZip: () => void;
  onOpenPublish: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  user,
  projectName,
  tenantId,
  mode,
  locale,
  canUndo,
  canRedo,
  onBackToDashboard,
  onModeChange,
  onProjectNameChange,
  onUndo,
  onRedo,
  onToggleLocale,
  onOpenLibrary,
  onOpenCommand,
  onOpenPreview,
  onDownloadZip,
  onOpenPublish,
}) => {
  const workspaces: { id: WorkspaceMode; short: string; full: string; icon: React.ReactNode }[] = [
    { id: 'canvas', short: 'Canvas', full: t(locale, 'modeCanvas'), icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'pdf', short: 'PDF', full: t(locale, 'modePdf'), icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'data', short: 'SQL', full: t(locale, 'modeData'), icon: <Database className="w-3.5 h-3.5" /> },
    { id: 'rbac', short: 'RBAC', full: t(locale, 'modeRbac'), icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'code', short: 'Kod', full: t(locale, 'modeCode'), icon: <Code2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="h-11 w-full bg-[#0B0E14] border-b border-[#212836] px-2.5 flex items-center justify-between gap-2 select-none shrink-0 z-40">
      {/* Left: Dashboard + Project Name + Undo/Redo */}
      <div className="flex items-center gap-1.5 min-w-0 shrink">
        <button
          type="button"
          onClick={onBackToDashboard}
          title={locale === 'uz' ? 'Loyihalar markazi' : 'Project Dashboard'}
          className="studio-btn flex items-center gap-1.5 px-2 py-1 rounded bg-[#10141C] hover:bg-[#151B26] border border-[#212836] text-[#EDF1F7] text-[11px] font-medium shrink-0 cursor-pointer"
        >
          <LayoutDashboard className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span className="hidden 2xl:inline">Dashboard</span>
        </button>

        <input
          value={projectName}
          onChange={(e) => onProjectNameChange(e.target.value)}
          aria-label="Project Name"
          className="bg-transparent text-xs font-semibold text-[#EDF1F7] hover:bg-[#151B26] focus:bg-[#151B26] px-1.5 py-1 rounded border border-transparent focus:border-[#00E5FF] focus:outline-none w-24 sm:w-32 xl:w-40 truncate"
        />

        <span
          title="Multi-Tenant Isolation ID"
          className="hidden 2xl:inline-flex items-center gap-1.5 px-1.5 py-0.5 text-[10px] font-mono text-[#9AA5B8] bg-[#10141C] border border-[#212836] rounded tabular-nums shrink-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
          {tenantId}
        </span>

        <div className="flex items-center border-l border-[#212836] pl-1 gap-0.5 shrink-0">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            className="studio-btn p-1 rounded text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26] disabled:opacity-30 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo (Ctrl+Shift+Z)"
            className="studio-btn p-1 rounded text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26] disabled:opacity-30 cursor-pointer"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center: All 5 Studio Workspaces ALWAYS visible without clipping */}
      <nav
        aria-label="Studio Workspaces"
        className="flex items-center bg-[#07090D] border border-[#212836] p-0.5 rounded shrink-0"
      >
        {workspaces.map((ws) => {
          const active = mode === ws.id;
          return (
            <button
              key={ws.id}
              type="button"
              onClick={() => onModeChange(ws.id)}
              title={ws.full}
              className={`studio-btn flex items-center gap-1 px-2 xl:px-2.5 py-1 text-[11px] font-medium rounded-sm whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#EDF1F7] text-[#07090D] font-semibold'
                  : 'text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26]'
              }`}
            >
              {ws.icon}
              <span className="hidden xl:inline">{ws.full}</span>
              <span className="inline xl:hidden">{ws.short}</span>
            </button>
          );
        })}
      </nav>

      {/* Right: 276K+ Blocks (Always Visible), Command, Locale, Preview, ZIP, Publish */}
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onOpenLibrary}
          title="Open 276,480+ Open-Source Blocks Library (L)"
          className="studio-btn flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-[#00E5FF]/12 border border-[#00E5FF]/60 text-[#00E5FF] hover:bg-[#00E5FF]/20 rounded cursor-pointer whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden xl:inline">276K+ Blocks</span>
          <span className="inline xl:hidden">Blocks</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommand}
          title="Find anything (Ctrl+K)"
          className="studio-btn hidden 2xl:flex items-center gap-1 px-2 py-1 text-[11px] font-mono text-[#9AA5B8] bg-[#10141C] border border-[#212836] hover:text-white rounded cursor-pointer"
        >
          <Search className="w-3 h-3" />
          <span>Ctrl+K</span>
        </button>

        <button
          type="button"
          onClick={onToggleLocale}
          title="Language (UZ / EN)"
          className="studio-btn flex items-center gap-1 px-1.5 py-1 text-[10px] font-mono text-[#9AA5B8] hover:text-white bg-[#10141C] border border-[#212836] rounded cursor-pointer"
        >
          <Globe className="w-3 h-3" />
          <span>{locale.toUpperCase()}</span>
        </button>

        <button
          type="button"
          onClick={onOpenPreview}
          title={t(locale, 'previewMode')}
          className="studio-btn p-1.5 text-[#9AA5B8] hover:text-white bg-[#10141C] border border-[#212836] rounded cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onDownloadZip}
          title={t(locale, 'exportZip')}
          className="studio-btn hidden sm:flex items-center p-1.5 text-[#EDF1F7] bg-[#10141C] border border-[#212836] rounded cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onOpenPublish}
          className="studio-btn flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#00E5FF] text-[#07090D] hover:bg-[#33ECFF] rounded cursor-pointer whitespace-nowrap"
        >
          <Rocket className="w-3.5 h-3.5 shrink-0" />
          <span>{t(locale, 'publish')}</span>
        </button>

        <div
          title={`${user.name} (${user.role})`}
          className="hidden lg:flex w-7 h-7 rounded bg-[#151B26] border border-[#2E384B] items-center justify-center text-[10px] font-mono font-bold text-[#00E5FF] shrink-0"
        >
          {user.avatarInitials}
        </div>
      </div>
    </header>
  );
};
