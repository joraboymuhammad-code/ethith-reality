import {
  BlockBlueprint,
  CanvasNode,
  ParametricConfig,
  ParametricStylePreset,
} from '../types/studio';
import { uid } from '../utils/nodeTree';

export const PARAMETRIC_COMBINATIONS_LABEL = '276,480+';

export const STYLE_PRESETS: { id: ParametricStylePreset; label: string }[] = [
  { id: 'cyber', label: 'Cyber Studio' },
  { id: 'minimal', label: 'Swiss Minimal' },
  { id: 'editorial', label: 'Editorial High' },
  { id: 'glass', label: 'Frosted Glass' },
  { id: 'brutal', label: 'Sharp Brutal' },
  { id: 'fintech', label: 'Deep FinTech' },
];

export const ACCENT_PALETTES = [
  { name: 'Signal Cyan', hex: '#00E5FF' },
  { name: 'Emerald Live', hex: '#22C55E' },
  { name: 'Electric Violet', hex: '#A78BFA' },
  { name: 'Solar Amber', hex: '#F59E0B' },
  { name: 'Crimson Pulse', hex: '#F43F5E' },
  { name: 'Cobalt Pro', hex: '#3B82F6' },
  { name: 'Acid Lime', hex: '#A3E635' },
  { name: 'Pure Platinum', hex: '#E2E8F0' },
];

export function resolvePalette(cfg: ParametricConfig) {
  const dark = cfg.mode === 'dark';
  const presetBg: Record<ParametricStylePreset, string> = {
    cyber: dark ? '#0A0D14' : '#F8FAFC',
    minimal: dark ? '#0D0E11' : '#FFFFFF',
    editorial: dark ? '#111113' : '#FAF9F6',
    glass: dark ? '#090D16' : '#F1F5F9',
    brutal: dark ? '#080808' : '#FFFDF5',
    fintech: dark ? '#070E17' : '#F4F7FB',
  };
  const presetCard: Record<ParametricStylePreset, string> = {
    cyber: dark ? '#111622' : '#FFFFFF',
    minimal: dark ? '#14161B' : '#F8FAFC',
    editorial: dark ? '#19191D' : '#FFFFFF',
    glass: dark ? 'rgba(20,27,42,0.72)' : 'rgba(255,255,255,0.78)',
    brutal: dark ? '#121212' : '#FFFFFF',
    fintech: dark ? '#0E1929' : '#FFFFFF',
  };

  const rCard = cfg.radius === 'sharp' ? '0px' : cfg.radius === 'pill' ? '22px' : '12px';
  const rBtn = cfg.radius === 'sharp' ? '0px' : cfg.radius === 'pill' ? '999px' : '8px';
  const py =
    cfg.density === 'compact'
      ? '44px'
      : cfg.density === 'spacious'
        ? '96px'
        : cfg.density === 'editorial'
          ? '84px'
          : '68px';
  const font =
    cfg.fontPair === 'serif'
      ? 'Georgia, serif'
      : cfg.fontPair === 'mono'
        ? '"JetBrains Mono", monospace'
        : cfg.fontPair === 'display'
          ? '"Geist", system-ui, sans-serif'
          : '"Geist", -apple-system, sans-serif';

  return {
    bg: presetBg[cfg.stylePreset],
    card: presetCard[cfg.stylePreset],
    ink: dark ? '#F1F5F9' : '#0F172A',
    muted: dark ? '#94A3B8' : '#475569',
    border: cfg.stylePreset === 'brutal' ? cfg.accent : dark ? '#1E293B' : '#E2E8F0',
    borderW: cfg.stylePreset === 'brutal' ? '2px' : '1px',
    shadow:
      cfg.stylePreset === 'brutal'
        ? `4px 4px 0px ${cfg.accent}`
        : dark
          ? '0 18px 40px rgba(0,0,0,0.35)'
          : '0 12px 30px rgba(15,23,42,0.08)',
    backdrop: cfg.stylePreset === 'glass' ? 'blur(14px)' : undefined,
    accent: cfg.accent,
    onAccent: '#07090D',
    rCard,
    rBtn,
    py,
    font,
  };
}

function el(
  tag: CanvasNode['tag'],
  name: string,
  partial: Partial<CanvasNode>
): CanvasNode {
  return {
    id: uid(tag),
    tag,
    name,
    style: {},
    ...partial,
  };
}

