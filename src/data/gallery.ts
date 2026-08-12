import type { Bilingual } from './types';

/**
 * The wall — 120 style names, twelve groups of ten.
 *
 * This is an index, not a catalogue. Unlike the eighteen specimens on the home
 * page, nothing here is reproduced in CSS: several of these names describe the
 * same look from a different angle, a few are marketing labels rather than
 * movements, and that overlap is the point. It is a vocabulary list you aim a
 * prompt at, not a taxonomy.
 *
 * The names stay verbatim and in English, because that is the form a model
 * recognises. The photographs are backdrops keyed to the slug, nothing more.
 */

export interface GalleryGroup {
  id: string;
  title: Bilingual;
  note: Bilingual;
}

export interface GalleryStyle {
  /** the number as listed, so the page can be read next to its source */
  n: number;
  name: string;
  /** image file name, and the seed the fetch script asks the archive for */
  slug: string;
  group: string;
}

export const GALLERY_GROUPS: GalleryGroup[] = [
  {
    id: 'core',
    title: { uz: 'Asosiy uslublar', en: 'Core styles' },
    note: { uz: 'Nom bilan tanilgan asos — ko\'pchiligi bosh sahifada jonli turibdi', en: 'The named foundations — most of them render live on the home page' },
  },
  {
    id: 'saas',
    title: { uz: 'SaaS va korporativ', en: 'SaaS and corporate' },
    note: { uz: 'Mahsulot interfeyslari: ishonch, zichlik, takrorlanuvchanlik', en: 'Product interfaces: trust, density, repeatability' },
  },
  {
    id: 'future',
    title: { uz: 'Futuristik va gradient', en: 'Futuristic and gradient' },
    note: { uz: 'Yorug\'lik, chuqurlik va rangli o\'tishlar ustiga qurilgan', en: 'Built on light, depth and colour transition' },
  },
  {
    id: 'tech',
    title: { uz: 'Texnologik va HUD', en: 'Tech and HUD' },
    note: { uz: 'Interfeys o\'zini mashina paneli qilib ko\'rsatadi', en: 'The interface presenting itself as instrumentation' },
  },
  {
    id: 'product',
    title: { uz: 'Mahsulot uslublari', en: 'Product signatures' },
    note: { uz: 'Bitta mahsulotning tanib olinadigan tili', en: 'The recognisable language of a single product' },
  },
  {
    id: 'workspace',
    title: { uz: 'Ish maydoni', en: 'Workspace' },
    note: { uz: 'Kunlik ish qilinadigan joy — panel, ro\'yxat, boshqaruv', en: 'Where the work actually happens — panels, lists, control' },
  },
  {
    id: 'editorial',
    title: { uz: 'Nashriyot va retro', en: 'Editorial and retro' },
    note: { uz: 'Tipografiya yetakchi, ko\'pchiligi tarixdan olingan', en: 'Type leads, and most of it is borrowed from history' },
  },
  {
    id: 'artistic',
    title: { uz: 'Badiiy va eksperimental', en: 'Artistic and experimental' },
    note: { uz: 'Qoidani ataylab buzadigan yo\'nalishlar', en: 'The directions that break the rules on purpose' },
  },
  {
    id: 'industry',
    title: { uz: 'Soha uslublari', en: 'Industry styles' },
    note: { uz: 'Sohaning talabi shakllantirgan ko\'rinish', en: 'Looks shaped by what the sector demands' },
  },
  {
    id: 'domain',
    title: { uz: 'Soha panellari', en: 'Domain dashboards' },
    note: { uz: 'Ma\'lumot ustida ishlash uchun qurilgan ekranlar', en: 'Screens built for working over data' },
  },
  {
    id: 'material',
    title: { uz: 'Material va chuqurlik', en: 'Material and depth' },
    note: { uz: 'Yuza o\'zini qanday materialdan deb ko\'rsatadi', en: 'What the surface claims to be made of' },
  },
  {
    id: 'motion',
    title: { uz: 'Harakat va o\'zaro ta\'sir', en: 'Motion and interaction' },
    note: { uz: 'Statik emas — javob berish tarzi bilan aniqlanadi', en: 'Not static — defined by how it answers back' },
  },
];

