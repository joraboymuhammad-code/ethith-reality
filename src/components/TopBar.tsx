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
  const workspaces: { id: WorkspaceMode; label: string; icon: React.ReactNode }[] = [
    { id: 'canvas', label: t(locale, 'modeCanvas'), icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'pdf', label: t(locale, 'modePdf'), icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'data', label: t(locale, 'modeData'), icon: <Database className="w-3.5 h-3.5" /> },
    { id: 'rbac', label: t(locale, 'modeRbac'), icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'code', label: t(locale, 'modeCode'), icon: <Code2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="h-11 bg-[#0B0E14] border-b border-[#212836] px-2.5 flex items-center justify-between gap-2.5 select-none shrink-0 z-40">
      {/* Left: Back to Dashboard + Project Name + Undo/Redo */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onBackToDashboard}
          title={locale === 'uz' ? 'Loyihalar markaziga qaytish' : 'Back to Project Dashboard'}
          className="studio-btn flex items-center gap-1.5 px-2 py-1 rounded bg-[#10141C] hover:bg-[#151B26] border border-[#212836] text-[#EDF1F7] text-[11px] font-medium shrink-0 cursor-pointer"
        >
          <LayoutDashboard className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span className="hidden xl:inline">Dashboard</span>
        </button>

        <input
          value={projectName}
          onChange={(e) => onProjectNameChange(e.target.value)}
          aria-label="Project Name"
          className="bg-transparent text-xs font-semibold text-[#EDF1F7] hover:bg-[#151B26] focus:bg-[#151B26] px-1.5 py-1 rounded border border-transparent focus:border-[#00E5FF] focus:outline-none w-28 sm:w-40 truncate"
        />

        <span
          title="Multi-Tenant Isolation ID"
          className="hidden 2xl:inline-flex items-center gap-1.5 px-1.5 py-0.5 text-[10px] font-mono text-[#9AA5B8] bg-[#10141C] border border-[#212836] rounded tabular-nums"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
          {tenantId}
        </span>

        <div className="hidden md:flex items-center border-l border-[#212836] pl-1.5 gap-0.5">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            className="studio-btn p-1.5 rounded text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26] disabled:opacity-30 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo (Ctrl+Shift+Z)"
            className="studio-btn p-1.5 rounded text-[#9AA5B8] hover:text-[#EDF1F7] hover:bg-[#151B26] disabled:opacity-30 cursor-pointer"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center: Studio Workspace Switcher */}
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
              className={`studio-btn flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-sm whitespace-nowrap cursor-pointer ${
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

      {/* Right: 100k+ Blocks, Command, Locale, Preview, ZIP, Publish, Avatar */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onOpenLibrary}
          className="studio-btn hidden lg:flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-[#00E5FF]/12 border border-[#00E5FF]/60 text-[#00E5FF] hover:bg-[#00E5FF]/20 rounded cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>276K+ Blocks</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommand}
          title="Find anything (Ctrl+K)"
          className="studio-btn hidden xl:flex items-center gap-1 px-2 py-1 text-[11px] font-mono text-[#9AA5B8] bg-[#10141C] border border-[#212836] hover:text-white rounded cursor-pointer"
        >
          <Search className="w-3 h-3" />
          <span>Ctrl+K</span>
        </button>

        <button
          type="button"
          onClick={onToggleLocale}
          className="studio-btn flex items-center gap-1 px-2 py-1 text-[11px] font-mono text-[#9AA5B8] hover:text-white bg-[#10141C] border border-[#212836] rounded cursor-pointer"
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
          className="studio-btn hidden sm:flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#EDF1F7] bg-[#10141C] border border-[#212836] rounded cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onOpenPublish}
          className="studio-btn flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold bg-[#00E5FF] text-[#07090D] hover:bg-[#33ECFF] rounded cursor-pointer"
        >
          <Rocket className="w-3.5 h-3.5" />
          <span>{t(locale, 'publish')}</span>
        </button>

        <div
          title={`${user.name} (${user.role})`}
          className="hidden md:flex w-7 h-7 rounded bg-[#151B26] border border-[#2E384B] items-center justify-center text-[10px] font-mono font-bold text-[#00E5FF]"
        >
          {user.avatarInitials}
        </div>
      </div>
    </header>
  );
};
