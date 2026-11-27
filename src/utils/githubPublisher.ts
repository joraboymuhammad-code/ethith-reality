import JSZip from 'jszip';
import { SiteProject } from '../types/studio';
import { compileProjectFiles } from './siteCompiler';

export interface GitHubPublishParams {
  token: string;
  repoName: string;
  commitMessage: string;
  onProgress?: (step: string) => void;
}

export interface GitHubPublishResult {
  owner: string;
  repo: string;
  repoUrl: string;
  pagesUrl: string;
  filesUploaded: number;
}

function toBase64Utf8(content: string): string {
  const bytes = new TextEncoder().encode(content);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function ghFetch(path: string, token: string, init?: RequestInit) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init?.headers ?? {}),
    },
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    throw new Error(data?.message || `GitHub API error (${res.status})`);
  }
  return data;
}

export async function publishProjectToGitHubPages(
  project: SiteProject,
  params: GitHubPublishParams
): Promise<GitHubPublishResult> {
  const { token, repoName, commitMessage, onProgress } = params;
  const cleanRepo = repoName.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
  if (!cleanRepo) throw new Error('Repozitoriy nomi bo‘sh bo‘lmasligi kerak.');

  onProgress?.('GitHub foydalanuvchisi tekshirilmoqda...');
  const user = await ghFetch('/user', token);
  const owner: string = user.login;

  onProgress?.(`Repozitoriy tekshirilmoqda: ${owner}/${cleanRepo}...`);
  let repoUrl = `https://github.com/${owner}/${cleanRepo}`;
  try {
    const existing = await ghFetch(`/repos/${owner}/${cleanRepo}`, token);
    repoUrl = existing.html_url;
  } catch {
    onProgress?.(`Yangi Public repozitoriy yaratilmoqda: ${cleanRepo}...`);
    const created = await ghFetch('/user/repos', token, {
      method: 'POST',
      body: JSON.stringify({
        name: cleanRepo,
        description: `${project.name} — Built with ETHITH Reality`,
        private: false,
        auto_init: true,
      }),
    });
    repoUrl = created.html_url;
    // Brief settle pause for initial commit creation
    await new Promise((r) => setTimeout(r, 1200));
  }

  const files = compileProjectFiles(project);
  const entries = Object.entries(files);

  for (let i = 0; i < entries.length; i++) {
    const [filePath, content] = entries[i];
    onProgress?.(`Fayl yuklanmoqda (${i + 1}/${entries.length}): ${filePath}`);
    let sha: string | undefined;
    try {
      const existingFile = await ghFetch(`/repos/${owner}/${cleanRepo}/contents/${filePath}`, token);
      sha = existingFile.sha;
    } catch {
      sha = undefined;
    }
    await ghFetch(`/repos/${owner}/${cleanRepo}/contents/${filePath}`, token, {
      method: 'PUT',
      body: JSON.stringify({
        message: commitMessage || `Publish via ETHITH Reality: ${filePath}`,
        content: toBase64Utf8(content),
        ...(sha ? { sha } : {}),
      }),
    });
  }

  onProgress?.('GitHub Pages yoqilmoqda...');
  try {
    await ghFetch(`/repos/${owner}/${cleanRepo}/pages`, token, {
      method: 'POST',
      body: JSON.stringify({
        source: { branch: 'main', path: '/' },
      }),
    });
  } catch {
    // Already enabled or default branch differs — non-fatal
  }

  return {
    owner,
    repo: cleanRepo,
    repoUrl,
    pagesUrl: `https://${owner}.github.io/${cleanRepo}/`,
    filesUploaded: entries.length,
  };
}

export async function downloadSiteZip(project: SiteProject): Promise<void> {
  const zip = new JSZip();
  const files = compileProjectFiles(project);
  Object.entries(files).forEach(([path, content]) => {
    zip.file(path, content);
  });
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-site.zip`;
  a.click();
  URL.revokeObjectURL(url);
}
