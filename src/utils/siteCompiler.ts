import { CanvasNode, PdfSheetProject, SitePage, SiteProject, SiteTheme } from '../types/studio';
import { elementStyleToInlineCss } from './nodeTree';

function escHtml(v: string): string {
  return v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function buildPdfInteractiveEmbed(pdfSheet: PdfSheetProject, theme: SiteTheme): string {
  const itemsMarkup = pdfSheet.items
    .map((item) => {
      const style = `left:${item.x}%;top:${item.y}%;width:${item.width}%;height:${item.height}%;`;
      if (item.type === 'input') {
        return `<input data-pdf-answer="${escHtml(item.expectedAnswer ?? '')}" placeholder="${escHtml(
          item.placeholder ?? item.label
        )}" style="${style}border-color:${item.color};" class="absolute px-2 text-xs font-mono bg-white/95 text-slate-900 border-2 rounded shadow-sm focus:outline-none" />`;
      }
      if (item.type === 'circle') {
        return `<button type="button" onclick="this.dataset.on=this.dataset.on==='1'?'0':'1';this.style.background=this.dataset.on==='1'?'${item.color}33':'transparent';" style="${style}border-color:${item.color};" class="absolute rounded-full border-2 transition cursor-pointer" title="${escHtml(
          item.label
        )}"></button>`;
      }
      if (item.type === 'cross') {
        return `<button type="button" onclick="this.dataset.on=this.dataset.on==='1'?'0':'1';this.style.opacity=this.dataset.on==='1'?'1':'0.35';" style="${style}border-color:${item.color};color:${item.color};opacity:0.45;" class="absolute border-2 font-mono font-bold text-sm flex items-center justify-center cursor-pointer" title="${escHtml(
          item.label
        )}">✕</button>`;
      }
      if (item.type === 'check') {
        return `<button type="button" onclick="this.dataset.on=this.dataset.on==='1'?'0':'1';this.style.background=this.dataset.on==='1'?'${item.color}':'transparent';this.style.color=this.dataset.on==='1'?'#0b0e14':'${item.color}';" style="${style}border-color:${item.color};color:${item.color};" class="absolute border-2 rounded font-bold text-xs flex items-center justify-center cursor-pointer" title="${escHtml(
          item.label
        )}">✓</button>`;
      }
      return `<button type="button" onclick="var a=new Audio('${escHtml(
        item.audioUrl ?? ''
      )}');a.play().catch(function(){});" style="${style}background:${item.color};" class="absolute rounded px-2 text-[11px] font-mono font-bold text-slate-950 flex items-center justify-center cursor-pointer shadow">▶ ${escHtml(
        item.label
      )}</button>`;
    })
    .join('\n      ');

  return `<div class="space-y-3" data-pdf-runtime>
  <div class="relative w-full aspect-[16/10] bg-slate-50 text-slate-900 border border-slate-300 overflow-hidden p-8 select-none">
    <div class="text-xs font-mono uppercase text-slate-500">ETHITH INTERACTIVE PDF SHEET // ${escHtml(pdfSheet.fileName)}</div>
    <h3 class="text-xl font-bold mt-2">${escHtml(pdfSheet.title)}</h3>
    <p class="text-sm text-slate-600 mt-4">1. She usually _____________________ English every morning before class.</p>
    <p class="text-sm text-slate-600 mt-6">2. They have _____________________ the architecture blueprint on time.</p>
    ${itemsMarkup}
  </div>
  <div class="flex items-center justify-between">
    <button type="button" onclick="(function(btn){var root=btn.closest('[data-pdf-runtime]');var ins=root.querySelectorAll('input[data-pdf-answer]');var ok=0;ins.forEach(function(el){var exp=(el.dataset.pdfAnswer||'').trim().toLowerCase();var match=!exp||el.value.trim().toLowerCase()===exp;el.style.borderColor=match?'#22c55e':'#ef4444';if(match)ok++;});root.querySelector('[data-pdf-score]').textContent='Natija: '+ok+' / '+ins.length;})(this)" class="px-4 py-2 text-xs font-semibold text-slate-950 rounded" style="background:${theme.accent}">PDF Mashqni Tekshirish</button>
    <span data-pdf-score class="text-xs font-mono" style="color:${theme.accent}"></span>
  </div>
</div>`;
}

export function serializeNodeToHtml(
  node: CanvasNode,
  theme: SiteTheme,
  pdfSheet?: PdfSheetProject,
  depth = 1
): string {
  if (node.hidden) return '';
  const pad = '  '.repeat(depth);
  const inlineCss = elementStyleToInlineCss(node.style);
  const attrs: string[] = [];
  if (node.className) attrs.push(`class="${escHtml(node.className)}"`);
  if (inlineCss) attrs.push(`style="${escHtml(inlineCss)}"`);
  if (node.animation && node.animation !== 'none') attrs.push(`data-ethith-anim="${node.animation}"`);
  if (node.tag === 'a') attrs.push(`href="${escHtml(node.href || '#')}"`);
  if (node.tag === 'img') {
    attrs.push(`src="${escHtml(node.src || '')}"`);
    attrs.push(`alt="${escHtml(node.alt || node.name)}"`);
    attrs.push('loading="lazy"');
    return `${pad}<img ${attrs.join(' ')} />`;
  }
  if (node.tag === 'input') {
    attrs.push(`placeholder="${escHtml(node.placeholder || '')}"`);
    return `${pad}<input ${attrs.join(' ')} />`;
  }
  if (node.tag === 'audio') {
    attrs.push('controls preload="none"');
    return `${pad}<audio ${attrs.join(' ')}><source src="${escHtml(node.src || '')}" type="audio/mpeg" /></audio>`;
  }

  const openTag = attrs.length > 0 ? `<${node.tag} ${attrs.join(' ')}>` : `<${node.tag}>`;

  if (node.interactiveWidget === 'pdf-embed' && pdfSheet) {
    const pdfHtml = buildPdfInteractiveEmbed(pdfSheet, theme);
    return `${pad}${openTag}\n${pad}  <div class="max-w-5xl mx-auto">${pdfHtml}</div>\n${pad}</${node.tag}>`;
  }

  const childrenHtml = (node.children ?? [])
    .map((ch) => serializeNodeToHtml(ch, theme, pdfSheet, depth + 1))
    .filter(Boolean)
    .join('\n');

  if (childrenHtml) {
    return `${pad}${openTag}\n${childrenHtml}\n${pad}</${node.tag}>`;
  }
  return `${pad}${openTag}${escHtml(node.text ?? '')}</${node.tag}>`;
}

export function compilePageDocument(page: SitePage, project: SiteProject): string {
  const bodyNodes = page.nodes
    .map((n) => serializeNodeToHtml(n, project.theme, project.pdfSheet, 1))
    .filter(Boolean)
    .join('\n\n');

  const isDark = project.theme.mode === 'dark';

  return `<!doctype html>
<html lang="uz" class="${isDark ? 'dark' : ''}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(page.title || project.name)}</title>
  <meta name="description" content="${escHtml(page.description || project.name)}" />
  <meta name="generator" content="ETHITH Reality Engine (${escHtml(project.tenantId)})" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body { font-family: 'Geist', system-ui, sans-serif; margin: 0; background: ${
      isDark ? '#0A0D14' : '#FFFFFF'
    }; color: ${isDark ? '#EDF1F7' : '#0F172A'}; }
    img { object-fit: cover; display: block; }
    button, a { cursor: pointer; text-decoration: none; }
    [data-ethith-anim] { opacity: 0; transform: translateY(14px); transition: opacity 420ms cubic-bezier(0.23,1,0.32,1), transform 420ms cubic-bezier(0.23,1,0.32,1); }
    [data-ethith-anim].is-visible { opacity: 1; transform: none; }
    @media (prefers-reduced-motion: reduce) { [data-ethith-anim] { opacity: 1; transform: none; transition: none; } }
  </style>
</head>
<body>
${bodyNodes}
  <script>
    (function(){
      var els = document.querySelectorAll('[data-ethith-anim]');
      if (!('IntersectionObserver' in window)) { els.forEach(function(e){ e.classList.add('is-visible'); }); return; }
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){ if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); } });
      }, { threshold: 0.08 });
      els.forEach(function(e){ io.observe(e); });
    })();
  </script>
</body>
</html>`;
}

export function compileProjectFiles(project: SiteProject): Record<string, string> {
  const files: Record<string, string> = {};
  project.pages.forEach((page, idx) => {
    const cleanSlug = (page.slug || `page-${idx + 1}`).replace(/[^a-z0-9-_]/gi, '').toLowerCase();
    const fileName = idx === 0 || cleanSlug === 'index' ? 'index.html' : `${cleanSlug}.html`;
    files[fileName] = compilePageDocument(page, project);
  });
  files['.nojekyll'] = '';
  files['ethith.manifest.json'] = JSON.stringify(
    {
      name: project.name,
      tenantId: project.tenantId,
      dbEngine: project.dbEngine,
      pages: project.pages.map((p) => ({ id: p.id, name: p.name, slug: p.slug })),
      collections: project.collections.map((c) => c.name),
      generatedAt: new Date().toISOString(),
    },
    null,
    2
  );
  return files;
}
