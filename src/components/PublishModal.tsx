import React, { useState } from 'react';
import {
  X,
  Rocket,
  Download,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Server,
  FileJson,
} from 'lucide-react';
import { Locale, SiteProject } from '../types/studio';
import {
  downloadSiteZip,
  GitHubPublishResult,
  publishProjectToGitHubPages,
} from '../utils/githubPublisher';
import { downloadBackendBlueprintZip } from '../utils/backendGenerator';

interface PublishModalProps {
  locale: Locale;
  project: SiteProject;
  onClose: () => void;
  onImportProjectJson: (proj: SiteProject) => void;
}

const TOKEN_STORAGE_KEY = 'ethith_gh_pat_local';

export const PublishModal: React.FC<PublishModalProps> = ({
  locale,
  project,
  onClose,
  onImportProjectJson,
}) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) ?? '');
  const [rememberToken, setRememberToken] = useState(() => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));
  const [repoName, setRepoName] = useState(
    project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'ethith-site'
  );
  const [commitMessage, setCommitMessage] = useState('Publish site via ETHITH Reality');
  const [statusLog, setStatusLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GitHubPublishResult | null>(null);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      setError(locale === 'uz' ? 'GitHub Personal Access Token kiriting.' : 'Enter your GitHub Personal Access Token.');
      return;
    }
    setBusy(true);
    setError(null);
    setResult(null);
    setStatusLog([]);

    if (rememberToken) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token.trim());
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }

    try {
      const res = await publishProjectToGitHubPages(project, {
        token: token.trim(),
        repoName,
        commitMessage,
        onProgress: (msg) => setStatusLog((prev) => [...prev, msg]),
      });
      setResult(res);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${repoName}.ethith.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as SiteProject;
      if (parsed && Array.isArray(parsed.pages)) {
        onImportProjectJson(parsed);
        onClose();
      }
    } catch {
      setError('JSON fayl formati noto‘g‘ri.');
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#0B0E14] border border-[#2E384B] rounded-md shadow-2xl overflow-hidden"
      >
        <div className="px-5 py-3.5 border-b border-[#212836] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="w-4 h-4 text-[#00E5FF]" />
            <h2 className="text-sm font-semibold text-[#EDF1F7]">
              {locale === 'uz' ? 'GitHub Pages’ga 1-Tugma Publish' : '1-Click Publish to GitHub Pages'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#9AA5B8] hover:text-[#EDF1F7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handlePublish} className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#9AA5B8]">
              GitHub Personal Access Token (PAT — `repo` huquqi bilan)
            </label>
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
              className="w-full px-3 py-2 text-xs font-mono bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
            />
            <label className="flex items-center gap-2 text-[11px] text-[#647087] pt-0.5 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberToken}
                onChange={(e) => setRememberToken(e.target.checked)}
              />
              <span>
                {locale === 'uz'
                  ? 'Faqat shu brauzerda (localStorage) saqlash'
                  : 'Remember locally in this browser only'}
              </span>
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#9AA5B8]">
                {locale === 'uz' ? 'Repozitoriy nomi' : 'Repository Name'}
              </span>
              <input
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs font-mono bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#9AA5B8]">Commit Message</span>
              <input
                value={commitMessage}
                onChange={(e) => setCommitMessage(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#10141C] border border-[#212836] focus:border-[#00E5FF] focus:outline-none rounded text-[#EDF1F7]"
              />
            </label>
          </div>

          {statusLog.length > 0 && (
            <div className="p-3 bg-[#07090D] border border-[#212836] rounded max-h-28 overflow-y-auto space-y-1">
              {statusLog.map((line, i) => (
                <div key={i} className="text-[11px] font-mono text-[#9AA5B8]">
                  &gt; {line}
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="p-3 bg-[#EF4444]/10 border border-[#EF4444]/40 rounded flex items-start gap-2 text-xs text-[#FCA5A5]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="p-3.5 bg-[#22C55E]/10 border border-[#22C55E]/40 rounded space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#4ADE80]">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {locale === 'uz'
                    ? `Sayt muvaffaqiyatli yuklandi (${result.filesUploaded} ta fayl)!`
                    : `Published successfully (${result.filesUploaded} files)!`}
                </span>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={result.pagesUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[#00E5FF] hover:underline"
                >
                  <span>{result.pagesUrl}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={result.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[#9AA5B8] hover:text-white"
                >
                  <span>GitHub Repo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="studio-btn w-full py-2.5 text-xs font-semibold bg-[#00E5FF] hover:bg-[#33ECFF] text-[#07090D] rounded flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
            <span>
              {busy
                ? locale === 'uz'
                  ? 'Yuklanmoqda...'
                  : 'Publishing...'
                : locale === 'uz'
                  ? 'GitHub Pages’ga chiqarish'
                  : 'Deploy to GitHub Pages'}
            </span>
          </button>
        </form>

        {/* Secondary Export Strip */}
        <div className="px-5 py-3.5 bg-[#07090D] border-t border-[#212836] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => downloadSiteZip(project)}
              className="studio-btn flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] bg-[#10141C] hover:bg-[#151B26] border border-[#212836] text-[#EDF1F7] rounded cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span>Static Site ZIP</span>
            </button>
            <button
              type="button"
              onClick={() => downloadBackendBlueprintZip(project)}
              className="studio-btn flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] bg-[#10141C] hover:bg-[#151B26] border border-[#212836] text-[#EDF1F7] rounded cursor-pointer"
            >
              <Server className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>Backend API ZIP</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportJson}
              className="studio-btn flex items-center gap-1 px-2.5 py-1.5 text-[11px] text-[#9AA5B8] hover:text-[#EDF1F7] cursor-pointer"
            >
              <FileJson className="w-3.5 h-3.5" />
              <span>Backup JSON</span>
            </button>
            <label className="studio-btn px-2.5 py-1.5 text-[11px] text-[#9AA5B8] hover:text-[#00E5FF] cursor-pointer">
              <span>Load JSON</span>
              <input type="file" accept="application/json" onChange={importJson} className="hidden" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