// =========================================================================
// PRIMITIVE ELEMENTS (WEBFLOW "ADD ELEMENTS" + FIGMA TOOLS)
// =========================================================================
export function createPrimitiveNode(
  kind: 'section' | 'container' | 'grid2' | 'grid3' | 'heading' | 'paragraph' | 'button' | 'image' | 'input' | 'badge' | 'audio'
): CanvasNode {
  switch (kind) {
    case 'section':
      return el('section', 'Section', {
        style: {
          paddingTop: '64px',
          paddingBottom: '64px',
          paddingLeft: '28px',
          paddingRight: '28px',
          backgroundColor: '#0E121B',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        },
        children: [
          el('div', 'Container', {
            style: {
              width: '100%',
              maxWidth: '1120px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            },
            children: [
              el('h2', 'Section Heading', {
                text: 'Yangi bo‘lim sarlavhasi',
                style: { fontSize: '36px', fontWeight: '700', color: '#F1F5F9', letterSpacing: '-0.02em' },
              }),
              el('p', 'Body Copy', {
                text: 'Istalgan elementni bosing va o‘ng paneldan Margin, Padding, Rang, Shrift va Animatsiyani tahrirlang.',
                style: { fontSize: '16px', lineHeight: '1.6', color: '#94A3B8', maxWidth: '640px' },
              }),
            ],
          }),
        ],
      });
    case 'container':
      return el('div', 'Flex Box', {
        style: {
          display: 'flex',
          flexDirection: 'row',
          gap: '16px',
          paddingTop: '24px',
          paddingBottom: '24px',
          paddingLeft: '24px',
          paddingRight: '24px',
          backgroundColor: '#121826',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: '#243045',
          borderRadius: '10px',
        },
        children: [
          el('p', 'Box Text', {
            text: 'Flex Container — ichiga istalgan element qo‘shing',
            style: { fontSize: '14px', color: '#CBD5E1' },
          }),
        ],
      });
    case 'grid2':
      return el('div', '2-Column Grid', {
        style: { display: 'grid', gridCols: '2', gap: '20px', width: '100%', paddingTop: '20px', paddingBottom: '20px' },
        children: [
          el('div', 'Col 1 Card', {
            style: { paddingTop: '24px', paddingBottom: '24px', paddingLeft: '24px', paddingRight: '24px', backgroundColor: '#121826', borderWidth: '1px', borderStyle: 'solid', borderColor: '#243045', borderRadius: '10px' },
            children: [el('h3', 'Col 1 Title', { text: '1-ustun', style: { fontSize: '18px', fontWeight: '600', color: '#F1F5F9' } })],
          }),
          el('div', 'Col 2 Card', {
            style: { paddingTop: '24px', paddingBottom: '24px', paddingLeft: '24px', paddingRight: '24px', backgroundColor: '#121826', borderWidth: '1px', borderStyle: 'solid', borderColor: '#243045', borderRadius: '10px' },
            children: [el('h3', 'Col 2 Title', { text: '2-ustun', style: { fontSize: '18px', fontWeight: '600', color: '#F1F5F9' } })],
          }),
        ],
      });
    case 'grid3':
      return el('div', '3-Column Grid', {
        style: { display: 'grid', gridCols: '3', gap: '18px', width: '100%', paddingTop: '20px', paddingBottom: '20px' },
        children: ['1-karta', '2-karta', '3-karta'].map((t) =>
          el('div', t, {
            style: { paddingTop: '22px', paddingBottom: '22px', paddingLeft: '22px', paddingRight: '22px', backgroundColor: '#121826', borderWidth: '1px', borderStyle: 'solid', borderColor: '#243045', borderRadius: '10px' },
            children: [el('h3', `${t} title`, { text: t, style: { fontSize: '17px', fontWeight: '600', color: '#F1F5F9' } })],
          })
        ),
      });
    case 'heading':
      return el('h2', 'Heading', {
        text: 'Ikki marta bosib matnni o‘zgartiring',
        style: { fontSize: '34px', fontWeight: '700', color: '#F1F5F9', letterSpacing: '-0.02em', lineHeight: '1.15' },
      });
    case 'paragraph':
      return el('p', 'Paragraph', {
        text: 'Bu erkin matn bloki. Ikki marta bosing va xohlagan matningizni yozing.',
        style: { fontSize: '15px', lineHeight: '1.65', color: '#94A3B8' },
      });
    case 'button':
      return el('button', 'Action Button', {
        text: 'Harakat tugmasi',
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '12px',
          paddingBottom: '12px',
          paddingLeft: '24px',
          paddingRight: '24px',
          backgroundColor: '#00E5FF',
          color: '#07090D',
          fontSize: '14px',
          fontWeight: '600',
          borderRadius: '8px',
        },
      });
    case 'image':
      return el('img', 'Image Frame', {
        src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        alt: 'Visual Showcase',
        style: { width: '100%', height: '320px', borderRadius: '12px', borderWidth: '1px', borderStyle: 'solid', borderColor: '#243045' },
      });
    case 'input':
      return el('input', 'Text Field', {
        placeholder: 'Ma’lumot kiriting...',
        style: {
          width: '100%',
          maxWidth: '380px',
          paddingTop: '11px',
          paddingBottom: '11px',
          paddingLeft: '14px',
          paddingRight: '14px',
          backgroundColor: '#0B0E14',
          color: '#F1F5F9',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: '#2E384B',
          borderRadius: '8px',
          fontSize: '14px',
        },
      });
    case 'badge':
      return el('span', 'Status Badge', {
        text: 'NEW RELEASE',
        style: {
          display: 'inline-flex',
          paddingTop: '4px',
          paddingBottom: '4px',
          paddingLeft: '10px',
          paddingRight: '10px',
          backgroundColor: 'rgba(0,229,255,0.14)',
          color: '#00E5FF',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: '#00E5FF',
          borderRadius: '999px',
          fontSize: '11px',
          fontWeight: '600',
          letterSpacing: '0.06em',
        },
      });
    case 'audio':
      return el('audio', 'Audio Lesson Player', {
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        style: { width: '100%' },
      });
  }
}

