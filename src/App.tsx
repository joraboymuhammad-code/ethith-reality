import React, { useCallback, useEffect, useState } from 'react';
import {
  CanvasNode,
  ElementStyle,
  LeftRailPanel,
  Locale,
  SitePage,
  SiteProject,
  SiteTheme,
  StarterSitePreset,
  UserProfile,
  WorkspaceMode,
} from './types/studio';
import { createInitialProjects, createProjectFromPreset } from './data/starterPresets';
import { buildBlueprintNode } from './data/openSourceLibrary';
import {
  deleteNodeById,
  duplicateNodeById,
  findNodeById,
  insertChildIntoNode,
  moveNodeSibling,
  uid,
  updateNodeById,
} from './utils/nodeTree';
import { compilePageDocument } from './utils/siteCompiler';
import { downloadSiteZip } from './utils/githubPublisher';
import { EntryPortal } from './components/EntryPortal';
import { ProjectDashboard } from './components/ProjectDashboard';
import { TopBar } from './components/TopBar';
import { WebflowLeftRail } from './components/WebflowLeftRail';
import { FigmaCanvas } from './components/FigmaCanvas';
import { WebflowStyleInspector } from './components/WebflowStyleInspector';
import { OpenSourceLibraryModal } from './components/OpenSourceLibraryModal';
import { PdfOverlayWorkspace } from './components/PdfOverlayWorkspace';
import { DataEngineWorkspace } from './components/DataEngineWorkspace';
import { RbacWebhooksWorkspace } from './components/RbacWebhooksWorkspace';
import { CodeStudioWorkspace } from './components/CodeStudioWorkspace';
import { PublishModal } from './components/PublishModal';
import { CommandPalette } from './components/CommandPalette';

const PROJECTS_KEY = 'ethith_reality_projects_v3';
const USER_KEY = 'ethith_reality_user_v3';

function loadProjects(): SiteProject[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SiteProject[];
      if (Array.isArray(parsed) && parsed.length > 0 && Array.isArray(parsed[0].pages?.[0]?.nodes)) {
        return parsed;
      }
    }
  } catch {
    // fallback
  }
  return createInitialProjects();
}

function loadUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (raw) return JSON.parse(raw) as UserProfile;
  } catch {
    // fallback
  }
  return null;
}