export const GALLERY: GalleryStyle[] = [
  { n: 1, name: 'Minimalist', slug: 'minimalist', group: 'core' },
  { n: 2, name: 'Modern SaaS', slug: 'modern-saas', group: 'core' },
  { n: 3, name: 'Dark Mode', slug: 'dark-mode', group: 'core' },
  { n: 4, name: 'Glassmorphism', slug: 'glassmorphism', group: 'core' },
  { n: 5, name: 'Neumorphism', slug: 'neumorphism', group: 'core' },
  { n: 6, name: 'Bento Grid', slug: 'bento-grid', group: 'core' },
  { n: 7, name: 'Brutalism', slug: 'brutalism', group: 'core' },
  { n: 8, name: 'Flat Design', slug: 'flat-design', group: 'core' },
  { n: 9, name: 'Material Design', slug: 'material-design', group: 'core' },
  { n: 10, name: 'Claymorphism', slug: 'claymorphism', group: 'core' },
  { n: 11, name: 'Soft UI', slug: 'soft-ui', group: 'saas' },
  { n: 12, name: 'Corporate UI', slug: 'corporate-ui', group: 'saas' },
  { n: 13, name: 'Enterprise UI', slug: 'enterprise-ui', group: 'saas' },
  { n: 14, name: 'Dashboard UI', slug: 'dashboard-ui', group: 'saas' },
  { n: 15, name: 'Data-Dense UI', slug: 'data-dense-ui', group: 'saas' },
  { n: 16, name: 'Premium SaaS', slug: 'premium-saas', group: 'saas' },
  { n: 17, name: 'Startup SaaS', slug: 'startup-saas', group: 'saas' },
  { n: 18, name: 'Clean UI', slug: 'clean-ui', group: 'saas' },
  { n: 19, name: 'Modern Enterprise', slug: 'modern-enterprise', group: 'saas' },
  { n: 20, name: 'Modular UI', slug: 'modular-ui', group: 'saas' },
  { n: 21, name: 'Futuristic', slug: 'futuristic', group: 'future' },
  { n: 22, name: 'Cyberpunk', slug: 'cyberpunk', group: 'future' },
  { n: 23, name: 'Neon', slug: 'neon', group: 'future' },
  { n: 24, name: 'AI UI', slug: 'ai-ui', group: 'future' },
  { n: 25, name: '3D UI', slug: '3d-ui', group: 'future' },
  { n: 26, name: 'Gradient UI', slug: 'gradient-ui', group: 'future' },
  { n: 27, name: 'Glass Gradient', slug: 'glass-gradient', group: 'future' },
  { n: 28, name: 'Aurora UI', slug: 'aurora-ui', group: 'future' },
  { n: 29, name: 'Holographic', slug: 'holographic', group: 'future' },
  { n: 30, name: 'Sci-Fi UI', slug: 'sci-fi-ui', group: 'future' },
  { n: 31, name: 'Cyber UI', slug: 'cyber-ui', group: 'tech' },
  { n: 32, name: 'Tech UI', slug: 'tech-ui', group: 'tech' },
  { n: 33, name: 'Digital UI', slug: 'digital-ui', group: 'tech' },
  { n: 34, name: 'Space UI', slug: 'space-ui', group: 'tech' },
  { n: 35, name: 'Cosmic UI', slug: 'cosmic-ui', group: 'tech' },
  { n: 36, name: 'Glow UI', slug: 'glow-ui', group: 'tech' },
  { n: 37, name: 'Laser UI', slug: 'laser-ui', group: 'tech' },
  { n: 38, name: 'Matrix UI', slug: 'matrix-ui', group: 'tech' },
  { n: 39, name: 'Terminal UI', slug: 'terminal-ui', group: 'tech' },
  { n: 40, name: 'HUD UI', slug: 'hud-ui', group: 'tech' },
  { n: 41, name: 'Linear-style', slug: 'linear-style', group: 'product' },
  { n: 42, name: 'Notion-style', slug: 'notion-style', group: 'product' },
  { n: 43, name: 'Vercel-style', slug: 'vercel-style', group: 'product' },
  { n: 44, name: 'GitHub-style', slug: 'github-style', group: 'product' },
  { n: 45, name: 'ClickUp-style', slug: 'clickup-style', group: 'product' },
  { n: 46, name: 'Jira-style', slug: 'jira-style', group: 'product' },
  { n: 47, name: 'Figma-style', slug: 'figma-style', group: 'product' },
  { n: 48, name: 'Slack-style', slug: 'slack-style', group: 'product' },
  { n: 49, name: 'Stripe-style', slug: 'stripe-style', group: 'product' },
  { n: 50, name: 'Arc-style', slug: 'arc-style', group: 'product' },
  { n: 51, name: 'Developer UI', slug: 'developer-ui', group: 'workspace' },
  { n: 52, name: 'Product UI', slug: 'product-ui', group: 'workspace' },
  { n: 53, name: 'Workspace UI', slug: 'workspace-ui', group: 'workspace' },
  { n: 54, name: 'Collaboration UI', slug: 'collaboration-ui', group: 'workspace' },
  { n: 55, name: 'Project Management UI', slug: 'project-management-ui', group: 'workspace' },
  { n: 56, name: 'Productivity UI', slug: 'productivity-ui', group: 'workspace' },
  { n: 57, name: 'Developer Dashboard', slug: 'developer-dashboard', group: 'workspace' },
  { n: 58, name: 'Command Center', slug: 'command-center', group: 'workspace' },
  { n: 59, name: 'Admin Dashboard', slug: 'admin-dashboard', group: 'workspace' },
  { n: 60, name: 'Workspace Dashboard', slug: 'workspace-dashboard', group: 'workspace' },
  { n: 61, name: 'Editorial', slug: 'editorial', group: 'editorial' },
  { n: 62, name: 'Magazine', slug: 'magazine', group: 'editorial' },
  { n: 63, name: 'Retro', slug: 'retro', group: 'editorial' },
  { n: 64, name: 'Vintage', slug: 'vintage', group: 'editorial' },
  { n: 65, name: 'Memphis', slug: 'memphis', group: 'editorial' },
  { n: 66, name: 'Swiss Design', slug: 'swiss-design', group: 'editorial' },
  { n: 67, name: 'Art Deco', slug: 'art-deco', group: 'editorial' },
  { n: 68, name: 'Neo Editorial', slug: 'neo-editorial', group: 'editorial' },
  { n: 69, name: 'Neo-Brutalist', slug: 'neo-brutalist', group: 'editorial' },
  { n: 70, name: 'Experimental', slug: 'experimental', group: 'editorial' },
  { n: 71, name: 'Artistic UI', slug: 'artistic-ui', group: 'artistic' },
  { n: 72, name: 'Creative UI', slug: 'creative-ui', group: 'artistic' },
  { n: 73, name: 'Typography-first', slug: 'typography-first', group: 'artistic' },
  { n: 74, name: 'Monochrome', slug: 'monochrome', group: 'artistic' },
  { n: 75, name: 'High Contrast', slug: 'high-contrast', group: 'artistic' },
  { n: 76, name: 'Colorful UI', slug: 'colorful-ui', group: 'artistic' },
  { n: 77, name: 'Playful UI', slug: 'playful-ui', group: 'artistic' },
  { n: 78, name: 'Organic UI', slug: 'organic-ui', group: 'artistic' },
  { n: 79, name: 'Hand-drawn UI', slug: 'hand-drawn-ui', group: 'artistic' },
  { n: 80, name: 'Collage UI', slug: 'collage-ui', group: 'artistic' },
  { n: 81, name: 'Luxury UI', slug: 'luxury-ui', group: 'industry' },
  { n: 82, name: 'Black & Gold', slug: 'black-gold', group: 'industry' },
  { n: 83, name: 'Fashion UI', slug: 'fashion-ui', group: 'industry' },
  { n: 84, name: 'FinTech UI', slug: 'fintech-ui', group: 'industry' },
  { n: 85, name: 'Banking UI', slug: 'banking-ui', group: 'industry' },
  { n: 86, name: 'Healthcare UI', slug: 'healthcare-ui', group: 'industry' },
  { n: 87, name: 'E-commerce UI', slug: 'e-commerce-ui', group: 'industry' },
  { n: 88, name: 'Crypto UI', slug: 'crypto-ui', group: 'industry' },
  { n: 89, name: 'Analytics UI', slug: 'analytics-ui', group: 'industry' },
  { n: 90, name: 'AI Agent UI', slug: 'ai-agent-ui', group: 'industry' },
  { n: 91, name: 'Finance Dashboard', slug: 'finance-dashboard', group: 'domain' },
  { n: 92, name: 'Trading UI', slug: 'trading-ui', group: 'domain' },
  { n: 93, name: 'CRM UI', slug: 'crm-ui', group: 'domain' },
  { n: 94, name: 'ERP UI', slug: 'erp-ui', group: 'domain' },
  { n: 95, name: 'Marketplace UI', slug: 'marketplace-ui', group: 'domain' },
  { n: 96, name: 'Social Dashboard', slug: 'social-dashboard', group: 'domain' },
  { n: 97, name: 'Education UI', slug: 'education-ui', group: 'domain' },
  { n: 98, name: 'Travel UI', slug: 'travel-ui', group: 'domain' },
  { n: 99, name: 'Booking UI', slug: 'booking-ui', group: 'domain' },
  { n: 100, name: 'Portfolio UI', slug: 'portfolio-ui', group: 'domain' },
  { n: 101, name: 'Mobile-first', slug: 'mobile-first', group: 'material' },
  { n: 102, name: 'Glass Dark', slug: 'glass-dark', group: 'material' },
  { n: 103, name: 'Black & White', slug: 'black-white', group: 'material' },
  { n: 104, name: 'Pastel UI', slug: 'pastel-ui', group: 'material' },
  { n: 105, name: '3D Glass', slug: '3d-glass', group: 'material' },
  { n: 106, name: 'Liquid Glass', slug: 'liquid-glass', group: 'material' },
  { n: 107, name: 'Skeuomorphism', slug: 'skeuomorphism', group: 'material' },
  { n: 108, name: 'Parallax UI', slug: 'parallax-ui', group: 'material' },
  { n: 109, name: 'Immersive UI', slug: 'immersive-ui', group: 'material' },
  { n: 110, name: 'Motion UI', slug: 'motion-ui', group: 'material' },
  { n: 111, name: 'Micro-interaction UI', slug: 'micro-interaction-ui', group: 'motion' },
  { n: 112, name: 'Scroll-driven UI', slug: 'scroll-driven-ui', group: 'motion' },
  { n: 113, name: 'Interactive UI', slug: 'interactive-ui', group: 'motion' },
  { n: 114, name: 'Spatial UI', slug: 'spatial-ui', group: 'motion' },
  { n: 115, name: 'Responsive UI', slug: 'responsive-ui', group: 'motion' },
  { n: 116, name: 'Adaptive UI', slug: 'adaptive-ui', group: 'motion' },
  { n: 117, name: 'Voice UI', slug: 'voice-ui', group: 'motion' },
  { n: 118, name: 'Conversational UI', slug: 'conversational-ui', group: 'motion' },
  { n: 119, name: 'Gesture UI', slug: 'gesture-ui', group: 'motion' },
  { n: 120, name: 'Ambient UI', slug: 'ambient-ui', group: 'motion' },
];

/**
 * The copy button hands over a prompt stub rather than the bare name. A name on
 * its own reliably returns the generic default; the constraint and state lines
 * are what stop that from happening.
 */
export function promptFor(style: GalleryStyle): string {
  return [
    `Design a [SCREEN] in the "${style.name}" style.`,
    'Constraints: [brand colours] / [stack] / [what is banned].',
    'States: default, hover, focus-visible, loading, empty, error.',
    'Output: one self-contained file, light and dark themes, no external dependencies.',
  ].join('\n');
}
