export type WorkspaceMode = 'canvas' | 'pdf' | 'data' | 'rbac' | 'code';
export type Locale = 'uz' | 'en';
export type ViewportDevice = 'desktop' | 'tablet' | 'mobile';

export type BlockCategory =
  | 'navigation'
  | 'hero'
  | 'features'
  | 'commerce'
  | 'edtech'
  | 'saas'
  | 'forms'
  | 'footer';

export type BlockSourceLibrary =
  | 'Shadcn UI'
  | 'Flowbite'
  | 'Meraki UI'
  | 'Tailblocks'
  | 'HTMLRev'
  | 'ETHITH EdTech';

export type BlockVariantStyle = 'cyber' | 'minimal' | 'editorial' | 'glass';

export interface BlockPropSchema {
  key: string;
  label: string;
  labelUz: string;
  type: 'text' | 'textarea' | 'color' | 'select' | 'number' | 'boolean' | 'url';
  options?: { value: string; label: string }[];
}

export interface BlockTemplate {
  id: string;
  name: string;
  nameUz: string;
  category: BlockCategory;
  source: BlockSourceLibrary;
  description: string;
  descriptionUz: string;
  defaultProps: Record<string, string | number | boolean>;
  propSchema: BlockPropSchema[];
  renderHtml: (props: Record<string, string | number | boolean>, theme: SiteTheme) => string;
}

export interface BlockInstance {
  uid: string;
  templateId: string;
  label: string;
  props: Record<string, string | number | boolean>;
  customClasses: string;
  customHtmlOverride?: string;
  hidden?: boolean;
  animation: 'none' | 'fade-up' | 'scale-in' | 'slide-left';
  paddingY: 'compact' | 'normal' | 'spacious';
}

export interface SitePage {
  id: string;
  name: string;
  slug: string;
  title: string;
  description: string;
  blocks: BlockInstance[];
}

export interface SiteTheme {
  mode: 'dark' | 'light';
  accent: string;
  surface: string;
  radius: 'sharp' | 'rounded' | 'pill';
  fontFamily: string;
}

export interface PdfOverlayItem {
  id: string;
  pageNumber: number;
  type: 'input' | 'circle' | 'cross' | 'check' | 'audio';
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  width: number; // percentage
  height: number; // percentage
  label: string;
  placeholder?: string;
  expectedAnswer?: string;
  audioUrl?: string;
  color: string;
}

export interface PdfSheetProject {
  id: string;
  title: string;
  fileName: string;
  useSampleSheet: boolean;
  pageCount: number;
  items: PdfOverlayItem[];
}

export type FieldType = 'uuid' | 'text' | 'integer' | 'boolean' | 'timestamp' | 'jsonb' | 'relation';

export interface CollectionField {
  id: string;
  name: string;
  type: FieldType;
  required: boolean;
  unique: boolean;
  relationTarget?: string;
}

export interface DataCollection {
  id: string;
  name: string;
  label: string;
  tenantScoped: boolean;
  fields: CollectionField[];
  rows: Record<string, string | number | boolean>[];
}

export type RoleId = 'super_admin' | 'teacher' | 'student' | 'client';

export interface RolePermission {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
  publish: boolean;
}

export interface WebhookIntegration {
  id: string;
  provider: 'eskiz_sms' | 'telegram_bot' | 'click_pay' | 'payme' | 'stripe' | 'custom_webhook';
  name: string;
  enabled: boolean;
  endpoint: string;
  eventTrigger: string;
  config: Record<string, string>;
}

export interface SiteProject {
  id: string;
  tenantId: string;
  name: string;
  domain: string;
  dbEngine: 'postgresql' | 'sqlite';
  theme: SiteTheme;
  pages: SitePage[];
  activePageId: string;
  pdfSheet: PdfSheetProject;
  collections: DataCollection[];
  rbac: Record<RoleId, Record<string, RolePermission>>;
  integrations: WebhookIntegration[];
  updatedAt: string;
}

export interface StarterSitePreset {
  id: string;
  name: string;
  nameUz: string;
  category: string;
  descriptionUz: string;
  descriptionEn: string;
  theme: SiteTheme;
  pages: SitePage[];
}
