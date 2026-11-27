import { BlockTemplate, SiteTheme } from '../types/studio';

function radiusClass(radius: SiteTheme['radius'], kind: 'card' | 'btn' | 'input' = 'card'): string {
  if (radius === 'sharp') return 'rounded-none';
  if (radius === 'pill') {
    if (kind === 'btn') return 'rounded-full';
    if (kind === 'input') return 'rounded-full';
    return 'rounded-2xl';
  }
  if (kind === 'btn') return 'rounded-lg';
  if (kind === 'input') return 'rounded-lg';
  return 'rounded-xl';
}

function surfacePalette(theme: SiteTheme) {
  const isDark = theme.mode === 'dark';
  return {
    bg: isDark ? 'bg-[#0B0E14] text-slate-100' : 'bg-white text-slate-900',
    bgAlt: isDark ? 'bg-[#10151F] text-slate-100' : 'bg-slate-50 text-slate-900',
    card: isDark
      ? 'bg-[#121824] border border-slate-800/90 text-slate-100'
      : 'bg-white border border-slate-200 text-slate-900',
    muted: isDark ? 'text-slate-400' : 'text-slate-600',
    subtleBorder: isDark ? 'border-slate-800' : 'border-slate-200',
    input: isDark
      ? 'bg-[#0C1018] border border-slate-700 text-slate-100 placeholder-slate-500'
      : 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400',
  };
}

