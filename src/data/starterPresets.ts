import { BlockInstance, SiteProject, StarterSitePreset } from '../types/studio';
import { getBlockTemplate } from './blockLibrary';

export function createBlockInstance(
  templateId: string,
  propOverrides?: Record<string, string | number | boolean>
): BlockInstance {
  const tpl = getBlockTemplate(templateId);
  const uid = `blk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  return {
    uid,
    templateId,
    label: tpl?.nameUz ?? templateId,
    props: {
      ...(tpl?.defaultProps ?? {}),
      ...(propOverrides ?? {}),
    },
    customClasses: '',
    animation: 'fade-up',
    paddingY: 'normal',
  };
}

export const STARTER_PRESETS: StarterSitePreset[] = [
  {
    id: 'preset-edtech',
    name: 'ETHITH EdTech Academy',
    nameUz: 'EdTech Akademiya + PDF Darslik',
    category: 'EdTech',
    descriptionUz: 'Interaktiv mashq, audio pleer, PDF overlay va Click/Payme tariflari bilan tayyor ta’lim platformasi.',
    descriptionEn: 'Complete academy with interactive fill-in exercises, audio lessons, PDF overlay, and pricing.',
    theme: {
      mode: 'dark',
      accent: '#00E5FF',
      surface: '#0B0E14',
      radius: 'rounded',
      fontFamily: 'Geist',
    },
    pages: [
      {
        id: 'page-home',
        name: 'Bosh sahifa',
        slug: 'index',
        title: 'ETHITH Academy — Interaktiv Ta’lim Platformasi',
        description: 'Zamonaviy onlayn ta’lim, PDF overlay va jonli testlar.',
        blocks: [
          createBlockInstance('nav-studio-glass', { brand: 'ETHITH Academy' }),
          createBlockInstance('hero-cyber-split', {
            headline: 'Interaktiv ta’limning yangi avlodi',
            subheadline:
              'PDF darsliklar ustida jonli mashqlar, audio listening modullari va 24/7 Telegram nazorat tizimi bitta tez platformada.',
            primaryCta: 'Bepul darsni boshlash',
            secondaryCta: 'Kurslarni ko‘rish',
          }),
          createBlockInstance('saas-stats-strip'),
          createBlockInstance('edtech-interactive-exercise'),
          createBlockInstance('edtech-audio-player'),
          createBlockInstance('edtech-pdf-embed'),
          createBlockInstance('commerce-pricing-tiers'),
          createBlockInstance('form-contact-webhook'),
          createBlockInstance('footer-fat-columns', { brand: 'ETHITH Academy' }),
        ],
      },
      {
        id: 'page-login',
        name: 'Kirish',
        slug: 'login',
        title: 'Kabinetga kirish — ETHITH Academy',
        description: 'O‘quvchi va o‘qituvchi kabineti.',
        blocks: [
          createBlockInstance('nav-studio-glass', { brand: 'ETHITH Academy' }),
          createBlockInstance('form-auth-portal'),
          createBlockInstance('footer-fat-columns', { brand: 'ETHITH Academy' }),
        ],
      },
    ],
  },
  {
    id: 'preset-ecommerce',
    name: 'UzMart Pro Storefront',
    nameUz: 'Internet-Do‘kon (E-Commerce)',
    category: 'E-Commerce',
    descriptionUz: 'Qidiruvli menyu, katalog kartochkalari, Click/Payme tariflari va tezkor buyurtma formasi.',
    descriptionEn: 'Storefront with catalog grid, search utility bar, pricing, and instant order form.',
    theme: {
      mode: 'dark',
      accent: '#22C55E',
      surface: '#0B0E14',
      radius: 'rounded',
      fontFamily: 'Geist',
    },
    pages: [
      {
        id: 'page-home',
        name: 'Do‘kon',
        slug: 'index',
        title: 'UzMart Pro — Texnika Do‘koni',
        description: 'Tezkor onlayn do‘kon.',
        blocks: [
          createBlockInstance('nav-commerce-bar'),
          createBlockInstance('hero-centered-editorial', {
            headline: 'Professional studiya texnikasi bir bosishda',
            subheadline: 'Rasmiy kafolat, Toshkent bo‘ylab 2 soatda yetkazish va Click / Payme orqali xavfsiz to‘lov.',
            primaryCta: 'Katalogni ochish',
            secondaryCta: 'Aksiyalar',
          }),
          createBlockInstance('commerce-product-grid'),
          createBlockInstance('saas-testimonials-wall'),
          createBlockInstance('form-contact-webhook', { heading: 'Tezkor buyurtma berish' }),
          createBlockInstance('footer-fat-columns', { brand: 'UZMART PRO' }),
        ],
      },
    ],
  },
  {
    id: 'preset-saas',
    name: 'SaaS Cloud Platform',
    nameUz: 'SaaS & Korporativ Portal',
    category: 'SaaS',
    descriptionUz: 'Bento arxitektura, taqqoslash jadvali, KPI ko‘rsatkichlar va tariflar.',
    descriptionEn: 'Enterprise SaaS portal with Bento grid, specs matrix, KPIs, and pricing.',
    theme: {
      mode: 'dark',
      accent: '#A78BFA',
      surface: '#0B0E14',
      radius: 'sharp',
      fontFamily: 'Geist',
    },
    pages: [
      {
        id: 'page-home',
        name: 'Bosh sahifa',
        slug: 'index',
        title: 'CloudCore — SaaS Platform',
        description: 'Next-gen SaaS infrastructure.',
        blocks: [
          createBlockInstance('nav-studio-glass', { brand: 'CloudCore OS' }),
          createBlockInstance('hero-cyber-split'),
          createBlockInstance('features-bento-grid'),
          createBlockInstance('features-comparison-table'),
          createBlockInstance('commerce-pricing-tiers'),
          createBlockInstance('cta-banner-sharp'),
          createBlockInstance('footer-fat-columns', { brand: 'CloudCore OS' }),
        ],
      },
    ],
  },
  {
    id: 'preset-gaming',
    name: 'Cyber Arena Gaming Portal',
    nameUz: 'O‘yin va Kibersport Portali',
    category: 'Gaming',
    descriptionUz: 'Yuqori kontrastli kibersport hero, turnir statistikasi va ro‘yxatdan o‘tish.',
    descriptionEn: 'High-contrast esports portal with prize pool showcase and registration.',
    theme: {
      mode: 'dark',
      accent: '#F59E0B',
      surface: '#07090D',
      radius: 'sharp',
      fontFamily: 'Geist',
    },
    pages: [
      {
        id: 'page-home',
        name: 'Arena',
        slug: 'index',
        title: 'CYBER ARENA — Esports Portal',
        description: 'Tournaments & live rankings.',
        blocks: [
          createBlockInstance('nav-studio-glass', { brand: 'CYBER ARENA', ctaText: 'Turnirga kirish' }),
          createBlockInstance('hero-gaming-arena'),
          createBlockInstance('saas-stats-strip', {
            m1Val: '50M UZS',
            m1Label: 'Mukofot fondi',
            m2Val: '128',
            m2Label: 'Jamoalar',
            m3Val: '12 ms',
            m3Label: 'Toshkent server ping',
            m4Val: 'LIVE',
            m4Label: 'Twitch & YouTube',
          }),
          createBlockInstance('form-contact-webhook', {
            heading: 'Jamoani ro‘yxatdan o‘tkazish',
            submitText: 'Arizani tasdiqlash',
          }),
          createBlockInstance('footer-fat-columns', { brand: 'CYBER ARENA' }),
        ],
      },
    ],
  },
];

export function createDefaultProject(): SiteProject {
  const starter = STARTER_PRESETS[0];
  return {
    id: 'proj_ethith_01',
    tenantId: 'tnt_ethith_uz_8841',
    name: 'ETHITH Universal Site',
    domain: 'ethith-site.github.io',
    dbEngine: 'postgresql',
    theme: { ...starter.theme },
    pages: starter.pages,
    activePageId: starter.pages[0].id,
    pdfSheet: {
      id: 'pdf_unit_04',
      title: 'English Grammar Workbook — Page 12',
      fileName: 'workbook-unit-04.pdf',
      useSampleSheet: true,
      pageCount: 1,
      items: [
        {
          id: 'ov_1',
          pageNumber: 1,
          type: 'input',
          x: 22,
          y: 41.5,
          width: 24,
          height: 6,
          label: '1-bo‘shliq',
          placeholder: 'studies',
          expectedAnswer: 'studies',
          color: '#00E5FF',
        },
        {
          id: 'ov_2',
          pageNumber: 1,
          type: 'input',
          x: 20,
          y: 51.5,
          width: 24,
          height: 6,
          label: '2-bo‘shliq',
          placeholder: 'finished',
          expectedAnswer: 'finished',
          color: '#00E5FF',
        },
        {
          id: 'ov_3',
          pageNumber: 1,
          type: 'circle',
          x: 6,
          y: 72.5,
          width: 11,
          height: 7.5,
          label: 'To‘g‘ri variant (A)',
          color: '#22C55E',
        },
        {
          id: 'ov_4',
          pageNumber: 1,
          type: 'cross',
          x: 51,
          y: 72.5,
          width: 9,
          height: 7.5,
          label: 'Noto‘g‘ri (X)',
          color: '#EF4444',
        },
        {
          id: 'ov_5',
          pageNumber: 1,
          type: 'audio',
          x: 75,
          y: 16.5,
          width: 18,
          height: 6.5,
          label: 'Audio izoh',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
          color: '#F59E0B',
        },
      ],
    },
    collections: [
      {
        id: 'col_courses',
        name: 'courses',
        label: 'Kurslar (Courses)',
        tenantScoped: true,
        fields: [
          { id: 'f1', name: 'id', type: 'uuid', required: true, unique: true },
          { id: 'f2', name: 'title', type: 'text', required: true, unique: false },
          { id: 'f3', name: 'price_uzs', type: 'integer', required: true, unique: false },
          { id: 'f4', name: 'is_published', type: 'boolean', required: true, unique: false },
        ],
        rows: [
          { id: 'crs_01', title: 'Full-Stack TypeScript & Next.js', price_uzs: 1800000, is_published: true },
          { id: 'crs_02', title: 'IELTS 8.0 Intensive + PDF Labs', price_uzs: 950000, is_published: true },
          { id: 'crs_03', title: 'UI/UX Engineering Studio', price_uzs: 1400000, is_published: false },
        ],
      },
      {
        id: 'col_orders',
        name: 'orders',
        label: 'Buyurtmalar (Orders)',
        tenantScoped: true,
        fields: [
          { id: 'o1', name: 'id', type: 'uuid', required: true, unique: true },
          { id: 'o2', name: 'customer_phone', type: 'text', required: true, unique: false },
          { id: 'o3', name: 'amount_uzs', type: 'integer', required: true, unique: false },
          { id: 'o4', name: 'payment_provider', type: 'text', required: true, unique: false },
        ],
        rows: [
          { id: 'ord_901', customer_phone: '+998 90 412 11 22', amount_uzs: 1800000, payment_provider: 'Payme' },
          { id: 'ord_902', customer_phone: '+998 99 881 04 55', amount_uzs: 950000, payment_provider: 'Click' },
        ],
      },
    ],
    rbac: {
      super_admin: {
        courses: { create: true, read: true, update: true, delete: true, publish: true },
        orders: { create: true, read: true, update: true, delete: true, publish: true },
        pages: { create: true, read: true, update: true, delete: true, publish: true },
      },
      teacher: {
        courses: { create: true, read: true, update: true, delete: false, publish: true },
        orders: { create: false, read: true, update: false, delete: false, publish: false },
        pages: { create: true, read: true, update: true, delete: false, publish: false },
      },
      student: {
        courses: { create: false, read: true, update: false, delete: false, publish: false },
        orders: { create: true, read: true, update: false, delete: false, publish: false },
        pages: { create: false, read: true, update: false, delete: false, publish: false },
      },
      client: {
        courses: { create: false, read: true, update: false, delete: false, publish: false },
        orders: { create: true, read: true, update: false, delete: false, publish: false },
        pages: { create: false, read: true, update: false, delete: false, publish: false },
      },
    },
    integrations: [
      {
        id: 'int_eskiz',
        provider: 'eskiz_sms',
        name: 'Eskiz.uz SMS Shlyuzi',
        enabled: true,
        endpoint: 'https://notify.eskiz.uz/api/message/sms/send',
        eventTrigger: 'orders.created',
        config: {
          senderId: '4546',
          template: 'ETHITH: Buyurtmangiz #{{order_id}} qabul qilindi!',
        },
      },
      {
        id: 'int_telegram',
        provider: 'telegram_bot',
        name: '24/7 Telegram Bot Webhook',
        enabled: true,
        endpoint: 'https://api.telegram.org/bot<TOKEN>/sendMessage',
        eventTrigger: 'lead.submitted',
        config: {
          chatId: '@ethith_orders_channel',
          parseMode: 'HTML',
        },
      },
      {
        id: 'int_click',
        provider: 'click_pay',
        name: 'Click Merchant API',
        enabled: true,
        endpoint: 'https://api.ethith.uz/webhooks/click/complete',
        eventTrigger: 'payment.click',
        config: {
          merchantId: '24810',
          serviceId: '31094',
        },
      },
      {
        id: 'int_payme',
        provider: 'payme',
        name: 'Payme Business JSON-RPC',
        enabled: true,
        endpoint: 'https://api.ethith.uz/webhooks/payme',
        eventTrigger: 'payment.payme',
        config: {
          merchantKey: 'payme_live_sandbox',
          currency: 'UZS',
        },
      },
      {
        id: 'int_stripe',
        provider: 'stripe',
        name: 'Stripe Global Checkout',
        enabled: false,
        endpoint: 'https://api.ethith.uz/webhooks/stripe',
        eventTrigger: 'payment.stripe',
        config: {
          currency: 'USD',
          mode: 'subscription',
        },
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}