export const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>('uz');
  const [user, setUser] = useState<UserProfile | null>(loadUser);
  const [view, setView] = useState<'entry' | 'dashboard' | 'studio'>(() =>
    loadUser() ? 'dashboard' : 'entry'
  );
  const [projects, setProjects] = useState<SiteProject[]>(loadProjects);
  const [activeProjectId, setActiveProjectId] = useState<string>(() => loadProjects()[0].id);

  const [past, setPast] = useState<SiteProject[]>([]);
  const [future, setFuture] = useState<SiteProject[]>([]);
  const [mode, setMode] = useState<WorkspaceMode>('canvas');
  const [leftPanel, setLeftPanel] = useState<LeftRailPanel>('navigator');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const project = projects.find((p) => p.id === activeProjectId) ?? projects[0];
  const activePage =
    project.pages.find((pg) => pg.id === project.activePageId) ?? project.pages[0];
  const selectedNode = findNodeById(activePage.nodes, selectedNodeId);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2400);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
    } catch {
      // ignore
    }
  }, [projects]);

  const commitActiveProject = useCallback(
    (updater: (prev: SiteProject) => SiteProject) => {
      setProjects((list) =>
        list.map((item) => {
          if (item.id !== project.id) return item;
          setPast((h) => [...h.slice(-24), item]);
          setFuture([]);
          return { ...updater(item), updatedAt: new Date().toISOString() };
        })
      );
    },
    [project.id]
  );

  const handleUndo = useCallback(() => {
    setPast((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      setFuture((f) => [project, ...f]);
      setProjects((list) => list.map((x) => (x.id === project.id ? prev : x)));
      return h.slice(0, -1);
    });
  }, [project]);

  const handleRedo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0];
      setPast((h) => [...h, project]);
      setProjects((list) => list.map((x) => (x.id === project.id ? next : x)));
      return f.slice(1);
    });
  }, [project]);

  // Global Designer Hotkeys (Webflow + Figma parity)
  useEffect(() => {
    if (view !== 'studio') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'k' || e.key.toLowerCase() === 'e')) {
        e.preventDefault();
        setCommandOpen((o) => !o);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !inInput) {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if (inInput) return;

      const key = e.key.toLowerCase();
      if (key === 'a') setLeftPanel((p) => (p === 'add' ? null : 'add'));
      else if (key === 'z') setLeftPanel((p) => (p === 'navigator' ? null : 'navigator'));
      else if (key === 'p') setLeftPanel((p) => (p === 'pages' ? null : 'pages'));
      else if (key === 'l') setLibraryOpen(true);
      else if (key === 'u') setLeftPanel((p) => (p === 'audits' ? null : 'audits'));
      else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeId && mode === 'canvas') {
        e.preventDefault();
        commitActiveProject((prev) => ({
          ...prev,
          pages: prev.pages.map((pg) =>
            pg.id === prev.activePageId ? { ...pg, nodes: deleteNodeById(pg.nodes, selectedNodeId) } : pg
          ),
        }));
        setSelectedNodeId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, handleUndo, handleRedo, selectedNodeId, mode, commitActiveProject]);

  const updatePageNodes = useCallback(
    (fn: (nodes: CanvasNode[]) => CanvasNode[]) => {
      commitActiveProject((prev) => ({
        ...prev,
        pages: prev.pages.map((pg) =>
          pg.id === prev.activePageId ? { ...pg, nodes: fn(pg.nodes) } : pg
        ),
      }));
    },
    [commitActiveProject]
  );

  const handleInsertNode = useCallback(
    (node: CanvasNode, insideSelected = false) => {
      const containerTags = new Set(['section', 'header', 'footer', 'div', 'nav']);
      const targetParent =
        insideSelected && selectedNode && containerTags.has(selectedNode.tag)
          ? selectedNode.id
          : null;
      updatePageNodes((nodes) => insertChildIntoNode(nodes, targetParent, node));
      setSelectedNodeId(node.id);
      showToast(locale === 'uz' ? `Qo‘shildi: ${node.name}` : `Inserted: ${node.name}`);
    },
    [selectedNode, updatePageNodes, showToast, locale]
  );

  const handleInsertBlueprint = useCallback(
    (blueprintId: string) => {
      const node = buildBlueprintNode(blueprintId, {
        stylePreset: 'cyber',
        accent: project.theme.accent,
        mode: project.theme.mode,
        density: 'balanced',
        radius: project.theme.radius,
        fontPair: 'geist',
      });
      if (node) handleInsertNode(node, false);
    },
    [project.theme, handleInsertNode]
  );

  // STAGE 1: ENTRY / AUTH PORTAL ("Kirish joyi")
  if (view === 'entry' || !user) {
    return (
      <EntryPortal
        locale={locale}
        onToggleLocale={() => setLocale((l) => (l === 'uz' ? 'en' : 'uz'))}
        onEnter={(profile) => {
          localStorage.setItem(USER_KEY, JSON.stringify(profile));
          setUser(profile);
          setView('dashboard');
        }}
      />
    );
  }

  // STAGE 2: PROJECT HUB DASHBOARD ("Loyihalar markazi")
  if (view === 'dashboard') {
    return (
      <ProjectDashboard
        locale={locale}
        user={user}
        projects={projects}
        onToggleLocale={() => setLocale((l) => (l === 'uz' ? 'en' : 'uz'))}
        onLogout={() => {
          localStorage.removeItem(USER_KEY);
          setUser(null);
          setView('entry');
        }}
        onOpenProject={(projId) => {
          setActiveProjectId(projId);
          setPast([]);
          setFuture([]);
          const target = projects.find((p) => p.id === projId);
          setSelectedNodeId(target?.pages[0]?.nodes[1]?.id ?? target?.pages[0]?.nodes[0]?.id ?? null);
          setMode('canvas');
          setView('studio');
        }}
        onCreateProject={(preset: StarterSitePreset, customName?: string) => {
          const created = createProjectFromPreset(preset, customName);
          setProjects((prev) => [created, ...prev]);
          setActiveProjectId(created.id);
          setSelectedNodeId(created.pages[0]?.nodes[1]?.id ?? created.pages[0]?.nodes[0]?.id ?? null);
          setMode('canvas');
          setView('studio');
        }}
        onDuplicateProject={(projId) => {
          const src = projects.find((p) => p.id === projId);
          if (!src) return;
          const copy: SiteProject = {
            ...JSON.parse(JSON.stringify(src)),
            id: uid('proj'),
            name: `${src.name} (Copy)`,
            tenantId: `tnt_ethith_${Math.floor(1000 + Math.random() * 8999)}`,
            updatedAt: new Date().toISOString(),
          };
          setProjects((prev) => [copy, ...prev]);
        }}
        onDeleteProject={(projId) => {
          if (projects.length <= 1) return;
          setProjects((prev) => prev.filter((p) => p.id !== projId));
        }}
      />
    );
  }

  // STAGE 3: FULL WEBFLOW + FIGMA STUDIO DESIGNER
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#07090D] text-[#EDF1F7]">
      <TopBar
        user={user}
        projectName={project.name}
        tenantId={project.tenantId}
        mode={mode}
        locale={locale}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        onBackToDashboard={() => setView('dashboard')}
        onModeChange={setMode}
        onProjectNameChange={(name) => commitActiveProject((p) => ({ ...p, name }))}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onToggleLocale={() => setLocale((l) => (l === 'uz' ? 'en' : 'uz'))}
        onOpenLibrary={() => setLibraryOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenPreview={() => {
          const html = compilePageDocument(activePage, project);
          const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
          window.open(url, '_blank', 'noopener,noreferrer');
        }}
        onDownloadZip={() => downloadSiteZip(project)}
        onOpenPublish={() => setPublishOpen(true)}
      />

      {mode === 'canvas' && (
        <div className="flex-1 flex min-h-0 overflow-hidden">
          <WebflowLeftRail
            locale={locale}
            activePanel={leftPanel}
            pages={project.pages}
            activePage={activePage}
            theme={project.theme}
            selectedNodeId={selectedNodeId}
            onChangePanel={setLeftPanel}
            onOpenLibraryModal={() => setLibraryOpen(true)}
            onInsertNode={handleInsertNode}
            onSelectNode={setSelectedNodeId}
            onToggleHideNode={(id) =>
              updatePageNodes((nodes) =>
                updateNodeById(nodes, id, (n) => ({ ...n, hidden: !n.hidden }))
              )
            }
            onDeleteNode={(id) => {
              updatePageNodes((nodes) => deleteNodeById(nodes, id));
              if (selectedNodeId === id) setSelectedNodeId(null);
            }}
            onSelectPage={(pgId) => {
              commitActiveProject((p) => ({ ...p, activePageId: pgId }));
              const pg = project.pages.find((x) => x.id === pgId);
              setSelectedNodeId(pg?.nodes[0]?.id ?? null);
            }}
            onAddPage={() => {
              const num = project.pages.length + 1;
              const id = uid('page');
              const hero = buildBlueprintNode('os-hero-meraki-center', {
                stylePreset: 'cyber',
                accent: project.theme.accent,
                mode: project.theme.mode,
                density: 'balanced',
                radius: project.theme.radius,
                fontPair: 'geist',
              });
              const newPage: SitePage = {
                id,
                name: locale === 'uz' ? `Sahifa ${num}` : `Page ${num}`,
                slug: `page-${num}`,
                title: `${project.name} — Page ${num}`,
                description: '',
                nodes: hero ? [hero] : [],
              };
              commitActiveProject((p) => ({
                ...p,
                pages: [...p.pages, newPage],
                activePageId: id,
              }));
              setSelectedNodeId(hero?.id ?? null);
            }}
            onDeletePage={(pgId) => {
              if (project.pages.length <= 1) return;
              commitActiveProject((p) => {
                const rest = p.pages.filter((x) => x.id !== pgId);
                return {
                  ...p,
                  pages: rest,
                  activePageId: p.activePageId === pgId ? rest[0].id : p.activePageId,
                };
              });
            }}
            onUpdatePageMeta={(pgId, patch) =>
              commitActiveProject((p) => ({
                ...p,
                pages: p.pages.map((pg) => (pg.id === pgId ? { ...pg, ...patch } : pg)),
              }))
            }
            onUpdateTheme={(patch: Partial<SiteTheme>) =>
              commitActiveProject((p) => ({ ...p, theme: { ...p.theme, ...patch } }))
            }
          />

          <FigmaCanvas
            locale={locale}
            pageId={activePage.id}
            pageName={activePage.name}
            pageSlug={activePage.slug}
            nodes={activePage.nodes}
            theme={project.theme}
            comments={project.comments}
            selectedNodeId={selectedNodeId}
            authorName={user.name}
            onSelectNode={setSelectedNodeId}
            onInlineTextChange={(id, text) =>
              updatePageNodes((nodes) => updateNodeById(nodes, id, (n) => ({ ...n, text })))
            }
            onMoveNode={(id, dir) => updatePageNodes((nodes) => moveNodeSibling(nodes, id, dir))}
            onDuplicateNode={(id) => {
              const res = duplicateNodeById(activePage.nodes, id);
              updatePageNodes(() => res.next);
              if (res.newId) setSelectedNodeId(res.newId);
            }}
            onDeleteNode={(id) => {
              updatePageNodes((nodes) => deleteNodeById(nodes, id));
              if (selectedNodeId === id) setSelectedNodeId(null);
            }}
            onInsertNode={handleInsertNode}
            onAddComment={(x, y, text) =>
              commitActiveProject((p) => ({
                ...p,
                comments: [
                  ...p.comments,
                  {
                    id: uid('cmt'),
                    pageId: activePage.id,
                    x,
                    y,
                    author: user.name,
                    text,
                    resolved: false,
                    createdAt: new Date().toISOString(),
                  },
                ],
              }))
            }
            onResolveComment={(cmtId) =>
              commitActiveProject((p) => ({
                ...p,
                comments: p.comments.map((c) => (c.id === cmtId ? { ...c, resolved: true } : c)),
              }))
            }
          />

          <WebflowStyleInspector
            locale={locale}
            node={selectedNode}
            theme={project.theme}
            onUpdateNode={(id, patch) =>
              updatePageNodes((nodes) => updateNodeById(nodes, id, (n) => ({ ...n, ...patch })))
            }
            onUpdateStyle={(id, stylePatch: Partial<ElementStyle>) =>
              updatePageNodes((nodes) =>
                updateNodeById(nodes, id, (n) => ({ ...n, style: { ...n.style, ...stylePatch } }))
              )
            }
            onInsertChild={(parentId, child) => {
              updatePageNodes((nodes) => insertChildIntoNode(nodes, parentId, child));
              setSelectedNodeId(child.id);
            }}
            onDeleteNode={(id) => {
              updatePageNodes((nodes) => deleteNodeById(nodes, id));
              if (selectedNodeId === id) setSelectedNodeId(null);
            }}
          />
        </div>
      )}

      {mode === 'pdf' && (
        <PdfOverlayWorkspace
          locale={locale}
          sheet={project.pdfSheet}
          onChangeSheet={(pdfSheet) => commitActiveProject((p) => ({ ...p, pdfSheet }))}
          onEmbedToCanvas={() => {
            setMode('canvas');
            const already = activePage.nodes.find((n) => n.interactiveWidget === 'pdf-embed');
            if (already) {
              setSelectedNodeId(already.id);
              showToast(locale === 'uz' ? 'PDF modul sahifada yangilandi' : 'PDF sheet synced');
            } else {
              handleInsertBlueprint('os-edtech-pdf');
            }
          }}
        />
      )}

      {mode === 'data' && (
        <DataEngineWorkspace
          locale={locale}
          project={project}
          onChangeProject={(patch) => commitActiveProject((p) => ({ ...p, ...patch }))}
        />
      )}

      {mode === 'rbac' && (
        <RbacWebhooksWorkspace
          locale={locale}
          project={project}
          onChangeProject={(patch) => commitActiveProject((p) => ({ ...p, ...patch }))}
        />
      )}

      {mode === 'code' && <CodeStudioWorkspace locale={locale} project={project} />}

      <OpenSourceLibraryModal
        open={libraryOpen}
        locale={locale}
        initialAccent={project.theme.accent}
        initialMode={project.theme.mode}
        onClose={() => setLibraryOpen(false)}
        onInsertNode={(node) => handleInsertNode(node, false)}
      />

      {publishOpen && (
        <PublishModal
          locale={locale}
          project={project}
          onClose={() => setPublishOpen(false)}
          onImportProjectJson={(imported) => {
            setProjects((list) => [imported, ...list]);
            setActiveProjectId(imported.id);
            showToast(locale === 'uz' ? 'Loyiha yuklandi' : 'Project imported');
          }}
        />
      )}

      <CommandPalette
        open={commandOpen}
        locale={locale}
        onClose={() => setCommandOpen(false)}
        onSwitchMode={setMode}
        onOpenLibrary={() => setLibraryOpen(true)}
        onInsertBlueprint={handleInsertBlueprint}
        onOpenPublish={() => setPublishOpen(true)}
      />

      {toast && (
        <div className="fixed bottom-16 right-5 z-50 px-3.5 py-2 bg-[#0B0E14] border border-[#00E5FF] text-xs font-mono text-[#EDF1F7] rounded shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
};

export default App;