function esc(val: unknown): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const BLOCK_LIBRARY: BlockTemplate[] = [
  // ==================== NAVIGATION ====================
  {
    id: 'nav-studio-glass',
    name: 'Precision Top Navigation',
    nameUz: 'Zamonaviy Navigatsiya Paneli',
    category: 'navigation',
    source: 'Shadcn UI',
    description: 'Sticky translucent navbar with brand mark, 4 links, and primary CTA.',
    descriptionUz: 'Brend nomi, 4 ta havola va asosiy harakat tugmasi bor navigatsiya.',
    defaultProps: {
      brand: 'ETHITH Academy',
      link1: 'Kurslar',
      link2: 'Tariflar',
      link3: 'Natijalar',
      link4: 'Aloqa',
      ctaText: 'Boshlash',
      ctaUrl: '#contact',
    },
    propSchema: [
      { key: 'brand', label: 'Brand Name', labelUz: 'Brend nomi', type: 'text' },
      { key: 'link1', label: 'Link 1', labelUz: '1-havola', type: 'text' },
      { key: 'link2', label: 'Link 2', labelUz: '2-havola', type: 'text' },
      { key: 'link3', label: 'Link 3', labelUz: '3-havola', type: 'text' },
      { key: 'link4', label: 'Link 4', labelUz: '4-havola', type: 'text' },
      { key: 'ctaText', label: 'CTA Label', labelUz: 'Tugma matni', type: 'text' },
      { key: 'ctaUrl', label: 'CTA URL', labelUz: 'Tugma manzili', type: 'url' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rBtn = radiusClass(theme.radius, 'btn');
      return `<header class="${c.bg} border-b ${c.subtleBorder} sticky top-0 z-30 backdrop-blur-md">
  <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
    <a href="#" class="flex items-center gap-2.5 font-semibold tracking-tight text-base">
      <span class="w-2.5 h-2.5 inline-block" style="background:${theme.accent}"></span>
      <span>${esc(p.brand)}</span>
    </a>
    <nav class="hidden md:flex items-center gap-7 text-sm ${c.muted}">
      <a href="#section-1" class="hover:opacity-100 opacity-85 transition">${esc(p.link1)}</a>
      <a href="#section-2" class="hover:opacity-100 opacity-85 transition">${esc(p.link2)}</a>
      <a href="#section-3" class="hover:opacity-100 opacity-85 transition">${esc(p.link3)}</a>
      <a href="#contact" class="hover:opacity-100 opacity-85 transition">${esc(p.link4)}</a>
    </nav>
    <a href="${esc(p.ctaUrl)}" class="px-4 py-2 text-sm font-semibold text-slate-950 ${rBtn} transition hover:opacity-90" style="background:${theme.accent}">
      ${esc(p.ctaText)}
    </a>
  </div>
</header>`;
    },
  },
  {
    id: 'nav-commerce-bar',
    name: 'E-Commerce Utility Header',
    nameUz: 'Internet-do‘kon Sarlavhasi',
    category: 'navigation',
    source: 'Flowbite',
    description: 'Store navigation with integrated search input and cart indicator.',
    descriptionUz: 'Qidiruv maydoni va savatcha ko‘rsatkichi bilan do‘kon menyusi.',
    defaultProps: {
      brand: 'UZMART PRO',
      searchPlaceholder: 'Mahsulot qidirish...',
      link1: 'Katalog',
      link2: 'Aksiyalar',
      cartLabel: 'Savatcha (2)',
    },
    propSchema: [
      { key: 'brand', label: 'Store Name', labelUz: 'Do‘kon nomi', type: 'text' },
      { key: 'searchPlaceholder', label: 'Search Hint', labelUz: 'Qidiruv matni', type: 'text' },
      { key: 'link1', label: 'Menu 1', labelUz: 'Menyu 1', type: 'text' },
      { key: 'link2', label: 'Menu 2', labelUz: 'Menyu 2', type: 'text' },
      { key: 'cartLabel', label: 'Cart Text', labelUz: 'Savatcha matni', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rBtn = radiusClass(theme.radius, 'btn');
      const rIn = radiusClass(theme.radius, 'input');
      return `<header class="${c.bg} border-b ${c.subtleBorder}">
  <div class="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
    <div class="font-bold text-lg tracking-tight">${esc(p.brand)}</div>
    <div class="flex-1 max-w-md">
      <input type="search" placeholder="${esc(p.searchPlaceholder)}" class="w-full px-4 py-2 text-sm ${c.input} ${rIn} focus:outline-none" />
    </div>
    <div class="flex items-center gap-5 text-sm">
      <a href="#catalog" class="${c.muted} hover:opacity-100">${esc(p.link1)}</a>
      <a href="#deals" class="${c.muted} hover:opacity-100">${esc(p.link2)}</a>
      <button class="px-4 py-2 font-semibold text-slate-950 ${rBtn}" style="background:${theme.accent}">${esc(p.cartLabel)}</button>
    </div>
  </div>
</header>`;
    },
  },

  // ==================== HERO & HEADERS ====================
  {
    id: 'hero-cyber-split',
    name: 'Architectural Split Hero',
    nameUz: 'Asosiy Ikki Ustunli Hero',
    category: 'hero',
    source: 'Shadcn UI',
    description: 'High-impact split hero with bold headline, dual CTAs, and live telemetry preview.',
    descriptionUz: 'Kuchli sarlavha, ikkita tugma va jonli interfeys kartochkali hero bo‘limi.',
    defaultProps: {
      headline: 'Kelajak platformasini soniyalarda yarating',
      subheadline: 'Toza HTML va Tailwind CSS kodida ishlaydigan, o‘ta tezkor korporativ, EdTech va SaaS saytlar uchun universal tizim.',
      primaryCta: 'Hoziroq boshlash',
      secondaryCta: 'Jonli demo',
      metric1Value: '0.4s',
      metric1Label: 'Yuklanish tezligi',
      metric2Value: '99.98%',
      metric2Label: 'Barqarorlik',
      metric3Value: '24/7',
      metric3Label: 'Telegram & SMS',
    },
    propSchema: [
      { key: 'headline', label: 'Headline', labelUz: 'Asosiy sarlavha', type: 'text' },
      { key: 'subheadline', label: 'Subheadline', labelUz: 'Tavsif matni', type: 'textarea' },
      { key: 'primaryCta', label: 'Primary CTA', labelUz: 'Asosiy tugma', type: 'text' },
      { key: 'secondaryCta', label: 'Secondary CTA', labelUz: 'Ikkinchi tugma', type: 'text' },
      { key: 'metric1Value', label: 'Metric 1 Value', labelUz: 'Ko‘rsatkich 1', type: 'text' },
      { key: 'metric1Label', label: 'Metric 1 Label', labelUz: 'Nomi 1', type: 'text' },
      { key: 'metric2Value', label: 'Metric 2 Value', labelUz: 'Ko‘rsatkich 2', type: 'text' },
      { key: 'metric2Label', label: 'Metric 2 Label', labelUz: 'Nomi 2', type: 'text' },
      { key: 'metric3Value', label: 'Metric 3 Value', labelUz: 'Ko‘rsatkich 3', type: 'text' },
      { key: 'metric3Label', label: 'Metric 3 Label', labelUz: 'Nomi 3', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rBtn = radiusClass(theme.radius, 'btn');
      const rCard = radiusClass(theme.radius, 'card');
      return `<section class="${c.bg} py-20 px-6">
  <div class="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
    <div class="lg:col-span-7 space-y-6">
      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
        ${esc(p.headline)}
      </h1>
      <p class="text-lg ${c.muted} max-w-2xl leading-relaxed">
        ${esc(p.subheadline)}
      </p>
      <div class="flex flex-wrap gap-3 pt-2">
        <a href="#start" class="px-6 py-3.5 text-sm font-semibold text-slate-950 ${rBtn} transition hover:opacity-90" style="background:${theme.accent}">
          ${esc(p.primaryCta)}
        </a>
        <a href="#demo" class="px-6 py-3.5 text-sm font-semibold border ${c.subtleBorder} ${rBtn} hover:bg-white/5 transition">
          ${esc(p.secondaryCta)}
        </a>
      </div>
    </div>
    <div class="lg:col-span-5">
      <div class="${c.card} ${rCard} p-6 space-y-5 shadow-2xl">
        <div class="flex items-center justify-between border-b ${c.subtleBorder} pb-3 text-xs font-mono ${c.muted}">
          <span>RUNTIME // LIVE</span>
          <span style="color:${theme.accent}">ACTIVE</span>
        </div>
        <div class="grid grid-cols-3 gap-5">
          <div class="min-w-0">
            <div class="text-xl font-bold font-mono tabular-nums">${esc(p.metric1Value)}</div>
            <div class="text-xs ${c.muted} mt-1">${esc(p.metric1Label)}</div>
          </div>
          <div class="min-w-0">
            <div class="text-xl font-bold font-mono tabular-nums">${esc(p.metric2Value)}</div>
            <div class="text-xs ${c.muted} mt-1">${esc(p.metric2Label)}</div>
          </div>
          <div class="min-w-0">
            <div class="text-xl font-bold font-mono tabular-nums">${esc(p.metric3Value)}</div>
            <div class="text-xs ${c.muted} mt-1">${esc(p.metric3Label)}</div>
          </div>
        </div>
        <div class="h-24 ${rBtn} border ${c.subtleBorder} p-3 flex items-end gap-1.5 bg-black/20">
          <div class="flex-1 h-8" style="background:${theme.accent};opacity:0.35"></div>
          <div class="flex-1 h-12" style="background:${theme.accent};opacity:0.5"></div>
          <div class="flex-1 h-10" style="background:${theme.accent};opacity:0.45"></div>
          <div class="flex-1 h-16" style="background:${theme.accent};opacity:0.75"></div>
          <div class="flex-1 h-14" style="background:${theme.accent};opacity:0.65"></div>
          <div class="flex-1 h-20" style="background:${theme.accent}"></div>
        </div>
      </div>
    </div>
  </div>
</section>`;
    },
  },
  {
    id: 'hero-centered-editorial',
    name: 'Centered Editorial Hero',
    nameUz: 'Markaziy Katta Sarlavha',
    category: 'hero',
    source: 'Meraki UI',
    description: 'Clean centered statement hero with full-width visual frame below.',
    descriptionUz: 'Markazga tekislangan kuchli sarlavha va katta vizual ekranli hero.',
    defaultProps: {
      headline: 'Raqamli mahsulotlar uchun yagona studiya',
      subheadline: 'Dizayn, ma’lumotlar bazasi va avtomatik nashr qilish jarayonini bitta tezkor brauzer oynasida birlashtiring.',
      primaryCta: 'Bepul sinab ko‘rish',
      secondaryCta: 'Hujjatlar',
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80',
    },
    propSchema: [
      { key: 'headline', label: 'Headline', labelUz: 'Sarlavha', type: 'text' },
      { key: 'subheadline', label: 'Subheadline', labelUz: 'Tavsif', type: 'textarea' },
      { key: 'primaryCta', label: 'Primary Button', labelUz: 'Asosiy tugma', type: 'text' },
      { key: 'secondaryCta', label: 'Secondary Button', labelUz: 'Ikkinchi tugma', type: 'text' },
      { key: 'imageUrl', label: 'Showcase Image URL', labelUz: 'Rasm manzili', type: 'url' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rBtn = radiusClass(theme.radius, 'btn');
      const rCard = radiusClass(theme.radius, 'card');
      return `<section class="${c.bg} py-20 px-6">
  <div class="max-w-5xl mx-auto text-center space-y-6">
    <h1 class="text-4xl sm:text-6xl font-bold tracking-tight leading-tight">${esc(p.headline)}</h1>
    <p class="text-lg ${c.muted} max-w-2xl mx-auto">${esc(p.subheadline)}</p>
    <div class="flex justify-center gap-3 pt-2">
      <a href="#go" class="px-6 py-3 text-sm font-semibold text-slate-950 ${rBtn}" style="background:${theme.accent}">${esc(p.primaryCta)}</a>
      <a href="#docs" class="px-6 py-3 text-sm font-semibold border ${c.subtleBorder} ${rBtn}">${esc(p.secondaryCta)}</a>
    </div>
    <div class="pt-8">
      <div class="${rCard} overflow-hidden border ${c.subtleBorder} shadow-2xl">
        <img src="${esc(p.imageUrl)}" alt="${esc(p.headline)}" class="w-full h-[380px] object-cover" loading="lazy" />
      </div>
    </div>
  </div>
</section>`;
    },
  },
  {
    id: 'hero-gaming-arena',
    name: 'Esports & Gaming Showcase Hero',
    nameUz: 'O‘yin va Kibersport Hero',
    category: 'hero',
    source: 'HTMLRev',
    description: 'High-contrast gaming portal hero with live tournament counter and join CTA.',
    descriptionUz: 'Turnir hisoblagichi va yuqori kontrastli o‘yin sayti kirish qismi.',
    defaultProps: {
      headline: 'CYBER ARENA SEASON 09',
      subheadline: '50 000 000 so‘m mukofot jamg‘armasi. Real vaqtda reytinglar, jamoaviy ro‘yxatdan o‘tish va jonli efir.',
      ctaText: 'Jamoani ro‘yxatdan o‘tkazish',
      prizePool: '50,000,000 UZS',
      playersCount: '1,420+',
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80',
    },
    propSchema: [
      { key: 'headline', label: 'Arena Title', labelUz: 'Sarlavha', type: 'text' },
      { key: 'subheadline', label: 'Details', labelUz: 'Tavsif', type: 'textarea' },
      { key: 'ctaText', label: 'Action Button', labelUz: 'Tugma', type: 'text' },
      { key: 'prizePool', label: 'Prize Pool', labelUz: 'Mukofot jamg‘armasi', type: 'text' },
      { key: 'playersCount', label: 'Players', labelUz: 'Ishtirokchilar', type: 'text' },
      { key: 'imageUrl', label: 'Background Image', labelUz: 'Fon rasmi', type: 'url' },
    ],
    renderHtml: (p, theme) => {
      const rBtn = radiusClass(theme.radius, 'btn');
      return `<section class="relative bg-[#07090D] text-white py-24 px-6 overflow-hidden">
  <img src="${esc(p.imageUrl)}" alt="${esc(p.headline)}" class="absolute inset-0 w-full h-full object-cover opacity-30" />
  <div class="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#07090D]/75 to-transparent"></div>
  <div class="relative max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 items-end">
    <div class="lg:col-span-8 space-y-5">
      <h1 class="text-5xl sm:text-6xl font-bold tracking-tight uppercase">${esc(p.headline)}</h1>
      <p class="text-slate-300 text-lg max-w-xl">${esc(p.subheadline)}</p>
      <a href="#register" class="inline-block px-7 py-3.5 text-sm font-bold text-slate-950 ${rBtn}" style="background:${theme.accent}">${esc(p.ctaText)}</a>
    </div>
    <div class="lg:col-span-4 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
      <div>
        <div class="text-xs font-mono text-slate-400">PRIZE POOL</div>
        <div class="text-xl font-bold font-mono mt-1" style="color:${theme.accent}">${esc(p.prizePool)}</div>
      </div>
      <div>
        <div class="text-xs font-mono text-slate-400">PLAYERS</div>
        <div class="text-xl font-bold font-mono mt-1">${esc(p.playersCount)}</div>
      </div>
    </div>
  </div>
</section>`;
    },
  },

  // ==================== FEATURES & BENTO ====================
  {
    id: 'features-bento-grid',
    name: 'Asymmetric Bento Grid',
    nameUz: 'Asimmetrik Bento Funksiyalar',
    category: 'features',
    source: 'Shadcn UI',
    description: '4-cell asymmetric architectural bento grid highlighting platform pillars.',
    descriptionUz: 'Asosiy afzalliklarni ko‘rsatuvchi zamonaviy asimmetrik Bento panjara.',
    defaultProps: {
      heading: 'Barcha vositalar yagona yadroda',
      f1Title: 'Toza Tailwind Kod',
      f1Desc: 'Hech qanday og‘ir plaginlarsiz, 100% optimallashtirilgan HTML5 va CSS chiqish.',
      f2Title: 'Multi-Tenant SQL',
      f2Desc: 'PostgreSQL va SQLite bilan shaffof ishlash, har bir sayt alohida unikal ID ostida.',
      f3Title: 'Mahalliy To‘lovlar',
      f3Desc: 'Click, Payme, Stripe, Eskiz.uz SMS va 24/7 Telegram bot integratsiyasi.',
      f4Title: '1-Tugma Publish',
      f4Desc: 'Tayyor loyihani soniyalarda GitHub Pages va CDN tarmog‘iga joylashtirish.',
    },
    propSchema: [
      { key: 'heading', label: 'Section Heading', labelUz: 'Bo‘lim sarlavhasi', type: 'text' },
      { key: 'f1Title', label: 'Feature 1 Title', labelUz: '1-nom', type: 'text' },
      { key: 'f1Desc', label: 'Feature 1 Desc', labelUz: '1-tavsif', type: 'textarea' },
      { key: 'f2Title', label: 'Feature 2 Title', labelUz: '2-nom', type: 'text' },
      { key: 'f2Desc', label: 'Feature 2 Desc', labelUz: '2-tavsif', type: 'textarea' },
      { key: 'f3Title', label: 'Feature 3 Title', labelUz: '3-nom', type: 'text' },
      { key: 'f3Desc', label: 'Feature 3 Desc', labelUz: '3-tavsif', type: 'textarea' },
      { key: 'f4Title', label: 'Feature 4 Title', labelUz: '4-nom', type: 'text' },
      { key: 'f4Desc', label: 'Feature 4 Desc', labelUz: '4-tavsif', type: 'textarea' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      return `<section class="${c.bgAlt} py-20 px-6">
  <div class="max-w-7xl mx-auto space-y-10">
    <h2 class="text-3xl sm:text-4xl font-bold tracking-tight max-w-2xl">${esc(p.heading)}</h2>
    <div class="grid md:grid-cols-12 gap-5">
      <div class="md:col-span-7 ${c.card} ${rCard} p-8 flex flex-col justify-between min-h-[220px]">
        <div class="w-8 h-1" style="background:${theme.accent}"></div>
        <div class="space-y-2 mt-8">
          <h3 class="text-xl font-semibold">${esc(p.f1Title)}</h3>
          <p class="${c.muted} text-sm leading-relaxed">${esc(p.f1Desc)}</p>
        </div>
      </div>
      <div class="md:col-span-5 ${c.card} ${rCard} p-8 flex flex-col justify-between min-h-[220px]">
        <div class="text-xs font-mono ${c.muted}">SQL // API</div>
        <div class="space-y-2 mt-8">
          <h3 class="text-xl font-semibold">${esc(p.f2Title)}</h3>
          <p class="${c.muted} text-sm leading-relaxed">${esc(p.f2Desc)}</p>
        </div>
      </div>
      <div class="md:col-span-5 ${c.card} ${rCard} p-8 flex flex-col justify-between min-h-[220px]">
        <div class="text-xs font-mono" style="color:${theme.accent}">WEBHOOKS</div>
        <div class="space-y-2 mt-8">
          <h3 class="text-xl font-semibold">${esc(p.f3Title)}</h3>
          <p class="${c.muted} text-sm leading-relaxed">${esc(p.f3Desc)}</p>
        </div>
      </div>
      <div class="md:col-span-7 ${c.card} ${rCard} p-8 flex flex-col justify-between min-h-[220px]">
        <div class="text-xs font-mono ${c.muted}">CDN // GITHUB PAGES</div>
        <div class="space-y-2 mt-8">
          <h3 class="text-xl font-semibold">${esc(p.f4Title)}</h3>
          <p class="${c.muted} text-sm leading-relaxed">${esc(p.f4Desc)}</p>
        </div>
      </div>
    </div>
  </div>
</section>`;
    },
  },
  {
    id: 'features-comparison-table',
    name: 'Technical Specs Matrix',
    nameUz: 'Texnik Taqqoslash Jadvali',
    category: 'features',
    source: 'Flowbite',
    description: 'Clean specification matrix comparing features with tabular alignment.',
    descriptionUz: 'Imkoniyatlarni aniq jadval ko‘rinishida taqqoslovchi bo‘lim.',
    defaultProps: {
      heading: 'Arxitektura ustunliklari',
      row1Name: 'Sahifa yuklanish tezligi',
      row1Old: '3.2s – 5.8s',
      row1New: '0.3s (Static CDN)',
      row2Name: 'Ma’lumotlar bazasi',
      row2Old: 'Yopiq plaginlar',
      row2New: 'PostgreSQL / SQLite + REST',
      row3Name: 'Oylik server xarajati',
      row3Old: '$49 – $120',
      row3New: '$0 (Pages) – $5',
    },
    propSchema: [
      { key: 'heading', label: 'Heading', labelUz: 'Sarlavha', type: 'text' },
      { key: 'row1Name', label: 'Row 1 Label', labelUz: '1-qator', type: 'text' },
      { key: 'row1Old', label: 'Row 1 Legacy', labelUz: '1-eski', type: 'text' },
      { key: 'row1New', label: 'Row 1 ETHITH', labelUz: '1-yangi', type: 'text' },
      { key: 'row2Name', label: 'Row 2 Label', labelUz: '2-qator', type: 'text' },
      { key: 'row2Old', label: 'Row 2 Legacy', labelUz: '2-eski', type: 'text' },
      { key: 'row2New', label: 'Row 2 ETHITH', labelUz: '2-yangi', type: 'text' },
      { key: 'row3Name', label: 'Row 3 Label', labelUz: '3-qator', type: 'text' },
      { key: 'row3Old', label: 'Row 3 Legacy', labelUz: '3-eski', type: 'text' },
      { key: 'row3New', label: 'Row 3 ETHITH', labelUz: '3-yangi', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      return `<section class="${c.bg} py-16 px-6">
  <div class="max-w-5xl mx-auto space-y-8">
    <h2 class="text-3xl font-bold tracking-tight">${esc(p.heading)}</h2>
    <div class="${c.card} ${rCard} overflow-hidden">
      <table class="w-full text-left text-sm">
        <thead class="border-b ${c.subtleBorder} text-xs uppercase font-mono ${c.muted}">
          <tr>
            <th class="px-6 py-4">Mezon</th>
            <th class="px-6 py-4">An’anaviy CMS</th>
            <th class="px-6 py-4" style="color:${theme.accent}">ETHITH Reality</th>
          </tr>
        </thead>
        <tbody class="divide-y ${c.subtleBorder}">
          <tr>
            <td class="px-6 py-4 font-medium">${esc(p.row1Name)}</td>
            <td class="px-6 py-4 ${c.muted}">${esc(p.row1Old)}</td>
            <td class="px-6 py-4 font-semibold">${esc(p.row1New)}</td>
          </tr>
          <tr>
            <td class="px-6 py-4 font-medium">${esc(p.row2Name)}</td>
            <td class="px-6 py-4 ${c.muted}">${esc(p.row2Old)}</td>
            <td class="px-6 py-4 font-semibold">${esc(p.row2New)}</td>
          </tr>
          <tr>
            <td class="px-6 py-4 font-medium">${esc(p.row3Name)}</td>
            <td class="px-6 py-4 ${c.muted}">${esc(p.row3Old)}</td>
            <td class="px-6 py-4 font-semibold">${esc(p.row3New)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`;
    },
  },

  // ==================== COMMERCE & PRICING ====================
  {
    id: 'commerce-pricing-tiers',
    name: '3-Tier Pricing + Local Pay',
    nameUz: 'Tariflar Jadvali (Click/Payme)',
    category: 'commerce',
    source: 'Meraki UI',
    description: '3-column pricing block with highlighted Pro tier and Click/Payme/Stripe badge strip.',
    descriptionUz: 'Uch bosqichli tariflar va Click/Payme/Stripe qo‘llab-quvvatlashi.',
    defaultProps: {
      heading: 'Shaffof va moslashuvchan tariflar',
      plan1Name: 'Start',
      plan1Price: 'Bepul',
      plan1Desc: 'GitHub Pages orqali statik saytlar va cheksiz bloklar.',
      plan2Name: 'Pro Studio',
      plan2Price: '$15 / oy',
      plan2Desc: 'Multi-Tenant PostgreSQL, RBAC rollar, Telegram bot va SMS.',
      plan3Name: 'Enterprise',
      plan3Price: '$49 / oy',
      plan3Desc: 'Maxsus server, cheksiz EdTech PDF darsliklar va API.',
      ctaText: 'Tanlash',
    },
    propSchema: [
      { key: 'heading', label: 'Heading', labelUz: 'Sarlavha', type: 'text' },
      { key: 'plan1Name', label: 'Plan 1 Name', labelUz: '1-tarif nomi', type: 'text' },
      { key: 'plan1Price', label: 'Plan 1 Price', labelUz: '1-narx', type: 'text' },
      { key: 'plan1Desc', label: 'Plan 1 Desc', labelUz: '1-tavsif', type: 'text' },
      { key: 'plan2Name', label: 'Plan 2 Name', labelUz: '2-tarif nomi', type: 'text' },
      { key: 'plan2Price', label: 'Plan 2 Price', labelUz: '2-narx', type: 'text' },
      { key: 'plan2Desc', label: 'Plan 2 Desc', labelUz: '2-tavsif', type: 'text' },
      { key: 'plan3Name', label: 'Plan 3 Name', labelUz: '3-tarif nomi', type: 'text' },
      { key: 'plan3Price', label: 'Plan 3 Price', labelUz: '3-narx', type: 'text' },
      { key: 'plan3Desc', label: 'Plan 3 Desc', labelUz: '3-tavsif', type: 'text' },
      { key: 'ctaText', label: 'Button Text', labelUz: 'Tugma matni', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      const rBtn = radiusClass(theme.radius, 'btn');
      return `<section id="pricing" class="${c.bg} py-20 px-6">
  <div class="max-w-7xl mx-auto space-y-12">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <h2 class="text-3xl sm:text-4xl font-bold tracking-tight">${esc(p.heading)}</h2>
      <div class="flex items-center gap-3 text-xs font-mono ${c.muted}">
        <span class="px-2.5 py-1 border ${c.subtleBorder} ${rBtn}">CLICK</span>
        <span class="px-2.5 py-1 border ${c.subtleBorder} ${rBtn}">PAYME</span>
        <span class="px-2.5 py-1 border ${c.subtleBorder} ${rBtn}">STRIPE</span>
      </div>
    </div>
    <div class="grid md:grid-cols-3 gap-6">
      <div class="${c.card} ${rCard} p-7 flex flex-col justify-between space-y-6">
        <div class="space-y-3">
          <h3 class="text-lg font-semibold">${esc(p.plan1Name)}</h3>
          <div class="text-3xl font-bold font-mono">${esc(p.plan1Price)}</div>
          <p class="text-sm ${c.muted}">${esc(p.plan1Desc)}</p>
        </div>
        <a href="#checkout-1" class="w-full text-center py-2.5 text-sm font-semibold border ${c.subtleBorder} ${rBtn}">${esc(p.ctaText)}</a>
      </div>
      <div class="${c.card} ${rCard} p-7 flex flex-col justify-between space-y-6 ring-1" style="--tw-ring-color:${theme.accent}">
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold">${esc(p.plan2Name)}</h3>
            <span class="text-xs font-mono font-semibold" style="color:${theme.accent}">TAVSIYA</span>
          </div>
          <div class="text-3xl font-bold font-mono">${esc(p.plan2Price)}</div>
          <p class="text-sm ${c.muted}">${esc(p.plan2Desc)}</p>
        </div>
        <a href="#checkout-2" class="w-full text-center py-2.5 text-sm font-semibold text-slate-950 ${rBtn}" style="background:${theme.accent}">${esc(p.ctaText)}</a>
      </div>
      <div class="${c.card} ${rCard} p-7 flex flex-col justify-between space-y-6">
        <div class="space-y-3">
          <h3 class="text-lg font-semibold">${esc(p.plan3Name)}</h3>
          <div class="text-3xl font-bold font-mono">${esc(p.plan3Price)}</div>
          <p class="text-sm ${c.muted}">${esc(p.plan3Desc)}</p>
        </div>
        <a href="#checkout-3" class="w-full text-center py-2.5 text-sm font-semibold border ${c.subtleBorder} ${rBtn}">${esc(p.ctaText)}</a>
      </div>
    </div>
  </div>
</section>`;
    },
  },
  {
    id: 'commerce-product-grid',
    name: 'E-Commerce Product Showcase',
    nameUz: 'Mahsulotlar Katalogi',
    category: 'commerce',
    source: 'Tailblocks',
    description: '3-product storefront grid with pricing and add-to-cart action.',
    descriptionUz: 'Rasm, narx va savatchaga qo‘shish tugmali 3 ta mahsulot kartochkasi.',
    defaultProps: {
      heading: 'Ommabop mahsulotlar',
      item1Name: 'Studio Monitor 4K',
      item1Price: '4 890 000 so‘m',
      item1Img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
      item2Name: 'Mexanik Klaviatura Pro',
      item2Price: '1 250 000 so‘m',
      item2Img: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80',
      item3Name: 'Audio Interfeys USB-C',
      item3Price: '2 400 000 so‘m',
      item3Img: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
      buyText: 'Sotib olish',
    },
    propSchema: [
      { key: 'heading', label: 'Catalog Heading', labelUz: 'Bo‘lim sarlavhasi', type: 'text' },
      { key: 'item1Name', label: 'Product 1', labelUz: '1-mahsulot', type: 'text' },
      { key: 'item1Price', label: 'Price 1', labelUz: '1-narx', type: 'text' },
      { key: 'item1Img', label: 'Image 1 URL', labelUz: '1-rasm', type: 'url' },
      { key: 'item2Name', label: 'Product 2', labelUz: '2-mahsulot', type: 'text' },
      { key: 'item2Price', label: 'Price 2', labelUz: '2-narx', type: 'text' },
      { key: 'item2Img', label: 'Image 2 URL', labelUz: '2-rasm', type: 'url' },
      { key: 'item3Name', label: 'Product 3', labelUz: '3-mahsulot', type: 'text' },
      { key: 'item3Price', label: 'Price 3', labelUz: '3-narx', type: 'text' },
      { key: 'item3Img', label: 'Image 3 URL', labelUz: '3-rasm', type: 'url' },
      { key: 'buyText', label: 'Buy Label', labelUz: 'Tugma matni', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      const rBtn = radiusClass(theme.radius, 'btn');
      const items = [
        { name: p.item1Name, price: p.item1Price, img: p.item1Img },
        { name: p.item2Name, price: p.item2Price, img: p.item2Img },
        { name: p.item3Name, price: p.item3Price, img: p.item3Img },
      ];
      return `<section id="catalog" class="${c.bgAlt} py-16 px-6">
  <div class="max-w-7xl mx-auto space-y-8">
    <h2 class="text-3xl font-bold tracking-tight">${esc(p.heading)}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${items
        .map(
          (item) => `<article class="${c.card} ${rCard} overflow-hidden flex flex-col">
        <img src="${esc(item.img)}" alt="${esc(item.name)}" class="w-full h-52 object-cover" loading="lazy" />
        <div class="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <h3 class="font-semibold text-base">${esc(item.name)}</h3>
            <p class="font-mono text-sm mt-1" style="color:${theme.accent}">${esc(item.price)}</p>
          </div>
          <button class="w-full py-2.5 text-sm font-semibold text-slate-950 ${rBtn}" style="background:${theme.accent}">${esc(p.buyText)}</button>
        </div>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;
    },
  },

  // ==================== EDTECH & INTERACTIVE ====================
  {
    id: 'edtech-interactive-exercise',
    name: 'Interactive Quiz & Fill-in-Blank',
    nameUz: 'Interaktiv Mashq Kataklari',
    category: 'edtech',
    source: 'ETHITH EdTech',
    description: 'Live fill-in-the-blank educational widget with instant browser auto-checking.',
    descriptionUz: 'O‘quvchi javob yozib, bir tugma bilan natijani tekshiradigan interaktiv mashq.',
    defaultProps: {
      heading: 'Unit 04 — Interaktiv Grammatika Mashqi',
      instruction: 'Bo‘sh kataklarga to‘g‘ri fe’l shaklini yozing va tekshiring:',
      q1Prefix: '1. She usually',
      q1Answer: 'studies',
      q1Suffix: 'English in the evening.',
      q2Prefix: '2. They have',
      q2Answer: 'finished',
      q2Suffix: 'the project on time.',
      q3Prefix: '3. We are',
      q3Answer: 'building',
      q3Suffix: 'a universal web engine.',
      checkLabel: 'Natijani tekshirish',
    },
    propSchema: [
      { key: 'heading', label: 'Lesson Title', labelUz: 'Mashq sarlavhasi', type: 'text' },
      { key: 'instruction', label: 'Instruction', labelUz: 'Ko‘rsatma', type: 'text' },
      { key: 'q1Prefix', label: 'Q1 Before Blank', labelUz: '1-savol boshi', type: 'text' },
      { key: 'q1Answer', label: 'Q1 Correct Answer', labelUz: '1-to‘g‘ri javob', type: 'text' },
      { key: 'q1Suffix', label: 'Q1 After Blank', labelUz: '1-savol davomi', type: 'text' },
      { key: 'q2Prefix', label: 'Q2 Before Blank', labelUz: '2-savol boshi', type: 'text' },
      { key: 'q2Answer', label: 'Q2 Correct Answer', labelUz: '2-to‘g‘ri javob', type: 'text' },
      { key: 'q2Suffix', label: 'Q2 After Blank', labelUz: '2-savol davomi', type: 'text' },
      { key: 'q3Prefix', label: 'Q3 Before Blank', labelUz: '3-savol boshi', type: 'text' },
      { key: 'q3Answer', label: 'Q3 Correct Answer', labelUz: '3-to‘g‘ri javob', type: 'text' },
      { key: 'q3Suffix', label: 'Q3 After Blank', labelUz: '3-savol davomi', type: 'text' },
      { key: 'checkLabel', label: 'Check Button', labelUz: 'Tekshirish tugmasi', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      const rBtn = radiusClass(theme.radius, 'btn');
      const rIn = radiusClass(theme.radius, 'input');
      return `<section class="${c.bg} py-16 px-6">
  <div class="max-w-4xl mx-auto ${c.card} ${rCard} p-8 space-y-6" data-ethith-quiz>
    <div>
      <h2 class="text-2xl font-bold tracking-tight">${esc(p.heading)}</h2>
      <p class="text-sm ${c.muted} mt-1">${esc(p.instruction)}</p>
    </div>
    <div class="space-y-4 text-base">
      <div class="flex flex-wrap items-center gap-2">
        <span>${esc(p.q1Prefix)}</span>
        <input data-answer="${esc(p.q1Answer)}" placeholder="..." class="w-36 px-3 py-1.5 text-sm font-mono ${c.input} ${rIn}" />
        <span>${esc(p.q1Suffix)}</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span>${esc(p.q2Prefix)}</span>
        <input data-answer="${esc(p.q2Answer)}" placeholder="..." class="w-36 px-3 py-1.5 text-sm font-mono ${c.input} ${rIn}" />
        <span>${esc(p.q2Suffix)}</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span>${esc(p.q3Prefix)}</span>
        <input data-answer="${esc(p.q3Answer)}" placeholder="..." class="w-36 px-3 py-1.5 text-sm font-mono ${c.input} ${rIn}" />
        <span>${esc(p.q3Suffix)}</span>
      </div>
    </div>
    <div class="flex items-center justify-between pt-2">
      <button type="button" onclick="(function(btn){var box=btn.closest('[data-ethith-quiz]');var ins=box.querySelectorAll('input[data-answer]');var ok=0;ins.forEach(function(i){var good=i.value.trim().toLowerCase()===i.dataset.answer.trim().toLowerCase();i.style.borderColor=good?'#22c55e':'#ef4444';if(good)ok++;});box.querySelector('[data-score]').textContent=ok+' / '+ins.length+' to\\'g\\'ri';})(this)" class="px-5 py-2.5 text-sm font-semibold text-slate-950 ${rBtn}" style="background:${theme.accent}">${esc(p.checkLabel)}</button>
      <span data-score class="text-sm font-mono font-semibold" style="color:${theme.accent}"></span>
    </div>
  </div>
</section>`;
    },
  },
  {
    id: 'edtech-audio-player',
    name: 'Interactive Audio Lesson Player',
    nameUz: 'Interaktiv Audio Dars Pleeri',
    category: 'edtech',
    source: 'ETHITH EdTech',
    description: 'Listening comprehension player with transcript toggle and speed controls.',
    descriptionUz: 'Listening mashqlari uchun transkript va tezlik boshqaruvli audio pleer.',
    defaultProps: {
      lessonTitle: 'Listening Track 07 — Academic Dialogue',
      speaker: 'Dr. Kamola Karimova · 04:18',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      transcript: 'Welcome to module seven. Today we examine how modular headless architectures accelerate digital classrooms across Central Asia.',
    },
    propSchema: [
      { key: 'lessonTitle', label: 'Track Title', labelUz: 'Dars nomi', type: 'text' },
      { key: 'speaker', label: 'Speaker / Duration', labelUz: 'Muallif / Vaqt', type: 'text' },
      { key: 'audioUrl', label: 'Audio MP3 URL', labelUz: 'Audio havola', type: 'url' },
      { key: 'transcript', label: 'Transcript', labelUz: 'Matn (Transcript)', type: 'textarea' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      return `<section class="${c.bgAlt} py-12 px-6">
  <div class="max-w-4xl mx-auto ${c.card} ${rCard} p-6 space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 class="text-lg font-semibold">${esc(p.lessonTitle)}</h3>
        <p class="text-xs font-mono ${c.muted} mt-0.5">${esc(p.speaker)}</p>
      </div>
      <span class="px-2.5 py-1 text-xs font-mono border ${c.subtleBorder}" style="color:${theme.accent}">AUDIO LESSON</span>
    </div>
    <audio controls preload="none" class="w-full">
      <source src="${esc(p.audioUrl)}" type="audio/mpeg" />
    </audio>
    <details class="border-t ${c.subtleBorder} pt-4">
      <summary class="text-xs font-mono uppercase cursor-pointer ${c.muted}">Transkriptni ko‘rish</summary>
      <p class="mt-3 text-sm leading-relaxed ${c.muted}">${esc(p.transcript)}</p>
    </details>
  </div>
</section>`;
    },
  },
  {
    id: 'edtech-pdf-embed',
    name: 'Interactive PDF Overlay Embed',
    nameUz: 'Interaktiv PDF Darslik Moduli',
    category: 'edtech',
    source: 'ETHITH EdTech',
    description: 'Embeds your interactive PDF Overlay worksheet (inputs, circles, crosses) right on the page.',
    descriptionUz: 'PDF Overlay studiyasida yaratilgan interaktiv darslikni sahifaga joylashtiradi.',
    defaultProps: {
      heading: 'Interaktiv PDF Darslik — 1-Topshiriq',
      subtitle: 'PDF ustidagi kataklarga javob yozing, to‘g‘ri variantni aylana bilan belgilang yoki X qo‘ying.',
    },
    propSchema: [
      { key: 'heading', label: 'Worksheet Heading', labelUz: 'Topshiriq sarlavhasi', type: 'text' },
      { key: 'subtitle', label: 'Description', labelUz: 'Tavsif', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      return `<section class="${c.bg} py-16 px-6">
  <div class="max-w-5xl mx-auto ${c.card} ${rCard} p-8 space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-4 border-b ${c.subtleBorder} pb-4">
      <div>
        <h2 class="text-2xl font-bold">${esc(p.heading)}</h2>
        <p class="text-sm ${c.muted} mt-1">${esc(p.subtitle)}</p>
      </div>
      <span class="px-3 py-1 text-xs font-mono font-semibold text-slate-950" style="background:${theme.accent}">PDF OVERLAY LIVE</span>
    </div>
    <div data-ethith-pdf-mount class="min-h-[340px] border border-dashed ${c.subtleBorder} p-6 flex flex-col justify-between bg-black/15">
      <div class="grid sm:grid-cols-2 gap-4 text-sm">
        <div class="p-4 border ${c.subtleBorder}">
          <div class="font-mono text-xs ${c.muted} mb-2">INPUT FIELD #1</div>
          <input placeholder="Javobingizni kiriting..." class="w-full px-3 py-2 text-sm ${c.input}" />
        </div>
        <div class="p-4 border ${c.subtleBorder} flex items-center justify-between">
          <div>
            <div class="font-mono text-xs ${c.muted}">INTERACTIVE MARKERS</div>
            <div class="mt-1 font-medium">Circle &amp; Cross Layers</div>
          </div>
          <div class="flex gap-2">
            <button type="button" onclick="this.classList.toggle('ring-2')" class="w-9 h-9 rounded-full border-2 font-mono text-xs" style="border-color:${theme.accent}">O</button>
            <button type="button" onclick="this.classList.toggle('bg-red-500/30')" class="w-9 h-9 border-2 border-red-500 text-red-400 font-mono text-xs">X</button>
          </div>
        </div>
      </div>
      <p class="text-xs font-mono ${c.muted} pt-4">PDF Overlay Studio’da sozlangan barcha maydonlar Publish vaqtida avtomatik ulanadi.</p>
    </div>
  </div>
</section>`;
    },
  },

  // ==================== SAAS & METRICS ====================
  {
    id: 'saas-stats-strip',
    name: 'Live Metrics Telemetry Strip',
    nameUz: 'Raqamli Ko‘rsatkichlar Paneli',
    category: 'saas',
    source: 'Tailblocks',
    description: '4-column horizontal KPI strip with tabular monospace figures.',
    descriptionUz: '4 ta asosiy natijani ko‘rsatuvchi ixcham statistika qatori.',
    defaultProps: {
      m1Val: '120,000+',
      m1Label: 'Faol foydalanuvchilar',
      m2Val: '48 ms',
      m2Label: 'O‘rtacha API javobi',
      m3Val: '14,500',
      m3Label: 'Nashr qilingan saytlar',
      m4Val: '99.99%',
      m4Label: 'CDN Uptime',
    },
    propSchema: [
      { key: 'm1Val', label: 'Stat 1 Value', labelUz: '1-qiymat', type: 'text' },
      { key: 'm1Label', label: 'Stat 1 Label', labelUz: '1-nom', type: 'text' },
      { key: 'm2Val', label: 'Stat 2 Value', labelUz: '2-qiymat', type: 'text' },
      { key: 'm2Label', label: 'Stat 2 Label', labelUz: '2-nom', type: 'text' },
      { key: 'm3Val', label: 'Stat 3 Value', labelUz: '3-qiymat', type: 'text' },
      { key: 'm3Label', label: 'Stat 3 Label', labelUz: '3-nom', type: 'text' },
      { key: 'm4Val', label: 'Stat 4 Value', labelUz: '4-qiymat', type: 'text' },
      { key: 'm4Label', label: 'Stat 4 Label', labelUz: '4-nom', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      return `<section class="${c.bgAlt} border-y ${c.subtleBorder} py-12 px-6">
  <div class="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
    <div>
      <div class="text-3xl font-bold font-mono" style="color:${theme.accent}">${esc(p.m1Val)}</div>
      <div class="text-sm ${c.muted} mt-1">${esc(p.m1Label)}</div>
    </div>
    <div>
      <div class="text-3xl font-bold font-mono">${esc(p.m2Val)}</div>
      <div class="text-sm ${c.muted} mt-1">${esc(p.m2Label)}</div>
    </div>
    <div>
      <div class="text-3xl font-bold font-mono">${esc(p.m3Val)}</div>
      <div class="text-sm ${c.muted} mt-1">${esc(p.m3Label)}</div>
    </div>
    <div>
      <div class="text-3xl font-bold font-mono">${esc(p.m4Val)}</div>
      <div class="text-sm ${c.muted} mt-1">${esc(p.m4Label)}</div>
    </div>
  </div>
</section>`;
    },
  },
  {
    id: 'saas-testimonials-wall',
    name: 'Client Proof Grid',
    nameUz: 'Mijozlar Fikrlari',
    category: 'saas',
    source: 'Meraki UI',
    description: '3 authentic client reviews with roles and organizations.',
    descriptionUz: '3 ta real formatdagi mijoz fikri va tashkilot nomi.',
    defaultProps: {
      heading: 'Jamoalar ishonchi',
      q1Text: 'Avval har bir landing uchun 2 hafta ketardi. Hozir toza Tailwind kodda 20 daqiqada GitHub Pages’ga chiqaramiz.',
      q1Author: 'Sardorbek Alimov',
      q1Role: 'CTO, Zukko Ta’lim',
      q2Text: 'PDF darslik ustiga interaktiv kataklar qo‘yish o‘quvchilarimizning uy vazifasi faolligini 3 barobar oshirdi.',
      q2Author: 'Dilnoza Rustamova',
      q2Role: 'Akademik direktor, English Hub',
      q3Text: 'Eskiz.uz SMS va Telegram bot webhooklari bitta panelda sozlanishi biznesimizni to‘liq avtomatlashtirdi.',
      q3Author: 'Jasur Toshmatov',
      q3Role: 'Asoschi, UzMart Digital',
    },
    propSchema: [
      { key: 'heading', label: 'Heading', labelUz: 'Sarlavha', type: 'text' },
      { key: 'q1Text', label: 'Quote 1', labelUz: '1-fikr', type: 'textarea' },
      { key: 'q1Author', label: 'Author 1', labelUz: '1-muallif', type: 'text' },
      { key: 'q1Role', label: 'Role 1', labelUz: '1-lavozim', type: 'text' },
      { key: 'q2Text', label: 'Quote 2', labelUz: '2-fikr', type: 'textarea' },
      { key: 'q2Author', label: 'Author 2', labelUz: '2-muallif', type: 'text' },
      { key: 'q2Role', label: 'Role 2', labelUz: '2-lavozim', type: 'text' },
      { key: 'q3Text', label: 'Quote 3', labelUz: '3-fikr', type: 'textarea' },
      { key: 'q3Author', label: 'Author 3', labelUz: '3-muallif', type: 'text' },
      { key: 'q3Role', label: 'Role 3', labelUz: '3-lavozim', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      const quotes = [
        { text: p.q1Text, author: p.q1Author, role: p.q1Role },
        { text: p.q2Text, author: p.q2Author, role: p.q2Role },
        { text: p.q3Text, author: p.q3Author, role: p.q3Role },
      ];
      return `<section class="${c.bg} py-20 px-6">
  <div class="max-w-7xl mx-auto space-y-10">
    <h2 class="text-3xl font-bold tracking-tight">${esc(p.heading)}</h2>
    <div class="grid md:grid-cols-3 gap-6">
      ${quotes
        .map(
          (q) => `<blockquote class="${c.card} ${rCard} p-6 flex flex-col justify-between gap-6">
        <p class="text-sm leading-relaxed">${esc(q.text)}</p>
        <footer class="border-t ${c.subtleBorder} pt-4">
          <div class="font-semibold text-sm">${esc(q.author)}</div>
          <div class="text-xs ${c.muted}">${esc(q.role)}</div>
        </footer>
      </blockquote>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;
    },
  },

  // ==================== FORMS & AUTH ====================
  {
    id: 'form-contact-webhook',
    name: 'Lead Form (Telegram + SMS Ready)',
    nameUz: 'Aloqa Formasi (Telegram & SMS)',
    category: 'forms',
    source: 'Flowbite',
    description: 'Contact form wired for Telegram bot & Eskiz.uz SMS webhook delivery.',
    descriptionUz: 'Telegram bot va Eskiz.uz SMS shlyuziga ulashga tayyor ariza formasi.',
    defaultProps: {
      heading: 'Loyihangizni muhokama qilamiz',
      subtitle: 'Ma’lumotlaringizni qoldiring — 5 daqiqada Telegram va SMS orqali bog‘lanamiz.',
      namePlaceholder: 'Ismingiz',
      phonePlaceholder: '+998 90 123 45 67',
      msgPlaceholder: 'Loyiha haqida qisqacha...',
      submitText: 'Ariza yuborish',
    },
    propSchema: [
      { key: 'heading', label: 'Heading', labelUz: 'Sarlavha', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', labelUz: 'Tavsif', type: 'text' },
      { key: 'namePlaceholder', label: 'Name Input', labelUz: 'Ism maydoni', type: 'text' },
      { key: 'phonePlaceholder', label: 'Phone Input', labelUz: 'Telefon maydoni', type: 'text' },
      { key: 'msgPlaceholder', label: 'Message Input', labelUz: 'Xabar maydoni', type: 'text' },
      { key: 'submitText', label: 'Submit Button', labelUz: 'Yuborish tugmasi', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      const rIn = radiusClass(theme.radius, 'input');
      const rBtn = radiusClass(theme.radius, 'btn');
      return `<section id="contact" class="${c.bgAlt} py-20 px-6">
  <div class="max-w-3xl mx-auto ${c.card} ${rCard} p-8 sm:p-10 space-y-6">
    <div>
      <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">${esc(p.heading)}</h2>
      <p class="text-sm ${c.muted} mt-2">${esc(p.subtitle)}</p>
    </div>
    <form onsubmit="event.preventDefault();this.querySelector('[data-ok]').classList.remove('hidden');" class="space-y-4">
      <div class="grid sm:grid-cols-2 gap-4">
        <input required type="text" placeholder="${esc(p.namePlaceholder)}" class="w-full px-4 py-3 text-sm ${c.input} ${rIn}" />
        <input required type="tel" placeholder="${esc(p.phonePlaceholder)}" class="w-full px-4 py-3 text-sm ${c.input} ${rIn}" />
      </div>
      <textarea rows="4" placeholder="${esc(p.msgPlaceholder)}" class="w-full px-4 py-3 text-sm ${c.input} ${rIn}"></textarea>
      <div class="flex flex-wrap items-center justify-between gap-4">
        <button type="submit" class="px-6 py-3 text-sm font-semibold text-slate-950 ${rBtn}" style="background:${theme.accent}">${esc(p.submitText)}</button>
        <span data-ok class="hidden text-sm font-mono text-emerald-400">Ariza qabul qilindi ✓</span>
      </div>
    </form>
  </div>
</section>`;
    },
  },
  {
    id: 'form-auth-portal',
    name: 'RBAC Portal Login Card',
    nameUz: 'Tizimga Kirish (Login) Bloki',
    category: 'forms',
    source: 'Shadcn UI',
    description: 'Clean authentication form supporting Student, Teacher, and Admin roles.',
    descriptionUz: 'O‘quvchi, O‘qituvchi va Admin rollari uchun zamonaviy kirish oynasi.',
    defaultProps: {
      heading: 'Shaxsiy kabinetga kirish',
      subtitle: 'Telefon raqamingiz yoki email orqali tizimga kiring.',
      emailPlaceholder: 'email@ethith.uz',
      submitText: 'Kirish',
    },
    propSchema: [
      { key: 'heading', label: 'Heading', labelUz: 'Sarlavha', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', labelUz: 'Tavsif', type: 'text' },
      { key: 'emailPlaceholder', label: 'Email Placeholder', labelUz: 'Email namunasi', type: 'text' },
      { key: 'submitText', label: 'Submit Text', labelUz: 'Tugma', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      const rIn = radiusClass(theme.radius, 'input');
      const rBtn = radiusClass(theme.radius, 'btn');
      return `<section class="${c.bg} py-16 px-6">
  <div class="max-w-md mx-auto ${c.card} ${rCard} p-8 space-y-6">
    <div>
      <h2 class="text-2xl font-bold tracking-tight">${esc(p.heading)}</h2>
      <p class="text-sm ${c.muted} mt-1">${esc(p.subtitle)}</p>
    </div>
    <form onsubmit="event.preventDefault();" class="space-y-4">
      <input type="email" required placeholder="${esc(p.emailPlaceholder)}" class="w-full px-4 py-2.5 text-sm ${c.input} ${rIn}" />
      <input type="password" required placeholder="••••••••" class="w-full px-4 py-2.5 text-sm ${c.input} ${rIn}" />
      <button type="submit" class="w-full py-2.5 text-sm font-semibold text-slate-950 ${rBtn}" style="background:${theme.accent}">${esc(p.submitText)}</button>
    </form>
  </div>
</section>`;
    },
  },

  // ==================== FOOTERS & CTA ====================
  {
    id: 'cta-banner-sharp',
    name: 'High-Contrast Action Banner',
    nameUz: 'Harakatga Chaqiruvchi CTA',
    category: 'footer',
    source: 'HTMLRev',
    description: 'Focused end-of-page call-to-action strip with crisp border.',
    descriptionUz: 'Sahifa yakunida foydalanuvchini harakatga undovchi aniq CTA qismi.',
    defaultProps: {
      heading: 'O‘z saytingizni bugun ishga tushiring',
      subtitle: 'Hech qanday dastur o‘rnatmasdan, to‘g‘ridan-to‘g‘ri brauzerda yig‘ing va GitHub Pages’ga chiqaring.',
      ctaText: 'Bepul boshlash',
    },
    propSchema: [
      { key: 'heading', label: 'Heading', labelUz: 'Sarlavha', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', labelUz: 'Tavsif', type: 'text' },
      { key: 'ctaText', label: 'CTA Button', labelUz: 'Tugma', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      const rCard = radiusClass(theme.radius, 'card');
      const rBtn = radiusClass(theme.radius, 'btn');
      return `<section class="${c.bg} py-16 px-6">
  <div class="max-w-7xl mx-auto ${c.card} ${rCard} p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
    <div class="space-y-2 max-w-2xl">
      <h2 class="text-3xl font-bold tracking-tight">${esc(p.heading)}</h2>
      <p class="${c.muted} text-base">${esc(p.subtitle)}</p>
    </div>
    <a href="#contact" class="px-7 py-3.5 text-sm font-semibold text-slate-950 ${rBtn} shrink-0" style="background:${theme.accent}">${esc(p.ctaText)}</a>
  </div>
</section>`;
    },
  },
  {
    id: 'footer-fat-columns',
    name: 'Multi-Column Fat Footer',
    nameUz: 'To‘liq Ko‘p Ustunli Footer',
    category: 'footer',
    source: 'Tailblocks',
    description: 'Structured 4-column enterprise footer with copyright and status indicator.',
    descriptionUz: '4 ustunli korporativ footer, havolalar va mualliflik huquqi.',
    defaultProps: {
      brand: 'ETHITH Reality',
      tagline: 'Universal No-Code + Pro-Code veb-konstruktor va Next-Gen CMS platformasi.',
      copyright: '© 2026 ETHITH Reality. Barcha huquqlar himoyalangan.',
      col1Title: 'Platforma',
      col2Title: 'Modullar',
      col3Title: 'Aloqa',
    },
    propSchema: [
      { key: 'brand', label: 'Brand', labelUz: 'Brend', type: 'text' },
      { key: 'tagline', label: 'Tagline', labelUz: 'Qisqa tavsif', type: 'text' },
      { key: 'copyright', label: 'Copyright', labelUz: 'Copyright matni', type: 'text' },
      { key: 'col1Title', label: 'Col 1 Title', labelUz: '1-ustun', type: 'text' },
      { key: 'col2Title', label: 'Col 2 Title', labelUz: '2-ustun', type: 'text' },
      { key: 'col3Title', label: 'Col 3 Title', labelUz: '3-ustun', type: 'text' },
    ],
    renderHtml: (p, theme) => {
      const c = surfacePalette(theme);
      return `<footer class="${c.bg} border-t ${c.subtleBorder} py-14 px-6">
  <div class="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
    <div class="space-y-3">
      <div class="font-bold text-base flex items-center gap-2">
        <span class="w-2.5 h-2.5 inline-block" style="background:${theme.accent}"></span>
        ${esc(p.brand)}
      </div>
      <p class="text-sm ${c.muted} leading-relaxed">${esc(p.tagline)}</p>
    </div>
    <div class="space-y-2.5 text-sm">
      <div class="font-semibold">${esc(p.col1Title)}</div>
      <ul class="space-y-1.5 ${c.muted}">
        <li><a href="#" class="hover:opacity-100">Canvas Builder</a></li>
        <li><a href="#" class="hover:opacity-100">SQL Data Engine</a></li>
        <li><a href="#" class="hover:opacity-100">GitHub Pages CDN</a></li>
      </ul>
    </div>
    <div class="space-y-2.5 text-sm">
      <div class="font-semibold">${esc(p.col2Title)}</div>
      <ul class="space-y-1.5 ${c.muted}">
        <li><a href="#" class="hover:opacity-100">PDF Overlay Studio</a></li>
        <li><a href="#" class="hover:opacity-100">RBAC &amp; Webhooks</a></li>
        <li><a href="#" class="hover:opacity-100">Click / Payme / Eskiz</a></li>
      </ul>
    </div>
    <div class="space-y-2.5 text-sm">
      <div class="font-semibold">${esc(p.col3Title)}</div>
      <ul class="space-y-1.5 ${c.muted}">
        <li>Toshkent, O‘zbekiston</li>
        <li>Telegram: @ethith_support</li>
        <li>info@ethith.uz</li>
      </ul>
    </div>
  </div>
  <div class="max-w-7xl mx-auto mt-12 pt-6 border-t ${c.subtleBorder} flex flex-wrap justify-between gap-4 text-xs ${c.muted}">
    <span>${esc(p.copyright)}</span>
    <span class="font-mono">BUILT WITH ETHITH REALITY</span>
  </div>
</footer>`;
    },
  },
];

export function getBlockTemplate(id: string): BlockTemplate | undefined {
  return BLOCK_LIBRARY.find((b) => b.id === id);
}
