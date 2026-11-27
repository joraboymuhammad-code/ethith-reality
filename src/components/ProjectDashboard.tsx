import React, { useState } from 'react';
import {
  Plus,
  Search,
  FolderOpen,
  Copy,
  Trash2,
  LogOut,
  Globe,
  Layers,
  Database,
  FileText,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { Locale, SiteProject, StarterSitePreset, UserProfile } from '../types/studio';
import { STARTER_PRESETS } from '../data/starterPresets';
import { countAllNodes } from '../utils/nodeTree';
import { PARAMETRIC_COMBINATIONS_LABEL } from '../data/openSourceLibrary';

interface ProjectDashboardProps {
  locale: Locale;
  user: UserProfile;
  projects: SiteProject[];
  onToggleLocale: () => void;
  onLogout: () => void;
  onOpenProject: (projectId: string) => void;
  onCreateProject: (preset: StarterSitePreset, customName?: string) => void;
  onDuplicateProject: (projectId: string) => void;
  onDeleteProject: (projectId: string) => void;
}

export const ProjectDashboard: React.FC<ProjectDashboardProps> = ({
  locale,
  user,
  projects,
  onToggleLocale,
  onLogout,
  onOpenProject,
  onCreateProject,
  onDuplicateProject,
  onDeleteProject,
}) => {
  const [search, setSearch] = useState('');
  const [newName, setNewName] = useState('');
  const [createOpen, setCreateOpen] = useState(false);

  const filtered = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.tenantId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-screen w-screen bg-[#07090D] text-[#EDF1F7] flex flex-col overflow-hidden">
      {/* Top Workspace Header */}
      <header className="h-14 bg-[#0B0E14] border-b border-[#212836] px-6 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" stroke="#00E5FF" strokeWidth="1.6" />
            <path d="M7 8H17M7 12H14M7 16H17" stroke="#EDF1F7" strokeWidth="1.8" strokeLinecap="square" />
            <rect x="15.5" y="10.8" width="2.5" height="2.4" fill="#00E5FF" />
          </svg>
          <div>
            <div className="text-sm font-semibold leading-none">ETHITH Reality</div>
            <div className="text-[10px] font-mono text-[#647087] mt-0.5">WORKSPACE HUB</div>
          </div>
        </div>

        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search className="w-4 h-4 text-[#647087] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                locale === 'uz'
                  ? 'Loyiha, kategoriya yoki Tenant ID qidirish...'
                  : 'Search projects, categories, or tenant IDs...'
              }
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLocale}
            className="studio-btn flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono text-[#9AA5B8] bg-[#10141C] border border-[#212836] rounded cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="studio-btn flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#00E5FF] hover:bg-[#33ECFF] text-[#07090D] rounded cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{locale === 'uz' ? 'Yangi sayt' : 'New Site'}</span>
          </button>

          <div className="flex items-center gap-2 pl-2 border-l border-[#212836]">
            <div className="w-7 h-7 rounded bg-[#151B26] border border-[#00E5FF]/50 flex items-center justify-center text-[11px] font-mono font-bold text-[#00E5FF]">
              {user.avatarInitials}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-medium leading-none">{user.name}</div>
              <div className="text-[10px] font-mono text-[#647087] mt-0.5">{user.role}</div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              title={locale === 'uz' ? 'Chiqish' : 'Sign Out'}
              className="p-1.5 text-[#9AA5B8] hover:text-[#EF4444] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Body */}
      <div className="flex-1 overflow-y-auto p-6 sm:p-8">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Quick Telemetry Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: <FolderOpen className="w-4 h-4 text-[#00E5FF]" />, val: String(projects.length), label: locale === 'uz' ? 'Faol loyihalar' : 'Active Sites' },
              { icon: <Sparkles className="w-4 h-4 text-[#A78BFA]" />, val: PARAMETRIC_COMBINATIONS_LABEL, label: locale === 'uz' ? 'Ochiq blok variantlari' : 'Open-Source Block Variants' },
              { icon: <FileText className="w-4 h-4 text-[#F59E0B]" />, val: 'PDF + Audio', label: locale === 'uz' ? 'Interaktiv EdTech lab' : 'Interactive EdTech Lab' },
              { icon: <Database className="w-4 h-4 text-[#22C55E]" />, val: 'SQL + RBAC', label: locale === 'uz' ? 'Multi-Tenant & Webhooks' : 'Multi-Tenant & Webhooks' },
            ].map((s) => (
              <div key={s.label} className="bg-[#0B0E14] border border-[#212836] rounded p-4 flex items-center gap-3.5">
                <div className="p-2.5 bg-[#10141C] border border-[#212836] rounded">{s.icon}</div>
                <div>
                  <div className="text-base font-bold font-mono tabular-nums text-[#EDF1F7]">{s.val}</div>
                  <div className="text-[11px] text-[#9AA5B8]">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* My Projects Grid */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#EDF1F7]">
                {locale === 'uz' ? 'Mening loyihalarim' : 'Your Sites & Workspaces'}
              </h2>
              <span className="text-xs font-mono text-[#647087] tabular-nums">
                {filtered.length} {locale === 'uz' ? 'ta loyiha' : 'projects'}
              </span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((proj) => {
                const nodeCount = proj.pages.reduce((sum, pg) => sum + countAllNodes(pg.nodes), 0);
                return (
                  <div
                    key={proj.id}
                    className="group bg-[#0B0E14] border border-[#212836] hover:border-[#00E5FF]/70 rounded-md overflow-hidden flex flex-col transition"
                  >
                    {/* Visual Wireframe Preview Header */}
                    <div
                      onClick={() => onOpenProject(proj.id)}
                      className="h-40 p-4 cursor-pointer relative overflow-hidden border-b border-[#212836]"
                      style={{
                        background:
                          proj.theme.mode === 'dark'
                            ? 'linear-gradient(145deg, #0D111A 0%, #07090D 100%)'
                            : '#F8FAFC',
                      }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="px-2 py-0.5 text-[10px] font-mono font-semibold rounded-sm"
                          style={{ background: proj.theme.accent, color: '#07090D' }}
                        >
                          {proj.category}
                        </span>
                        <span className="text-[10px] font-mono text-[#647087]">{proj.pages.length} pages</span>
                      </div>
                      <div className="space-y-2 opacity-85">
                        <div className="h-3 w-3/4 rounded-sm" style={{ background: proj.theme.mode === 'dark' ? '#243045' : '#CBD5E1' }} />
                        <div className="h-2 w-1/2 rounded-sm" style={{ background: proj.theme.mode === 'dark' ? '#192233' : '#E2E8F0' }} />
                        <div className="grid grid-cols-3 gap-2 pt-3">
                          <div className="h-12 rounded-sm border" style={{ borderColor: proj.theme.accent + '55', background: proj.theme.mode === 'dark' ? '#111622' : '#FFFFFF' }} />
                          <div className="h-12 rounded-sm border" style={{ borderColor: proj.theme.mode === 'dark' ? '#212836' : '#E2E8F0', background: proj.theme.mode === 'dark' ? '#111622' : '#FFFFFF' }} />
                          <div className="h-12 rounded-sm border" style={{ borderColor: proj.theme.mode === 'dark' ? '#212836' : '#E2E8F0', background: proj.theme.mode === 'dark' ? '#111622' : '#FFFFFF' }} />
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-[#00E5FF]/0 group-hover:bg-[#00E5FF]/5 transition flex items-end justify-end p-3">
                        <span className="opacity-0 group-hover:opacity-100 transition px-2.5 py-1 bg-[#00E5FF] text-[#07090D] text-[11px] font-semibold rounded flex items-center gap-1">
                          <span>{locale === 'uz' ? 'Designer’da ochish' : 'Open Designer'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    {/* Card Meta & Controls */}
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-[#EDF1F7] truncate">{proj.name}</div>
                        <div className="text-[11px] font-mono text-[#647087] mt-1 flex items-center gap-2">
                          <span>{proj.tenantId}</span>
                          <span>·</span>
                          <span>{nodeCount} nodes</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1B2230]">
                        <button
                          type="button"
                          onClick={() => onOpenProject(proj.id)}
                          className="studio-btn flex items-center gap-1.5 text-xs font-semibold text-[#00E5FF] hover:underline cursor-pointer"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>{locale === 'uz' ? 'Studiyani ochish' : 'Open Studio'}</span>
                        </button>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onDuplicateProject(proj.id)}
                            title={locale === 'uz' ? 'Nusxalash' : 'Duplicate'}
                            className="p-1.5 text-[#9AA5B8] hover:text-[#EDF1F7] cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          {projects.length > 1 && (
                            <button
                              type="button"
                              onClick={() => onDeleteProject(proj.id)}
                              title={locale === 'uz' ? 'O‘chirish' : 'Delete'}
                              className="p-1.5 text-[#9AA5B8] hover:text-[#EF4444] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Starter Templates Section */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-[#EDF1F7]">
              {locale === 'uz' ? 'Tayyor shablondan tez yaratish' : 'Start from a Universal Template'}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {STARTER_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  className="bg-[#0B0E14] border border-[#212836] hover:border-[#2E384B] rounded-md p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: preset.accent }} />
                        <span className="text-sm font-semibold text-[#EDF1F7]">
                          {locale === 'uz' ? preset.nameUz : preset.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#151B26] text-[#9AA5B8] rounded">
                        {preset.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#9AA5B8] leading-relaxed">
                      {locale === 'uz' ? preset.descriptionUz : preset.descriptionEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCreateProject(preset)}
                    className="studio-btn w-full py-2 text-xs font-semibold bg-[#151B26] hover:bg-[#00E5FF] text-[#EDF1F7] hover:text-[#07090D] border border-[#2E384B] hover:border-[#00E5FF] rounded cursor-pointer"
                  >
                    {locale === 'uz' ? '+ Ushbu shablondan yaratish' : '+ Create from Template'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Create New Site Modal */}
      {createOpen && (
        <div
          onClick={() => setCreateOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#0B0E14] border border-[#2E384B] rounded-md p-6 space-y-5 shadow-2xl"
          >
            <h3 className="text-base font-semibold text-[#EDF1F7]">
              {locale === 'uz' ? 'Yangi loyiha yaratish' : 'Create New Website Project'}
            </h3>
            <label className="block space-y-1.5">
              <span className="text-xs text-[#9AA5B8]">
                {locale === 'uz' ? 'Loyiha nomi' : 'Project Name'}
              </span>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Masalan: Zukko Academy 2026"
                className="w-full px-3 py-2 text-sm bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
              />
            </label>
            <div className="grid grid-cols-2 gap-2.5 max-h-64 overflow-y-auto">
              {STARTER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    onCreateProject(preset, newName);
                    setNewName('');
                    setCreateOpen(false);
                  }}
                  className="studio-btn p-3 bg-[#10141C] hover:bg-[#151B26] border border-[#212836] hover:border-[#00E5FF] rounded text-left space-y-1 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#EDF1F7]">
                    <span className="w-2 h-2 rounded-full" style={{ background: preset.accent }} />
                    <span className="truncate">{locale === 'uz' ? preset.nameUz : preset.name}</span>
                  </div>
                  <div className="text-[10px] font-mono text-[#647087]">{preset.category}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
