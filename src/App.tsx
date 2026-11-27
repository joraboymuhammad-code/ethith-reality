import React, { useCallback, useEffect, useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import {
  BlockInstance,
  Locale,
  SiteProject,
  SiteTheme,
  StarterSitePreset,
  WorkspaceMode,
} from './types/studio';
import { createBlockInstance, createDefaultProject } from './data/starterPresets';
import { getBlockTemplate } from './data/blockLibrary';
import { compilePageDocument } from './utils/siteCompiler';
import { downloadSiteZip } from './utils/githubPublisher';
import { TopBar } from './components/TopBar';
import { LeftDock } from './components/LeftDock';
import { CanvasWorkspace } from './components/CanvasWorkspace';
import { RightInspector } from './components/RightInspector';
import { PdfOverlayWorkspace } from './components/PdfOverlayWorkspace';
import { DataEngineWorkspace } from './components/DataEngineWorkspace';
import { RbacWebhooksWorkspace } from './components/RbacWebhooksWorkspace';
import { CodeStudioWorkspace } from './components/CodeStudioWorkspace';
import { PublishModal } from './components/PublishModal';
import { CommandPalette } from './components/CommandPalette';

const STORAGE_KEY = 'ethith_reality_project_v2';

function loadInitialProject(): SiteProject {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SiteProject;
      if (parsed && Array.isArray(parsed.pages) && parsed.pages.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default
  }
  return createDefaultProject();
}

export const App: React.FC = () => {
  const [project, setProject] = useState<SiteProject>(loadInitialProject);
  const [past, setPast] = useState<SiteProject[]>([]);
  const [future, setFuture] = useState<SiteProject[]>([]);
  const [mode, setMode] = useState<WorkspaceMode>('canvas');
  const [locale, setLocale] = useState<Locale>('uz');
  const [selectedBlockUid, setSelectedBlockUid] = useState<string | null>(
    () => project.pages[0]?.blocks[1]?.uid ?? project.pages[0]?.blocks[0]?.uid ?? null
  );
  const [publishOpen, setPublishOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeDragLabel, setActiveDragLabel] = useState<string | null>(null);
  const [isDraggingFromLib, setIsDraggingFromLib] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const activePage =
    project.pages.find((p) => p.id === project.activePageId) ?? project.pages[0];
  const selectedBlock =
    activePage?.blocks.find((b) => b.uid === selectedBlockUid) ?? null;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2400);
  }, []);

  // Auto-persist project
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch {
      // Ignore storage quota errors
    }
  }, [project]);

  const commitProject = useCallback((updater: (prev: SiteProject) => SiteProject) => {
    setProject((prev) => {
      const next = updater(prev);
      setPast((h) => [...h.slice(-24), prev]);
      setFuture([]);
      return { ...next, updatedAt: new Date().toISOString() };
    });
  }, []);

  const handleUndo = useCallback(() => {
    setPast((h) => {
      if (h.length === 0) return h;
      const previous = h[h.length - 1];
      setFuture((f) => [project, ...f]);
      setProject(previous);
      return h.slice(0, -1);
    });
  }, [project]);

  const handleRedo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const next = f[0];
      setPast((h) => [...h, project]);
      setProject(next);
      return f.slice(1);
    });
  }, [project]);

  // Global keyboard shortcuts (Ctrl+K, Ctrl+Z, Ctrl+Shift+Z)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((o) => !o);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
          return;
        }
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const updateActivePageBlocks = useCallback(
    (fn: (blocks: BlockInstance[]) => BlockInstance[]) => {
      commitProject((prev) => ({
        ...prev,
        pages: prev.pages.map((pg) =>
          pg.id === prev.activePageId ? { ...pg, blocks: fn(pg.blocks) } : pg
        ),
      }));
    },
    [commitProject]
  );

  const handleAddBlock = useCallback(
    (templateId: string, insertIndex?: number) => {
      const inst = createBlockInstance(templateId);
      updateActivePageBlocks((blocks) => {
        if (insertIndex === undefined || insertIndex < 0 || insertIndex > blocks.length) {
          return [...blocks, inst];
        }
        const copy = [...blocks];
        copy.splice(insertIndex, 0, inst);
        return copy;
      });
      setSelectedBlockUid(inst.uid);
      showToast(locale === 'uz' ? `Qo‘shildi: ${inst.label}` : `Inserted: ${inst.label}`);
    },
    [updateActivePageBlocks, showToast, locale]
  );

  const handleUpdateBlock = (uid: string, patch: Partial<BlockInstance>) => {
    updateActivePageBlocks((blocks) =>
      blocks.map((b) => (b.uid === uid ? { ...b, ...patch } : b))
    );
  };

  const handleUpdateBlockProp = (
    uid: string,
    key: string,
    value: string | number | boolean
  ) => {
    updateActivePageBlocks((blocks) =>
      blocks.map((b) =>
        b.uid === uid ? { ...b, props: { ...b.props, [key]: value } } : b
      )
    );
  };

  const handleMoveBlock = (uid: string, dir: 'up' | 'down') => {
    updateActivePageBlocks((blocks) => {
      const idx = blocks.findIndex((b) => b.uid === uid);
      if (idx < 0) return blocks;
      const target = dir === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= blocks.length) return blocks;
      return arrayMove(blocks, idx, target);
    });
  };

  const handleDuplicateBlock = (uid: string) => {
    updateActivePageBlocks((blocks) => {
      const idx = blocks.findIndex((b) => b.uid === uid);
      if (idx < 0) return blocks;
      const src = blocks[idx];
      const copy: BlockInstance = {
        ...src,
        uid: `blk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        props: { ...src.props },
      };
      const arr = [...blocks];
      arr.splice(idx + 1, 0, copy);
      setSelectedBlockUid(copy.uid);
      return arr;
    });
  };

  const handleDeleteBlock = (uid: string) => {
    updateActivePageBlocks((blocks) => blocks.filter((b) => b.uid !== uid));
    if (selectedBlockUid === uid) setSelectedBlockUid(null);
  };

  const handleToggleBlockHidden = (uid: string) => {
    updateActivePageBlocks((blocks) =>
      blocks.map((b) => (b.uid === uid ? { ...b, hidden: !b.hidden } : b))
    );
  };

  const handleAddPage = () => {
    const num = project.pages.length + 1;
    const id = `page_${Date.now().toString(36)}`;
    const newPage = {
      id,
      name: locale === 'uz' ? `Sahifa ${num}` : `Page ${num}`,
      slug: `page-${num}`,
      title: `${project.name} — Page ${num}`,
      description: '',
      blocks: [
        createBlockInstance('nav-studio-glass', { brand: project.name }),
        createBlockInstance('hero-centered-editorial'),
        createBlockInstance('footer-fat-columns', { brand: project.name }),
      ],
    };
    commitProject((prev) => ({
      ...prev,
      pages: [...prev.pages, newPage],
      activePageId: id,
    }));
    setSelectedBlockUid(newPage.blocks[1].uid);
  };

  const handleDeletePage = (pageId: string) => {
    if (project.pages.length <= 1) return;
    commitProject((prev) => {
      const rest = prev.pages.filter((p) => p.id !== pageId);
      return {
        ...prev,
        pages: rest,
        activePageId: prev.activePageId === pageId ? rest[0].id : prev.activePageId,
      };
    });
  };

  const handleApplyPreset = (preset: StarterSitePreset) => {
    const freshPages = preset.pages.map((pg) => ({
      ...pg,
      blocks: pg.blocks.map((b) => createBlockInstance(b.templateId, b.props)),
    }));
    commitProject((prev) => ({
      ...prev,
      name: preset.name,
      theme: { ...preset.theme },
      pages: freshPages,
      activePageId: freshPages[0].id,
    }));
    setSelectedBlockUid(freshPages[0].blocks[1]?.uid ?? freshPages[0].blocks[0]?.uid ?? null);
    showToast(
      locale === 'uz' ? `Shablon yuklandi: ${preset.nameUz}` : `Template loaded: ${preset.name}`
    );
  };

  const handleUpdateTheme = (patch: Partial<SiteTheme>) => {
    commitProject((prev) => ({ ...prev, theme: { ...prev.theme, ...patch } }));
  };

  const handleOpenPreview = () => {
    const html = compilePageDocument(activePage, project);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as { fromLibrary?: boolean; templateId?: string } | undefined;
    if (data?.fromLibrary && data.templateId) {
      const tpl = getBlockTemplate(data.templateId);
      setIsDraggingFromLib(true);
      setActiveDragLabel(tpl ? (locale === 'uz' ? tpl.nameUz : tpl.name) : data.templateId);
    } else {
      const blk = activePage.blocks.find((b) => b.uid === event.active.id);
      setIsDraggingFromLib(false);
      setActiveDragLabel(blk?.label ?? null);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const data = active.data.current as { fromLibrary?: boolean; templateId?: string } | undefined;

    setIsDraggingFromLib(false);
    setActiveDragLabel(null);

    if (!over) return;

    if (data?.fromLibrary && data.templateId) {
      if (over.id === 'canvas-artboard-drop') {
        handleAddBlock(data.templateId);
      } else {
        const overIdx = activePage.blocks.findIndex((b) => b.uid === over.id);
        handleAddBlock(data.templateId, overIdx >= 0 ? overIdx : undefined);
      }
      return;
    }

    if (active.id !== over.id) {
      updateActivePageBlocks((blocks) => {
        const oldIdx = blocks.findIndex((b) => b.uid === active.id);
        const newIdx = blocks.findIndex((b) => b.uid === over.id);
        if (oldIdx < 0 || newIdx < 0) return blocks;
        return arrayMove(blocks, oldIdx, newIdx);
      });
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#07090D] text-[#EDF1F7]">
      <TopBar
        projectName={project.name}
        tenantId={project.tenantId}
        mode={mode}
        locale={locale}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        onModeChange={setMode}
        onProjectNameChange={(name) => commitProject((p) => ({ ...p, name }))}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onToggleLocale={() => setLocale((l) => (l === 'uz' ? 'en' : 'uz'))}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenPreview={handleOpenPreview}
        onDownloadZip={() => downloadSiteZip(project)}
        onOpenPublish={() => setPublishOpen(true)}
      />

      {mode === 'canvas' && (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex-1 flex min-h-0 overflow-hidden">
            <LeftDock
              locale={locale}
              pages={project.pages}
              activePageId={project.activePageId}
              blocks={activePage.blocks}
              selectedBlockUid={selectedBlockUid}
              onAddBlock={(id) => handleAddBlock(id)}
              onSelectBlock={(uid) => setSelectedBlockUid(uid)}
              onToggleBlockHidden={handleToggleBlockHidden}
              onDeleteBlock={handleDeleteBlock}
              onSelectPage={(pageId) => {
                setProject((p) => ({ ...p, activePageId: pageId }));
                const pg = project.pages.find((x) => x.id === pageId);
                setSelectedBlockUid(pg?.blocks[0]?.uid ?? null);
              }}
              onAddPage={handleAddPage}
              onDeletePage={handleDeletePage}
              onApplyPreset={handleApplyPreset}
            />

            <CanvasWorkspace
              locale={locale}
              pageName={activePage.name}
              pageSlug={activePage.slug}
              blocks={activePage.blocks}
              theme={project.theme}
              pdfSheet={project.pdfSheet}
              selectedBlockUid={selectedBlockUid}
              isDraggingFromLib={isDraggingFromLib}
              onSelectBlock={setSelectedBlockUid}
              onMoveBlock={handleMoveBlock}
              onDuplicateBlock={handleDuplicateBlock}
              onDeleteBlock={handleDeleteBlock}
            />

            <RightInspector
              locale={locale}
              selectedBlock={selectedBlock}
              theme={project.theme}
              pdfSheet={project.pdfSheet}
              onUpdateBlock={handleUpdateBlock}
              onUpdateBlockProp={handleUpdateBlockProp}
              onUpdateTheme={handleUpdateTheme}
            />
          </div>

          <DragOverlay dropAnimation={null}>
            {activeDragLabel && (
              <div className="px-3 py-2 bg-[#0B0E14] border border-[#00E5FF] rounded shadow-2xl text-xs font-mono text-[#00E5FF] flex items-center gap-2">
                <span className="w-2 h-2 bg-[#00E5FF]" />
                <span>{activeDragLabel}</span>
              </div>
            )}
          </DragOverlay>
        </DndContext>
      )}

      {mode === 'pdf' && (
        <PdfOverlayWorkspace
          locale={locale}
          sheet={project.pdfSheet}
          onChangeSheet={(pdfSheet) => commitProject((p) => ({ ...p, pdfSheet }))}
          onEmbedToCanvas={() => {
            setMode('canvas');
            const already = activePage.blocks.find((b) => b.templateId === 'edtech-pdf-embed');
            if (already) {
              setSelectedBlockUid(already.uid);
              showToast(locale === 'uz' ? 'PDF modul sahifada yangilandi' : 'PDF block synced on page');
            } else {
              handleAddBlock('edtech-pdf-embed');
            }
          }}
        />
      )}

      {mode === 'data' && (
        <DataEngineWorkspace
          locale={locale}
          project={project}
          onChangeProject={(patch) => commitProject((p) => ({ ...p, ...patch }))}
        />
      )}

      {mode === 'rbac' && (
        <RbacWebhooksWorkspace
          locale={locale}
          project={project}
          onChangeProject={(patch) => commitProject((p) => ({ ...p, ...patch }))}
        />
      )}

      {mode === 'code' && <CodeStudioWorkspace locale={locale} project={project} />}

      {publishOpen && (
        <PublishModal
          locale={locale}
          project={project}
          onClose={() => setPublishOpen(false)}
          onImportProjectJson={(imported) => {
            setProject(imported);
            showToast(locale === 'uz' ? 'Loyiha yuklandi' : 'Project loaded');
          }}
        />
      )}

      <CommandPalette
        open={commandOpen}
        locale={locale}
        onClose={() => setCommandOpen(false)}
        onSwitchMode={setMode}
        onAddBlock={(id) => handleAddBlock(id)}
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
