export type WorkspaceMode = 'canvas' | 'pdf' | 'data' | 'rbac' | 'code';
export type Locale = 'uz' | 'en';
export type ViewportDevice = 'desktop' | 'tablet' | 'mobile-l' | 'mobile';
export type CanvasTool = 'select' | 'pan' | 'section' | 'box' | 'text' | 'button' | 'image' | 'comment';
export type LeftRailPanel =
  | 'add'
  | 'navigator'
  | 'pages'
  | 'libraries'
  | 'variables'
  | 'assets'
  | 'audits'
  | null;

export type BlockCategory =
  | 'navigation'
  | 'hero'
  | 'features'
  | 'commerce'
  | 'pricing'
  | 'edtech'
  | 'saas'
  | 'testimonials'
  | 'forms'
  | 'footer';

export type BlockSourceLibrary =
  | 'Shadcn UI'
  | 'Flowbite'
  | 'Meraki UI'
  | 'Tailblocks'
  | 'HyperUI'
  | 'DaisyUI'
  | 'Preline UI'
  | 'HTMLRev'
  | 'FreeFrontend'
  | 'ETHITH EdTech';

export type ParametricStylePreset =
  | 'cyber'
  | 'minimal'
  | 'editorial'
  | 'glass'
  | 'brutal'
  | 'fintech';

export type ParametricDensity = 'compact' | 'balanced' | 'spacious' | 'editorial';
export type ParametricFontPair = 'geist' | 'serif' | 'display' | 'mono';

export interface ParametricConfig {
  stylePreset: ParametricStylePreset;
  accent: string;
  mode: 'dark' | 'light';
  density: ParametricDensity;
  radius: 'sharp' | 'rounded' | 'pill';
  fontPair: ParametricFontPair;
}

export interface ElementStyle {
  display?: 'block' | 'flex' | 'grid' | 'inline-flex' | 'none';
  flexDirection?: 'row' | 'column';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  alignItems?: 'stretch' | 'flex-start' | 'center' | 'flex-end';
  flexWrap?: 'nowrap' | 'wrap';
  gap?: string;
  gridCols?: string;

  marginTop?: string;
  marginRight?: string;
  marginBottom?: string;
  marginLeft?: string;

  paddingTop?: string;
  paddingRight?: string;
  paddingBottom?: string;
  paddingLeft?: string;

  width?: string;
  height?: string;
  maxWidth?: string;
  minHeight?: string;

  position?: 'static' | 'relative' | 'absolute' | 'sticky';
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  zIndex?: string;
  overflow?: 'visible' | 'hidden' | 'auto';

  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  lineHeight?: string;
  letterSpacing?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  color?: string;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textDecoration?: 'none' | 'underline' | 'line-through';

  backgroundColor?: string;
  backgroundGradient?: string;
  backgroundImage?: string;
  opacity?: string;

  borderWidth?: string;
  borderStyle?: 'none' | 'solid' | 'dashed';
  borderColor?: string;
  borderRadius?: string;
  borderTopLeftRadius?: string;
  borderTopRightRadius?: string;
  borderBottomRightRadius?: string;
  borderBottomLeftRadius?: string;

  boxShadow?: string;
  backdropFilter?: string;
  filter?: string;
  rotate?: string;
  scale?: string;
  translateX?: string;
  translateY?: string;
}

export type CanvasTag =
  | 'section'
  | 'header'
  | 'footer'
  | 'div'
  | 'nav'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'p'
  | 'span'
  | 'a'
  | 'button'
  | 'img'
  | 'input'
  | 'textarea'
  | 'audio';

export interface CanvasNode {
  id: string;
  tag: CanvasTag;
  name: string;
  text?: string;
  href?: string;
  src?: string;
  alt?: string;
  placeholder?: string;
  className?: string;
  style: ElementStyle;
  hoverStyle?: Partial<ElementStyle>;
  animation?: 'none' | 'fade-up' | 'scale-in' | 'slide-left';
  hidden?: boolean;
  locked?: boolean;
  sourceLibrary?: BlockSourceLibrary;
  interactiveWidget?: 'pdf-embed' | 'quiz-check' | 'contact-form';
  children?: CanvasNode[];
}

export interface CanvasComment {
  id: string;
  pageId: string;
  x: number; // px on artboard
  y: number; // px on artboard
  author: string;
  text: string;
  resolved: boolean;
  createdAt: string;
}

export interface BlockBlueprint {
  id: string;
  name: string;
  nameUz: string;
  category: BlockCategory;
  source: BlockSourceLibrary;
  tags: string[];
  build: (cfg: ParametricConfig) => CanvasNode;
}

export interface SitePage {
  id: string;
  name: string;
  slug: string;
  title: string;
  description: string;
  nodes: CanvasNode[];
}

export interface SiteTheme {
  mode: 'dark' | 'light';
  accent: string;
  secondaryAccent: string;
  surface: string;
  radius: 'sharp' | 'rounded' | 'pill';
  fontFamily: string;
}

export interface PdfOverlayItem {
  id: string;
  pageNumber: number;
  type: 'input' | 'circle' | 'cross' | 'check' | 'audio';
  x: number;
  y: number;
  width: number;
  height: number;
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
  category: string;
  domain: string;
  dbEngine: 'postgresql' | 'sqlite';
  theme: SiteTheme;
  pages: SitePage[];
  activePageId: string;
  comments: CanvasComment[];
  pdfSheet: PdfSheetProject;
  collections: DataCollection[];
  rbac: Record<RoleId, Record<string, RolePermission>>;
  integrations: WebhookIntegration[];
  updatedAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  role: RoleId;
  githubUser?: string;
  avatarInitials: string;
}

export interface StarterSitePreset {
  id: string;
  name: string;
  nameUz: string;
  category: string;
  descriptionUz: string;
  descriptionEn: string;
  accent: string;
  mode: 'dark' | 'light';
  blueprintIds: string[];
  stylePreset: ParametricStylePreset;
}
