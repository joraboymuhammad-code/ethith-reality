import React, { useState } from 'react';
import { ArrowRight, KeyRound, Layers, Database, FileText, ShieldCheck, Globe } from 'lucide-react';
import { Locale, RoleId, UserProfile } from '../types/studio';
import { PARAMETRIC_COMBINATIONS_LABEL } from '../data/openSourceLibrary';

interface EntryPortalProps {
  locale: Locale;
  onToggleLocale: () => void;
  onEnter: (profile: UserProfile, githubPat?: string) => void;
}

export const EntryPortal: React.FC<EntryPortalProps> = ({
  locale,
  onToggleLocale,
  onEnter,
}) => {
  const [name, setName] = useState('Muhammad');
  const [email, setEmail] = useState('muhammad@ethith.uz');
  const [role, setRole] = useState<RoleId>('super_admin');
  const [githubPat, setGithubPat] = useState(() => localStorage.getItem('ethith_gh_pat_local') ?? '');
  const [showPat, setShowPat] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || 'Muhammad';
    const initials = cleanName
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    if (githubPat.trim()) {
      localStorage.setItem('ethith_gh_pat_local', githubPat.trim());
    }

    onEnter(
      {
        name: cleanName,
        email: email.trim() || 'studio@ethith.uz',
        role,
        avatarInitials: initials || 'ET',
      },
      githubPat.trim() || undefined
    );
  };

  return (
    <div className="min-h-screen w-screen bg-[#07090D] text-[#EDF1F7] flex flex-col lg:flex-row overflow-auto">
      {/* Left: Auth & Studio Entry Column */}
      <div className="w-full lg:w-[500px] xl:w-[540px] bg-[#0B0E14] border-b lg:border-b-0 lg:border-r border-[#212836] p-8 sm:p-12 flex flex-col justify-between shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" stroke="#00E5FF" strokeWidth="1.6" />
              <path d="M7 8H17M7 12H14M7 16H17" stroke="#EDF1F7" strokeWidth="1.8" strokeLinecap="square" />
              <rect x="15.5" y="10.8" width="2.5" height="2.4" fill="#00E5FF" />
            </svg>
            <span className="font-semibold text-base tracking-tight">ETHITH Reality</span>
          </div>
          <button
            type="button"
            onClick={onToggleLocale}
            className="studio-btn flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-[#9AA5B8] hover:text-[#EDF1F7] bg-[#10141C] border border-[#212836] rounded cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{locale.toUpperCase()}</span>
          </button>
        </div>

        <div className="my-10 space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-[#EDF1F7] leading-tight">
              {locale === 'uz'
                ? 'Studiyaga kirish'
                : 'Enter ETHITH Reality Studio'}
            </h1>
            <p className="text-sm text-[#9AA5B8] leading-relaxed">
              {locale === 'uz'
                ? 'Webflow darajasidagi vizual muharrir, Figma erkinligi, 100 000+ ochiq bloklar, PDF Overlay va Directus SQL yadrosi — bitta brauzerda.'
                : 'Webflow precision, Figma canvas freedom, 100,000+ open-source block variants, PDF Overlay, and SQL/RBAC engine in one studio.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#9AA5B8]">
                {locale === 'uz' ? 'Ismingiz / Studio nomi' : 'Your Name / Studio'}
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#9AA5B8]">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
              />
            </label>

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-[#9AA5B8]">
                {locale === 'uz' ? 'Ishchi rol (RBAC)' : 'Workspace Role'}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'super_admin', label: 'Super Admin' },
                    { id: 'teacher', label: locale === 'uz' ? 'O‘qituvchi / EdTech' : 'Educator' },
                    { id: 'client', label: locale === 'uz' ? 'Dizayner / Biznes' : 'Designer' },
                    { id: 'student', label: locale === 'uz' ? 'Dasturchi' : 'Developer' },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`studio-btn py-2 px-3 text-xs font-medium rounded border text-left cursor-pointer ${
                      role === r.id
                        ? 'bg-[#00E5FF]/12 border-[#00E5FF] text-[#00E5FF]'
                        : 'bg-[#10141C] border-[#212836] text-[#9AA5B8] hover:text-[#EDF1F7]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowPat((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-mono text-[#9AA5B8] hover:text-[#00E5FF] cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>
                  {showPat
                    ? locale === 'uz'
                      ? 'GitHub Tokenni yashirish'
                      : 'Hide GitHub Token'
                    : locale === 'uz'
                      ? 'GitHub Pages uchun Token ulash (ixtiyoriy)'
                      : 'Connect GitHub PAT for 1-Click Publish (optional)'}
                </span>
              </button>
              {showPat && (
                <input
                  type="password"
                  value={githubPat}
                  onChange={(e) => setGithubPat(e.target.value)}
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                  className="mt-2 w-full px-3.5 py-2 text-xs font-mono bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
                />
              )}
            </div>

            <button
              type="submit"
              className="studio-btn w-full py-3 px-4 bg-[#00E5FF] hover:bg-[#33ECFF] text-[#07090D] font-semibold text-sm rounded flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{locale === 'uz' ? 'Loyihalar markaziga kirish' : 'Open Workspace Hub'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#647087] border-t border-[#212836] pt-4">
          <span>ETHITH ENGINE v2.0</span>
          <span>100% BROWSER · GITHUB CDN</span>
        </div>
      </div>

      {/* Right: Interactive Live Studio Blueprint Preview */}
      <div className="flex-1 canvas-dot-grid p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono text-[#9AA5B8] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span>RUNTIME ONLINE · MULTI-TENANT READY</span>
          </div>
          <div className="text-xs font-mono text-[#00E5FF] tabular-nums">
            {PARAMETRIC_COMBINATIONS_LABEL} OPEN-SOURCE BLOCK VARIANTS
          </div>
        </div>

        {/* Visual Mockup of the Real Webflow+Figma Studio Architecture */}
        <div className="my-8 max-w-4xl w-full mx-auto bg-[#0B0E14] border border-[#2E384B] rounded-md shadow-[0_32px_90px_rgba(0,0,0,0.7)] overflow-hidden">
          <div className="h-9 bg-[#07090D] border-b border-[#212836] px-3.5 flex items-center justify-between text-[11px] font-mono text-[#9AA5B8]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2E384B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#2E384B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#2E384B]" />
              <span className="ml-2 text-[#EDF1F7]">ETHITH Designer — Home / 1280px</span>
            </div>
            <span className="text-[#00E5FF]">AUTO-LAYOUT + BOX MODEL</span>
          </div>

          <div className="grid sm:grid-cols-12 min-h-[340px]">
            {/* Mini Navigator */}
            <div className="sm:col-span-3 border-r border-[#212836] p-3 space-y-1.5 text-[11px] font-mono bg-[#0B0E14]">
              <div className="text-[10px] text-[#647087] pb-1">NAVIGATOR</div>
              <div className="text-[#9AA5B8]">▸ Header / Nav</div>
              <div className="text-[#00E5FF] bg-[#00E5FF]/10 px-1.5 py-1 rounded">▾ Hero Section</div>
              <div className="pl-3 text-[#EDF1F7]">• H1 Headline</div>
              <div className="pl-3 text-[#9AA5B8]">• P Subcopy</div>
              <div className="pl-3 text-[#9AA5B8]">• Button CTA</div>
              <div className="text-[#9AA5B8]">▸ PDF Overlay Lab</div>
              <div className="text-[#9AA5B8]">▸ Click/Payme Pricing</div>
            </div>

            {/* Mini Artboard */}
            <div className="sm:col-span-6 p-5 bg-[#07090D] flex flex-col justify-center gap-4">
              <div className="border border-[#00E5FF] p-4 relative bg-[#0F1420]">
                <span className="absolute -top-2.5 left-2 px-1.5 bg-[#00E5FF] text-[#07090D] text-[9px] font-mono font-bold">
                  H1 · 48px · EDIT INLINE
                </span>
                <div className="text-lg font-bold text-[#EDF1F7] leading-snug">
                  Har qanday elementni bosing, tahrirlang va 1 soniyada Publish qiling
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[#10141C] border border-[#212836] rounded text-xs">
                  <div className="text-[#00E5FF] font-mono text-[10px]">MARGIN / PADDING</div>
                  <div className="text-[#EDF1F7] font-medium mt-1">Webflow Box Model</div>
                </div>
                <div className="p-3 bg-[#10141C] border border-[#212836] rounded text-xs">
                  <div className="text-[#22C55E] font-mono text-[10px]">OPEN SOURCE</div>
                  <div className="text-[#EDF1F7] font-medium mt-1">Shadcn · Flowbite · Meraki</div>
                </div>
              </div>
            </div>

            {/* Mini Box Model Inspector */}
            <div className="sm:col-span-3 border-l border-[#212836] p-3 space-y-3 bg-[#0B0E14] text-[10px] font-mono">
              <div className="text-[#647087]">STYLE INSPECTOR</div>
              <div className="border border-amber-500/50 bg-amber-500/5 p-2 text-center">
                <div className="text-amber-400 text-[9px] mb-1">MARGIN 24px</div>
                <div className="border border-[#00E5FF]/60 bg-[#00E5FF]/10 p-2 text-[#00E5FF]">
                  PADDING 32px
                </div>
              </div>
              <div className="space-y-1.5 text-[#9AA5B8]">
                <div className="flex justify-between"><span>DISPLAY</span><span className="text-[#EDF1F7]">FLEX</span></div>
                <div className="flex justify-between"><span>RADIUS</span><span className="text-[#EDF1F7]">12px</span></div>
                <div className="flex justify-between"><span>FONT</span><span className="text-[#EDF1F7]">Geist 700</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Architecture Pillars */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 max-w-4xl w-full mx-auto">
          {[
            { icon: <Layers className="w-4 h-4 text-[#00E5FF]" />, title: 'Webflow + Figma Canvas', desc: 'Har bir elementni bosing va to‘liq uslublang' },
            { icon: <FileText className="w-4 h-4 text-[#F59E0B]" />, title: 'PDF Overlay EdTech', desc: 'Input, Circle, Cross va Audio qatlamlar' },
            { icon: <Database className="w-4 h-4 text-[#22C55E]" />, title: 'Directus SQL Engine', desc: 'PostgreSQL / SQLite + REST & GraphQL' },
            { icon: <ShieldCheck className="w-4 h-4 text-[#A78BFA]" />, title: 'Strapi RBAC & Payme', desc: 'Eskiz SMS, Telegram bot, Click/Payme' },
          ].map((item) => (
            <div key={item.title} className="bg-[#0B0E14]/90 border border-[#212836] rounded p-3.5 space-y-1.5">
              {item.icon}
              <div className="text-xs font-semibold text-[#EDF1F7]">{item.title}</div>
              <div className="text-[11px] text-[#9AA5B8] leading-snug">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