// =========================================================================
// 24+ RICH MULTI-ELEMENT OPEN-SOURCE UI BLUEPRINTS (ALL EDITABLE NODE TREES!)
// =========================================================================
export const OPEN_SOURCE_BLUEPRINTS: BlockBlueprint[] = [
  // 1. NAVIGATION — Shadcn UI
  {
    id: 'os-nav-shadcn',
    name: 'Precision Top Navbar',
    nameUz: 'Shadcn Studio Navigatsiya',
    category: 'navigation',
    source: 'Shadcn UI',
    tags: ['header', 'menu', 'sticky', 'saas'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('header', 'Top Navigation', {
        sourceLibrary: 'Shadcn UI',
        style: {
          backgroundColor: p.bg,
          borderWidth: '0px',
          borderStyle: 'solid',
          borderColor: p.border,
          paddingTop: '16px',
          paddingBottom: '16px',
          paddingLeft: '32px',
          paddingRight: '32px',
          fontFamily: p.font,
        },
        children: [
          el('div', 'Nav Container', {
            style: {
              maxWidth: '1160px',
              marginLeft: 'auto',
              marginRight: 'auto',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
            },
            children: [
              el('a', 'Brand Mark', {
                text: 'ETHITH Studio',
                href: '#',
                style: { fontSize: '17px', fontWeight: '700', color: p.ink, letterSpacing: '-0.02em' },
              }),
              el('nav', 'Nav Links', {
                style: { display: 'flex', flexDirection: 'row', gap: '28px', alignItems: 'center' },
                children: ['Platforma', 'Modullar', 'Narxlar', 'Aloqa'].map((lnk) =>
                  el('a', `Link: ${lnk}`, {
                    text: lnk,
                    href: `#${lnk.toLowerCase()}`,
                    style: { fontSize: '14px', fontWeight: '500', color: p.muted },
                  })
                ),
              }),
              el('a', 'Nav Primary CTA', {
                text: 'Boshlash',
                href: '#start',
                style: {
                  paddingTop: '9px',
                  paddingBottom: '9px',
                  paddingLeft: '18px',
                  paddingRight: '18px',
                  backgroundColor: p.accent,
                  color: p.onAccent,
                  fontSize: '13px',
                  fontWeight: '600',
                  borderRadius: p.rBtn,
                },
              }),
            ],
          }),
        ],
      });
    },
  },
  // 2. NAVIGATION — Flowbite Store Bar
  {
    id: 'os-nav-flowbite-store',
    name: 'E-Commerce Search Header',
    nameUz: 'Flowbite Do‘kon Menyusi',
    category: 'navigation',
    source: 'Flowbite',
    tags: ['store', 'ecommerce', 'search'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('header', 'Store Navigation', {
        sourceLibrary: 'Flowbite',
        style: {
          backgroundColor: p.bg,
          paddingTop: '14px',
          paddingBottom: '14px',
          paddingLeft: '32px',
          paddingRight: '32px',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: p.border,
          fontFamily: p.font,
        },
        children: [
          el('div', 'Store Bar', {
            style: {
              maxWidth: '1160px',
              marginLeft: 'auto',
              marginRight: 'auto',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
            },
            children: [
              el('a', 'Store Brand', { text: 'UZMART PRO', href: '#', style: { fontSize: '18px', fontWeight: '800', color: p.ink } }),
              el('input', 'Search Input', {
                placeholder: 'Mahsulot, brend yoki kategoriya qidirish...',
                style: {
                  width: '360px',
                  paddingTop: '9px',
                  paddingBottom: '9px',
                  paddingLeft: '14px',
                  paddingRight: '14px',
                  backgroundColor: p.card,
                  color: p.ink,
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  borderColor: p.border,
                  borderRadius: p.rBtn,
                  fontSize: '13px',
                },
              }),
              el('button', 'Cart Button', {
                text: 'Savatcha (3)',
                style: {
                  paddingTop: '9px',
                  paddingBottom: '9px',
                  paddingLeft: '18px',
                  paddingRight: '18px',
                  backgroundColor: p.accent,
                  color: p.onAccent,
                  fontSize: '13px',
                  fontWeight: '700',
                  borderRadius: p.rBtn,
                },
              }),
            ],
          }),
        ],
      });
    },
  },
  // 3. HERO — Split Precision Hero (Shadcn UI)
  {
    id: 'os-hero-split',
    name: 'Architectural Split Hero',
    nameUz: 'Ikki Ustunli Flagman Hero',
    category: 'hero',
    source: 'Shadcn UI',
    tags: ['hero', 'saas', 'edtech', 'split'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('section', 'Hero Split Section', {
        sourceLibrary: 'Shadcn UI',
        animation: 'fade-up',
        style: {
          backgroundColor: p.bg,
          paddingTop: p.py,
          paddingBottom: p.py,
          paddingLeft: '32px',
          paddingRight: '32px',
          fontFamily: p.font,
        },
        children: [
          el('div', 'Hero Grid', {
            style: {
              maxWidth: '1160px',
              marginLeft: 'auto',
              marginRight: 'auto',
              display: 'grid',
              gridCols: '2',
              gap: '48px',
              alignItems: 'center',
            },
            children: [
              el('div', 'Hero Copy Column', {
                style: { display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' },
                children: [
                  el('h1', 'Hero Headline', {
                    text: 'Har qanday g‘oyani mukammal veb-platformaga aylantiring',
                    style: {
                      fontSize: '48px',
                      fontWeight: '700',
                      lineHeight: '1.08',
                      letterSpacing: '-0.03em',
                      color: p.ink,
                    },
                  }),
                  el('p', 'Hero Subheadline', {
                    text: 'Webflow aniqligi, Figma erkinligi va toza Tailwind CSS kuchi — bitta tezkor brauzer studiyasida.',
                    style: { fontSize: '17px', lineHeight: '1.6', color: p.muted, maxWidth: '520px' },
                  }),
                  el('div', 'CTA Action Row', {
                    style: { display: 'flex', flexDirection: 'row', gap: '12px', paddingTop: '6px' },
                    children: [
                      el('a', 'Primary CTA', {
                        text: 'Hoziroq boshlash',
                        href: '#start',
                        style: {
                          paddingTop: '13px',
                          paddingBottom: '13px',
                          paddingLeft: '24px',
                          paddingRight: '24px',
                          backgroundColor: p.accent,
                          color: p.onAccent,
                          fontSize: '14px',
                          fontWeight: '700',
                          borderRadius: p.rBtn,
                        },
                      }),
                      el('a', 'Secondary CTA', {
                        text: 'Jonli namuna',
                        href: '#demo',
                        style: {
                          paddingTop: '13px',
                          paddingBottom: '13px',
                          paddingLeft: '24px',
                          paddingRight: '24px',
                          backgroundColor: 'transparent',
                          color: p.ink,
                          borderWidth: '1px',
                          borderStyle: 'solid',
                          borderColor: p.border,
                          fontSize: '14px',
                          fontWeight: '600',
                          borderRadius: p.rBtn,
                        },
                      }),
                    ],
                  }),
                ],
              }),
              el('div', 'Hero Telemetry Visual', {
                style: {
                  backgroundColor: p.card,
                  borderWidth: p.borderW,
                  borderStyle: 'solid',
                  borderColor: p.border,
                  borderRadius: p.rCard,
                  paddingTop: '28px',
                  paddingBottom: '28px',
                  paddingLeft: '28px',
                  paddingRight: '28px',
                  boxShadow: p.shadow,
                  backdropFilter: p.backdrop,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                },
                children: [
                  el('img', 'Hero Visual Preview', {
                    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
                    alt: 'Platform Preview',
                    style: { width: '100%', height: '240px', borderRadius: p.rBtn },
                  }),
                  el('div', 'Hero Metrics Row', {
                    style: { display: 'grid', gridCols: '3', gap: '16px' },
                    children: [
                      ['0.3s', 'CDN Tezlik'],
                      ['99.99%', 'Barqarorlik'],
                      ['24/7', 'Telegram & SMS'],
                    ].map(([val, lbl]) =>
                      el('div', `Metric ${lbl}`, {
                        style: { display: 'flex', flexDirection: 'column', gap: '4px' },
                        children: [
                          el('span', 'Metric Value', { text: val, style: { fontSize: '20px', fontWeight: '700', color: p.accent, fontFamily: '"JetBrains Mono", monospace' } }),
                          el('span', 'Metric Label', { text: lbl, style: { fontSize: '12px', color: p.muted } }),
                        ],
                      })
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    },
  },
  // 4. HERO — Meraki Centered Editorial
  {
    id: 'os-hero-meraki-center',
    name: 'Centered Showcase Hero',
    nameUz: 'Meraki Markaziy Katta Hero',
    category: 'hero',
    source: 'Meraki UI',
    tags: ['hero', 'centered', 'landing', 'portfolio'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('section', 'Centered Hero Section', {
        sourceLibrary: 'Meraki UI',
        style: {
          backgroundColor: p.bg,
          paddingTop: p.py,
          paddingBottom: p.py,
          paddingLeft: '32px',
          paddingRight: '32px',
          fontFamily: p.font,
        },
        children: [
          el('div', 'Center Stack', {
            style: {
              maxWidth: '920px',
              marginLeft: 'auto',
              marginRight: 'auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '22px',
            },
            children: [
              el('h1', 'Statement Title', {
                text: 'Keyingi avlod raqamli mahsulotlar studiyasi',
                style: { fontSize: '54px', fontWeight: '700', textAlign: 'center', lineHeight: '1.06', letterSpacing: '-0.03em', color: p.ink },
              }),
              el('p', 'Statement Subtitle', {
                text: 'Dizayn tizimi, SQL baza, to‘lov shlyuzlari va global CDN bir soniyada ishga tushadi.',
                style: { fontSize: '18px', textAlign: 'center', color: p.muted, maxWidth: '640px', lineHeight: '1.6' },
              }),
              el('div', 'Center Actions', {
                style: { display: 'flex', flexDirection: 'row', gap: '12px' },
                children: [
                  el('a', 'Main Button', {
                    text: 'Bepul sinab ko‘rish',
                    href: '#try',
                    style: { paddingTop: '13px', paddingBottom: '13px', paddingLeft: '26px', paddingRight: '26px', backgroundColor: p.accent, color: p.onAccent, fontWeight: '700', fontSize: '14px', borderRadius: p.rBtn },
                  }),
                  el('a', 'Docs Button', {
                    text: 'Hujjatlarni o‘qish',
                    href: '#docs',
                    style: { paddingTop: '13px', paddingBottom: '13px', paddingLeft: '26px', paddingRight: '26px', color: p.ink, borderWidth: '1px', borderStyle: 'solid', borderColor: p.border, fontWeight: '600', fontSize: '14px', borderRadius: p.rBtn },
                  }),
                ],
              }),
              el('img', 'Wide Product Banner', {
                src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80',
                alt: 'Studio Canvas',
                style: { width: '100%', height: '380px', borderRadius: p.rCard, borderWidth: '1px', borderStyle: 'solid', borderColor: p.border, marginTop: '12px' },
              }),
            ],
          }),
        ],
      });
    },
  },
  // 5. HERO — HTMLRev Gaming Arena
  {
    id: 'os-hero-gaming',
    name: 'Esports & Gaming Hero',
    nameUz: 'HTMLRev Kibersport Arena Hero',
    category: 'hero',
    source: 'HTMLRev',
    tags: ['gaming', 'esports', 'dark', 'bold'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('section', 'Gaming Arena Hero', {
        sourceLibrary: 'HTMLRev',
        style: {
          backgroundColor: '#06080D',
          backgroundImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80',
          paddingTop: '96px',
          paddingBottom: '96px',
          paddingLeft: '32px',
          paddingRight: '32px',
          fontFamily: p.font,
        },
        children: [
          el('div', 'Arena Overlay Card', {
            style: {
              maxWidth: '1120px',
              marginLeft: 'auto',
              marginRight: 'auto',
              backgroundColor: 'rgba(7,9,14,0.84)',
              backdropFilter: 'blur(10px)',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: p.accent,
              borderRadius: p.rCard,
              paddingTop: '48px',
              paddingBottom: '48px',
              paddingLeft: '44px',
              paddingRight: '44px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              alignItems: 'flex-start',
            },
            children: [
              el('h1', 'Arena Headline', {
                text: 'CYBER ARENA CHAMPIONSHIP 2026',
                style: { fontSize: '50px', fontWeight: '800', color: '#FFFFFF', letterSpacing: '-0.02em', lineHeight: '1.05' },
              }),
              el('p', 'Arena Description', {
                text: '50 000 000 so‘m mukofot jamg‘armasi, 128 ta jamoa va Toshkent past-ping serverlari.',
                style: { fontSize: '17px', color: '#CBD5E1', maxWidth: '600px' },
              }),
              el('button', 'Register Team CTA', {
                text: 'Jamoani ro‘yxatdan o‘tkazish',
                style: { paddingTop: '14px', paddingBottom: '14px', paddingLeft: '28px', paddingRight: '28px', backgroundColor: p.accent, color: '#07090D', fontSize: '14px', fontWeight: '800', borderRadius: p.rBtn },
              }),
            ],
          }),
        ],
      });
    },
  },
  // 6. FEATURES — HyperUI Bento Grid
  {
    id: 'os-features-bento',
    name: 'Modular Bento Features',
    nameUz: 'HyperUI Bento Afzalliklar',
    category: 'features',
    source: 'HyperUI',
    tags: ['bento', 'grid', 'features', 'saas'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      const cards = [
        ['Toza Tailwind Chiqish', 'Og‘ir skriptlarsiz, soniyaning o‘ndan bir qismida ochiladigan statik HTML5.'],
        ['Directus SQL Yadro', 'PostgreSQL va SQLite bilan shaffof ulanish va Multi-Tenant xavfsizlik.'],
        ['Click · Payme · Eskiz', 'O‘zbekiston to‘lov tizimlari, SMS shlyuzi va 24/7 Telegram bot tayyor.'],
        ['Interaktiv PDF Darslik', 'PDF kitoblar ustiga input, aylana, chizish va audio qatlamlar qo‘yish.'],
      ];
      return el('section', 'Bento Features Section', {
        sourceLibrary: 'HyperUI',
        style: { backgroundColor: p.bg, paddingTop: p.py, paddingBottom: p.py, paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'Bento Container', {
            style: { maxWidth: '1160px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', gap: '32px' },
            children: [
              el('h2', 'Bento Heading', { text: 'Bitta yadro — cheksiz imkoniyatlar', style: { fontSize: '36px', fontWeight: '700', color: p.ink, letterSpacing: '-0.02em' } }),
              el('div', 'Bento 2x2 Grid', {
                style: { display: 'grid', gridCols: '2', gap: '20px' },
                children: cards.map(([title, desc]) =>
                  el('div', `Card: ${title}`, {
                    style: {
                      backgroundColor: p.card,
                      borderWidth: p.borderW,
                      borderStyle: 'solid',
                      borderColor: p.border,
                      borderRadius: p.rCard,
                      paddingTop: '28px',
                      paddingBottom: '28px',
                      paddingLeft: '28px',
                      paddingRight: '28px',
                      boxShadow: p.shadow,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    },
                    children: [
                      el('h3', 'Card Title', { text: title, style: { fontSize: '20px', fontWeight: '600', color: p.ink } }),
                      el('p', 'Card Description', { text: desc, style: { fontSize: '14px', lineHeight: '1.6', color: p.muted } }),
                    ],
                  })
                ),
              }),
            ],
          }),
        ],
      });
    },
  },
  // 7. FEATURES — Preline 3-Column Feature Strip
  {
    id: 'os-features-preline-3col',
    name: '3-Column Capability Grid',
    nameUz: 'Preline 3 Ustunli Imkoniyatlar',
    category: 'features',
    source: 'Preline UI',
    tags: ['features', '3-col', 'corporate'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      const items = [
        ['01', 'Vizual & Pro-Code', 'Har bir elementni Figma kabi bosing, matnini yozing yoki to‘g‘ridan-to‘g‘ri kodini o‘zgartiring.'],
        ['02', 'Avtomatik Deploy', 'Bitta Publish tugmasi orqali loyihangiz global GitHub Pages CDN tarmog‘iga chiqadi.'],
        ['03', 'Multi-Tenant RBAC', 'Admin, O‘qituvchi, O‘quvchi va Mijoz huquqlari aniq ajratilgan korporativ xavfsizlik.'],
      ];
      return el('section', '3-Column Features', {
        sourceLibrary: 'Preline UI',
        style: { backgroundColor: p.bg, paddingTop: p.py, paddingBottom: p.py, paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', '3-Col Grid', {
            style: { maxWidth: '1160px', marginLeft: 'auto', marginRight: 'auto', display: 'grid', gridCols: '3', gap: '24px' },
            children: items.map(([num, title, desc]) =>
              el('div', `Feature ${num}`, {
                style: {
                  backgroundColor: p.card,
                  borderWidth: p.borderW,
                  borderStyle: 'solid',
                  borderColor: p.border,
                  borderRadius: p.rCard,
                  paddingTop: '26px',
                  paddingBottom: '26px',
                  paddingLeft: '24px',
                  paddingRight: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                },
                children: [
                  el('span', 'Step Code', { text: num, style: { fontSize: '13px', fontWeight: '700', color: p.accent, fontFamily: '"JetBrains Mono", monospace' } }),
                  el('h3', 'Feature Title', { text: title, style: { fontSize: '19px', fontWeight: '600', color: p.ink } }),
                  el('p', 'Feature Body', { text: desc, style: { fontSize: '14px', lineHeight: '1.6', color: p.muted } }),
                ],
              })
            ),
          }),
        ],
      });
    },
  },
  // 8. E-COMMERCE — Tailblocks Product Catalog
  {
    id: 'os-commerce-catalog',
    name: '3-Card Product Storefront',
    nameUz: 'Tailblocks Mahsulotlar Vitrina',
    category: 'commerce',
    source: 'Tailblocks',
    tags: ['shop', 'ecommerce', 'products', 'cards'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      const products = [
        ['Studio Display 4K', '4 890 000 so‘m', 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'],
        ['Mechanical Pro 75%', '1 290 000 so‘m', 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80'],
        ['USB-C Audio Interface', '2 450 000 so‘m', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80'],
      ];
      return el('section', 'Product Catalog Section', {
        sourceLibrary: 'Tailblocks',
        style: { backgroundColor: p.bg, paddingTop: p.py, paddingBottom: p.py, paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'Catalog Container', {
            style: { maxWidth: '1160px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', gap: '28px' },
            children: [
              el('h2', 'Catalog Title', { text: 'Ommabop mahsulotlar', style: { fontSize: '34px', fontWeight: '700', color: p.ink } }),
              el('div', 'Products Grid', {
                style: { display: 'grid', gridCols: '3', gap: '22px' },
                children: products.map(([name, price, img]) =>
                  el('div', `Product: ${name}`, {
                    style: {
                      backgroundColor: p.card,
                      borderWidth: p.borderW,
                      borderStyle: 'solid',
                      borderColor: p.border,
                      borderRadius: p.rCard,
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                    },
                    children: [
                      el('img', 'Product Image', { src: img, alt: name, style: { width: '100%', height: '210px' } }),
                      el('div', 'Product Meta', {
                        style: { paddingTop: '18px', paddingBottom: '20px', paddingLeft: '20px', paddingRight: '20px', display: 'flex', flexDirection: 'column', gap: '10px' },
                        children: [
                          el('h3', 'Product Name', { text: name, style: { fontSize: '17px', fontWeight: '600', color: p.ink } }),
                          el('span', 'Product Price', { text: price, style: { fontSize: '15px', fontWeight: '700', color: p.accent, fontFamily: '"JetBrains Mono", monospace' } }),
                          el('button', 'Add to Cart', {
                            text: 'Sotib olish',
                            style: { marginTop: '6px', paddingTop: '10px', paddingBottom: '10px', backgroundColor: p.accent, color: p.onAccent, fontSize: '13px', fontWeight: '700', borderRadius: p.rBtn },
                          }),
                        ],
                      }),
                    ],
                  })
                ),
              }),
            ],
          }),
        ],
      });
    },
  },
  // 9. PRICING — DaisyUI 3-Tier Pricing + Click/Payme
  {
    id: 'os-pricing-tiers',
    name: '3-Tier SaaS Pricing (Click/Payme)',
    nameUz: 'DaisyUI Tariflar (Click/Payme)',
    category: 'pricing',
    source: 'DaisyUI',
    tags: ['pricing', 'billing', 'click', 'payme', 'stripe'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      const plans = [
        ['Start', 'Bepul', 'GitHub Pages orqali statik saytlar va cheksiz dizayn bloklari.', false],
        ['Pro Studio', '$15 / oy', 'PostgreSQL Multi-Tenant baza, RBAC rollar, Eskiz SMS va Telegram bot.', true],
        ['Enterprise', '$49 / oy', 'Maxsus bulut server, cheksiz PDF EdTech darsliklar va VIP yordam.', false],
      ] as const;
      return el('section', 'Pricing Section', {
        sourceLibrary: 'DaisyUI',
        style: { backgroundColor: p.bg, paddingTop: p.py, paddingBottom: p.py, paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'Pricing Wrapper', {
            style: { maxWidth: '1160px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', gap: '32px' },
            children: [
              el('div', 'Pricing Header', {
                style: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px' },
                children: [
                  el('h2', 'Pricing Title', { text: 'Shaffof va qulay tariflar', style: { fontSize: '36px', fontWeight: '700', color: p.ink } }),
                  el('span', 'Payment Methods', { text: 'CLICK · PAYME · STRIPE', style: { fontSize: '12px', fontFamily: '"JetBrains Mono", monospace', color: p.accent } }),
                ],
              }),
              el('div', 'Pricing Grid', {
                style: { display: 'grid', gridCols: '3', gap: '22px' },
                children: plans.map(([name, price, desc, featured]) =>
                  el('div', `Plan: ${name}`, {
                    style: {
                      backgroundColor: p.card,
                      borderWidth: featured ? '2px' : p.borderW,
                      borderStyle: 'solid',
                      borderColor: featured ? p.accent : p.border,
                      borderRadius: p.rCard,
                      paddingTop: '28px',
                      paddingBottom: '28px',
                      paddingLeft: '26px',
                      paddingRight: '26px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '20px',
                    },
                    children: [
                      el('div', 'Plan Info', {
                        style: { display: 'flex', flexDirection: 'column', gap: '10px' },
                        children: [
                          el('h3', 'Plan Name', { text: name, style: { fontSize: '19px', fontWeight: '600', color: p.ink } }),
                          el('span', 'Plan Price', { text: price, style: { fontSize: '32px', fontWeight: '700', color: featured ? p.accent : p.ink, fontFamily: '"JetBrains Mono", monospace' } }),
                          el('p', 'Plan Desc', { text: desc, style: { fontSize: '14px', lineHeight: '1.55', color: p.muted } }),
                        ],
                      }),
                      el('button', 'Plan CTA', {
                        text: 'Tarifni tanlash',
                        style: {
                          paddingTop: '11px',
                          paddingBottom: '11px',
                          backgroundColor: featured ? p.accent : 'transparent',
                          color: featured ? p.onAccent : p.ink,
                          borderWidth: '1px',
                          borderStyle: 'solid',
                          borderColor: featured ? p.accent : p.border,
                          fontSize: '13px',
                          fontWeight: '700',
                          borderRadius: p.rBtn,
                        },
                      }),
                    ],
                  })
                ),
              }),
            ],
          }),
        ],
      });
    },
  },
  // 10. EDTECH — Interactive PDF Overlay Embed
  {
    id: 'os-edtech-pdf',
    name: 'Interactive PDF Textbook Sheet',
    nameUz: 'ETHITH Interaktiv PDF Darslik',
    category: 'edtech',
    source: 'ETHITH EdTech',
    tags: ['pdf', 'edtech', 'workbook', 'interactive'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('section', 'Interactive PDF Section', {
        sourceLibrary: 'ETHITH EdTech',
        interactiveWidget: 'pdf-embed',
        style: { backgroundColor: p.bg, paddingTop: p.py, paddingBottom: p.py, paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'PDF Card Shell', {
            style: {
              maxWidth: '1000px',
              marginLeft: 'auto',
              marginRight: 'auto',
              backgroundColor: p.card,
              borderWidth: p.borderW,
              borderStyle: 'solid',
              borderColor: p.border,
              borderRadius: p.rCard,
              paddingTop: '32px',
              paddingBottom: '32px',
              paddingLeft: '32px',
              paddingRight: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            },
            children: [
              el('h2', 'PDF Title', { text: 'Interaktiv PDF Darslik — Unit 04', style: { fontSize: '26px', fontWeight: '700', color: p.ink } }),
              el('p', 'PDF Subtitle', { text: 'PDF Overlay studiyasida yaratilgan Input, Circle, Cross va Audio qatlamlar shu bo‘limda jonli ishlaydi.', style: { fontSize: '14px', color: p.muted } }),
              el('div', 'PDF Preview Box', {
                style: { display: 'grid', gridCols: '2', gap: '16px', paddingTop: '12px' },
                children: [
                  el('input', 'Sample Blank 1', {
                    placeholder: '1-savol javobini yozing...',
                    style: { paddingTop: '11px', paddingBottom: '11px', paddingLeft: '14px', paddingRight: '14px', backgroundColor: p.bg, color: p.ink, borderWidth: '1px', borderStyle: 'solid', borderColor: p.accent, borderRadius: p.rBtn, fontSize: '13px' },
                  }),
                  el('input', 'Sample Blank 2', {
                    placeholder: '2-savol javobini yozing...',
                    style: { paddingTop: '11px', paddingBottom: '11px', paddingLeft: '14px', paddingRight: '14px', backgroundColor: p.bg, color: p.ink, borderWidth: '1px', borderStyle: 'solid', borderColor: p.accent, borderRadius: p.rBtn, fontSize: '13px' },
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    },
  },
  // 11. EDTECH — Audio Lesson Player
  {
    id: 'os-edtech-audio',
    name: 'Listening Audio Player Card',
    nameUz: 'ETHITH Audio Dars Pleeri',
    category: 'edtech',
    source: 'ETHITH EdTech',
    tags: ['audio', 'listening', 'ielts', 'edtech'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('section', 'Audio Lesson Section', {
        sourceLibrary: 'ETHITH EdTech',
        style: { backgroundColor: p.bg, paddingTop: '44px', paddingBottom: '44px', paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'Audio Container', {
            style: {
              maxWidth: '920px',
              marginLeft: 'auto',
              marginRight: 'auto',
              backgroundColor: p.card,
              borderWidth: p.borderW,
              borderStyle: 'solid',
              borderColor: p.border,
              borderRadius: p.rCard,
              paddingTop: '24px',
              paddingBottom: '24px',
              paddingLeft: '28px',
              paddingRight: '28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            },
            children: [
              el('h3', 'Track Title', { text: 'Listening Track 07 — Academic Dialogue', style: { fontSize: '20px', fontWeight: '600', color: p.ink } }),
              el('p', 'Track Meta', { text: 'Dr. Kamola Karimova · IELTS Band 8.5 Module · 04:18', style: { fontSize: '13px', color: p.muted } }),
              el('audio', 'HTML5 Audio Element', { src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', style: { width: '100%' } }),
            ],
          }),
        ],
      });
    },
  },
  // 12. SAAS — Stats Telemetry Strip (FreeFrontend)
  {
    id: 'os-saas-stats',
    name: '4-Column KPI Telemetry Strip',
    nameUz: 'FreeFrontend Statistika Paneli',
    category: 'saas',
    source: 'FreeFrontend',
    tags: ['stats', 'kpi', 'metrics', 'saas'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      const stats = [
        ['276K+', 'Tayyor kombinatsiya'],
        ['38 ms', 'API javob vaqti'],
        ['14,800', 'Faol loyihalar'],
        ['99.99%', 'Global Uptime'],
      ];
      return el('section', 'KPI Strip Section', {
        sourceLibrary: 'FreeFrontend',
        style: {
          backgroundColor: p.card,
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: p.border,
          paddingTop: '44px',
          paddingBottom: '44px',
          paddingLeft: '32px',
          paddingRight: '32px',
          fontFamily: p.font,
        },
        children: [
          el('div', 'Stats 4-Col Grid', {
            style: { maxWidth: '1160px', marginLeft: 'auto', marginRight: 'auto', display: 'grid', gridCols: '4', gap: '24px' },
            children: stats.map(([val, lbl]) =>
              el('div', `Stat ${lbl}`, {
                style: { display: 'flex', flexDirection: 'column', gap: '6px' },
                children: [
                  el('span', 'Stat Number', { text: val, style: { fontSize: '32px', fontWeight: '700', color: p.accent, fontFamily: '"JetBrains Mono", monospace' } }),
                  el('span', 'Stat Label', { text: lbl, style: { fontSize: '13px', color: p.muted } }),
                ],
              })
            ),
          }),
        ],
      });
    },
  },
  // 13. TESTIMONIALS — Meraki Client Wall
  {
    id: 'os-testimonials-meraki',
    name: 'Client Proof Wall',
    nameUz: 'Meraki Mijozlar Fikrlari',
    category: 'testimonials',
    source: 'Meraki UI',
    tags: ['reviews', 'social-proof', 'testimonials'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      const quotes = [
        ['“Webflow va Figma qulayligini bitta joyda topdik. Saytimizni 15 daqiqada GitHub Pages’ga chiqardik.”', 'Sardorbek Alimov — CTO, Zukko Ta’lim'],
        ['“Interaktiv PDF darsliklar tufayli o‘quvchilarimiz uy vazifasini telefon orqali ham bemalol bajaryapti.”', 'Dilnoza Rustamova — English Hub'],
        ['“Click, Payme va Eskiz SMS tayyor webhooklari biznesimizni to‘liq avtomatlashtirdi.”', 'Jasur Toshmatov — UzMart Digital'],
      ];
      return el('section', 'Testimonials Section', {
        sourceLibrary: 'Meraki UI',
        style: { backgroundColor: p.bg, paddingTop: p.py, paddingBottom: p.py, paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'Testimonials Container', {
            style: { maxWidth: '1160px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', gap: '28px' },
            children: [
              el('h2', 'Testimonials Title', { text: 'Jamoalar va muassislar fikri', style: { fontSize: '34px', fontWeight: '700', color: p.ink } }),
              el('div', 'Quotes Grid', {
                style: { display: 'grid', gridCols: '3', gap: '20px' },
                children: quotes.map(([q, author]) =>
                  el('div', `Review: ${author.split(' ')[0]}`, {
                    style: {
                      backgroundColor: p.card,
                      borderWidth: p.borderW,
                      borderStyle: 'solid',
                      borderColor: p.border,
                      borderRadius: p.rCard,
                      paddingTop: '24px',
                      paddingBottom: '24px',
                      paddingLeft: '24px',
                      paddingRight: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '18px',
                    },
                    children: [
                      el('p', 'Quote Text', { text: q, style: { fontSize: '14px', lineHeight: '1.65', color: p.ink } }),
                      el('span', 'Quote Author', { text: author, style: { fontSize: '12px', fontWeight: '600', color: p.muted } }),
                    ],
                  })
                ),
              }),
            ],
          }),
        ],
      });
    },
  },
  // 14. FORMS — Flowbite Lead Contact + Telegram/SMS
  {
    id: 'os-form-contact',
    name: 'Lead Capture Form (Telegram + SMS)',
    nameUz: 'Flowbite Ariza va Aloqa Formasi',
    category: 'forms',
    source: 'Flowbite',
    tags: ['form', 'contact', 'telegram', 'sms'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('section', 'Contact Form Section', {
        sourceLibrary: 'Flowbite',
        interactiveWidget: 'contact-form',
        style: { backgroundColor: p.bg, paddingTop: p.py, paddingBottom: p.py, paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'Form Card', {
            style: {
              maxWidth: '720px',
              marginLeft: 'auto',
              marginRight: 'auto',
              backgroundColor: p.card,
              borderWidth: p.borderW,
              borderStyle: 'solid',
              borderColor: p.border,
              borderRadius: p.rCard,
              paddingTop: '36px',
              paddingBottom: '36px',
              paddingLeft: '36px',
              paddingRight: '36px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            },
            children: [
              el('h2', 'Form Heading', { text: 'Loyihangizni birga boshlaymiz', style: { fontSize: '28px', fontWeight: '700', color: p.ink } }),
              el('p', 'Form Subtitle', { text: 'Ariza to‘g‘ridan-to‘g‘ri 24/7 Telegram botingiz va Eskiz.uz SMS tizimingizga boradi.', style: { fontSize: '14px', color: p.muted } }),
              el('div', 'Inputs Row', {
                style: { display: 'grid', gridCols: '2', gap: '14px' },
                children: [
                  el('input', 'Name Field', { placeholder: 'Ismingiz', style: { paddingTop: '11px', paddingBottom: '11px', paddingLeft: '14px', paddingRight: '14px', backgroundColor: p.bg, color: p.ink, borderWidth: '1px', borderStyle: 'solid', borderColor: p.border, borderRadius: p.rBtn, fontSize: '14px' } }),
                  el('input', 'Phone Field', { placeholder: '+998 90 123 45 67', style: { paddingTop: '11px', paddingBottom: '11px', paddingLeft: '14px', paddingRight: '14px', backgroundColor: p.bg, color: p.ink, borderWidth: '1px', borderStyle: 'solid', borderColor: p.border, borderRadius: p.rBtn, fontSize: '14px' } }),
                ],
              }),
              el('textarea', 'Message Field', { placeholder: 'Loyiha haqida qisqacha yozing...', style: { minHeight: '96px', paddingTop: '11px', paddingBottom: '11px', paddingLeft: '14px', paddingRight: '14px', backgroundColor: p.bg, color: p.ink, borderWidth: '1px', borderStyle: 'solid', borderColor: p.border, borderRadius: p.rBtn, fontSize: '14px' } }),
              el('button', 'Submit Lead Button', { text: 'Ariza yuborish', style: { paddingTop: '13px', paddingBottom: '13px', paddingLeft: '24px', paddingRight: '24px', backgroundColor: p.accent, color: p.onAccent, fontSize: '14px', fontWeight: '700', borderRadius: p.rBtn, alignItems: 'center' } }),
            ],
          }),
        ],
      });
    },
  },
  // 15. FORMS — Shadcn Auth Card
  {
    id: 'os-form-auth',
    name: 'RBAC Sign-In Card',
    nameUz: 'Shadcn Kabinetga Kirish',
    category: 'forms',
    source: 'Shadcn UI',
    tags: ['auth', 'login', 'portal', 'rbac'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('section', 'Auth Section', {
        sourceLibrary: 'Shadcn UI',
        style: { backgroundColor: p.bg, paddingTop: p.py, paddingBottom: p.py, paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'Login Card', {
            style: {
              maxWidth: '420px',
              marginLeft: 'auto',
              marginRight: 'auto',
              backgroundColor: p.card,
              borderWidth: p.borderW,
              borderStyle: 'solid',
              borderColor: p.border,
              borderRadius: p.rCard,
              paddingTop: '32px',
              paddingBottom: '32px',
              paddingLeft: '32px',
              paddingRight: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            },
            children: [
              el('h2', 'Login Title', { text: 'Shaxsiy kabinetga kirish', style: { fontSize: '24px', fontWeight: '700', color: p.ink } }),
              el('p', 'Login Subtitle', { text: 'O‘quvchi, o‘qituvchi yoki administrator hisobingizga kiring.', style: { fontSize: '13px', color: p.muted } }),
              el('input', 'Email Input', { placeholder: 'email@ethith.uz', style: { paddingTop: '11px', paddingBottom: '11px', paddingLeft: '14px', paddingRight: '14px', backgroundColor: p.bg, color: p.ink, borderWidth: '1px', borderStyle: 'solid', borderColor: p.border, borderRadius: p.rBtn, fontSize: '14px' } }),
              el('input', 'Password Input', { placeholder: '••••••••', style: { paddingTop: '11px', paddingBottom: '11px', paddingLeft: '14px', paddingRight: '14px', backgroundColor: p.bg, color: p.ink, borderWidth: '1px', borderStyle: 'solid', borderColor: p.border, borderRadius: p.rBtn, fontSize: '14px' } }),
              el('button', 'Sign In CTA', { text: 'Kirish', style: { paddingTop: '12px', paddingBottom: '12px', backgroundColor: p.accent, color: p.onAccent, fontSize: '14px', fontWeight: '700', borderRadius: p.rBtn } }),
            ],
          }),
        ],
      });
    },
  },
  // 16. FOOTER — CTA Banner (HTMLRev)
  {
    id: 'os-cta-banner',
    name: 'High-Impact CTA Strip',
    nameUz: 'HTMLRev Yakuniy CTA Qismi',
    category: 'footer',
    source: 'HTMLRev',
    tags: ['cta', 'banner', 'conversion'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('section', 'CTA Banner Section', {
        sourceLibrary: 'HTMLRev',
        style: { backgroundColor: p.bg, paddingTop: '48px', paddingBottom: '48px', paddingLeft: '32px', paddingRight: '32px', fontFamily: p.font },
        children: [
          el('div', 'CTA Box', {
            style: {
              maxWidth: '1160px',
              marginLeft: 'auto',
              marginRight: 'auto',
              backgroundColor: p.card,
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: p.accent,
              borderRadius: p.rCard,
              paddingTop: '44px',
              paddingBottom: '44px',
              paddingLeft: '44px',
              paddingRight: '44px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '28px',
            },
            children: [
              el('div', 'CTA Text Group', {
                style: { display: 'flex', flexDirection: 'column', gap: '8px' },
                children: [
                  el('h2', 'CTA Title', { text: 'Saytingizni bugun jonli efirga chiqaring', style: { fontSize: '30px', fontWeight: '700', color: p.ink } }),
                  el('p', 'CTA Copy', { text: 'Toza kod, nol plagin va 1-tugma GitHub Pages CDN joylashtirish.', style: { fontSize: '15px', color: p.muted } }),
                ],
              }),
              el('a', 'CTA Action', {
                text: 'Bepul boshlash',
                href: '#start',
                style: { paddingTop: '14px', paddingBottom: '14px', paddingLeft: '28px', paddingRight: '28px', backgroundColor: p.accent, color: p.onAccent, fontSize: '14px', fontWeight: '700', borderRadius: p.rBtn },
              }),
            ],
          }),
        ],
      });
    },
  },
  // 17. FOOTER — Tailblocks Enterprise Fat Footer
  {
    id: 'os-footer-enterprise',
    name: '4-Column Enterprise Footer',
    nameUz: 'Tailblocks Korporativ Footer',
    category: 'footer',
    source: 'Tailblocks',
    tags: ['footer', 'links', 'enterprise'],
    build: (cfg) => {
      const p = resolvePalette(cfg);
      return el('footer', 'Enterprise Footer', {
        sourceLibrary: 'Tailblocks',
        style: {
          backgroundColor: p.bg,
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: p.border,
          paddingTop: '56px',
          paddingBottom: '44px',
          paddingLeft: '32px',
          paddingRight: '32px',
          fontFamily: p.font,
        },
        children: [
          el('div', 'Footer Grid', {
            style: { maxWidth: '1160px', marginLeft: 'auto', marginRight: 'auto', display: 'grid', gridCols: '4', gap: '32px' },
            children: [
              el('div', 'Footer Brand Col', {
                style: { display: 'flex', flexDirection: 'column', gap: '10px' },
                children: [
                  el('span', 'Footer Logo', { text: 'ETHITH Reality', style: { fontSize: '17px', fontWeight: '700', color: p.ink } }),
                  el('p', 'Footer Bio', { text: 'Universal No-Code + Pro-Code veb-konstruktor va Next-Gen CMS studiyasi.', style: { fontSize: '13px', lineHeight: '1.6', color: p.muted } }),
                ],
              }),
              ...([
                ['Platforma', ['Canvas Studio', 'PDF Overlay', 'SQL Data Engine']],
                ['Integratsiyalar', ['Eskiz.uz SMS', '24/7 Telegram Bot', 'Click / Payme / Stripe']],
                ['Aloqa', ['Toshkent, O‘zbekiston', '@ethith_support', 'info@ethith.uz']],
              ] as const).map(([colTitle, links]) =>
                el('div', `Col: ${colTitle}`, {
                  style: { display: 'flex', flexDirection: 'column', gap: '8px' },
                  children: [
                    el('span', 'Col Heading', { text: colTitle, style: { fontSize: '13px', fontWeight: '700', color: p.ink } }),
                    ...links.map((item) =>
                      el('a', item, { text: item, href: '#', style: { fontSize: '13px', color: p.muted } })
                    ),
                  ],
                })
              ),
            ],
          }),
        ],
      });
    },
  },
];

export function buildBlueprintNode(blueprintId: string, cfg: ParametricConfig): CanvasNode | null {
  const bp = OPEN_SOURCE_BLUEPRINTS.find((b) => b.id === blueprintId);
  return bp ? bp.build(cfg) : null;
}
