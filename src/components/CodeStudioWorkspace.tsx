import React, { useMemo, useState } from 'react';
import { FileCode2, Copy, Check, Download } from 'lucide-react';
import { Locale, SiteProject } from '../types/studio';
import { compileProjectFiles } from '../utils/siteCompiler';
import {
  generateBackendServerTs,
  generateGraphqlSchema,
  generateSqlSchema,
} from '../utils/backendGenerator';
import { downloadSiteZip } from '../utils/githubPublisher';

interface CodeStudioWorkspaceProps {
  locale: Locale;
  project: SiteProject;
}

export const CodeStudioWorkspace: React.FC<CodeStudioWorkspaceProps> = ({ locale, project }) => {
  const allFiles = useMemo<Record<string, string>>(() => {
    const siteFiles = compileProjectFiles(project);
    return {
      ...siteFiles,
      'backend/schema.sql': generateSqlSchema(project),
      'backend/schema.graphql': generateGraphqlSchema(project),
      'backend/server.ts': generateBackendServerTs(project),
    };
  }, [project]);

  const fileNames = Object.keys(allFiles);
  const [activeFile, setActiveFile] = useState(fileNames[0] ?? 'index.html');
  const [copied, setCopied] = useState(false);

  const code = allFiles[activeFile] ?? '';

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="flex-1 flex min-h-0 bg-[#07090D]">
      <aside className="w-[276px] bg-[#0B0E14] border-r border-[#212836] p-2.5 flex flex-col gap-1 shrink-0">
        <div className="px-2 py-1 text-[10px] font-mono uppercase text-[#647087]">
          COMPILED OUTPUT BUNDLE
        </div>
        <div className="flex-1 overflow-y-auto space-y-0.5">
          {fileNames.map((name) => {
            const sizeKb = (new Blob([allFiles[name]]).size / 1024).toFixed(1);
            return (
              <button
                key={name}
                type="button"
                onClick={() => setActiveFile(name)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded text-xs font-mono cursor-pointer ${
                  activeFile === name
                    ? 'bg-[#151B26] text-[#00E5FF] border border-[#00E5FF]/50'
                    : 'text-[#9AA5B8] hover:bg-[#10141C] border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{name}</span>
                </span>
                <span className="text-[10px] text-[#647087] tabular-nums">{sizeKb}KB</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => downloadSiteZip(project)}
          className="studio-btn mt-2 w-full py-2 text-xs font-semibold bg-[#00E5FF] text-[#07090D] rounded flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{locale === 'uz' ? 'Toza ZIP Yuklash' : 'Download Clean ZIP'}</span>
        </button>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-10 bg-[#0B0E14] border-b border-[#212836] px-4 flex items-center justify-between">
          <span className="text-xs font-mono text-[#EDF1F7]">{activeFile}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="studio-btn flex items-center gap-1.5 px-2.5 py-1 text-xs bg-[#151B26] border border-[#2E384B] text-[#EDF1F7] rounded cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#22C55E]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (locale === 'uz' ? 'Nusxalandi' : 'Copied') : 'Copy'}</span>
          </button>
        </div>
        <pre className="flex-1 overflow-auto p-5 text-xs font-mono text-[#CBD5E1] leading-relaxed select-text">
          {code}
        </pre>
      </div>
    </div>
  );
};
