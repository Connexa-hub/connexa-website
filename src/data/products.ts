/**
 * SINGLE SOURCE OF TRUTH for every Connexa product world.
 * Edit names, copy, status, colours and channel links HERE only.
 * Nav, Universe orbit, world pages, Join page and footer all read from this file.
 *
 * Status honesty rule: 'active' = being built now, 'reviving' = earlier repo,
 * work restarting soon. Nothing here claims a product is live for public use
 * unless `live: true` is set after a real launch.
 */

export type ProductStatus = 'active' | 'reviving';

export interface Channel {
  /** Display name, e.g. "Everneed WhatsApp Channel" */
  label: string;
  /** Real URL, or null while the channel does not exist yet (placeholder). */
  url: string | null;
  audience: string;
}

export interface Product {
  slug: string; // route: /<slug>
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  live: boolean;
  audience: string;
  /** World accent colour (hex). Drives planet, hero glow and buttons. */
  color: string;
  /** Short glyph shown on the planet / cards. */
  glyph: string;
  features: string[];
  channel: Channel;
  repo: string | null; // public GitHub repo URL or null if private/none
}

export const EVERNEED_WHATSAPP =
  'https://whatsapp.com/channel/0029Vb9dKzi2f3EJIxJYGv3y';

export const products: Product[] = [
  {
    slug: 'everneed',
    name: 'Everneed',
    tagline: 'Everything you need, delivered 🌍',
    description:
      'Flagship multivendor marketplace where independent sellers run their own storefronts and shoppers buy without stress. Global scope, coming soon — not live for shopping yet.',
    status: 'active',
    live: false,
    audience: 'Independent sellers & shoppers',
    color: '#1d7a4f',
    glyph: '🛍️',
    features: ['Seller storefronts', 'Shopper app + web portal', 'Admin console', 'Trust & payments built in'],
    channel: { label: 'Everneed WhatsApp Channel', url: EVERNEED_WHATSAPP, audience: 'Sellers & shoppers' },
    repo: 'https://github.com/Connexa-hub/Everneed',
  },
  {
    slug: 'ungrid',
    name: 'UNGRID',
    tagline: 'Your phone. Your form.',
    description:
      'Universal freeform Android launcher. Everything editable, easy for everybody first, pro mode inside. No grid unless you want one.',
    status: 'active',
    live: false,
    audience: 'Everyday phone users & customisers',
    color: '#a8e10c',
    glyph: '🌀',
    features: ['Freeform home canvas', 'Half-disc knob', 'Live-activity island', 'Shareable styles'],
    channel: { label: 'UNGRID WhatsApp Channel', url: 'https://whatsapp.com/channel/0029Vb9Ztwq545upetgEp42r', audience: 'Launcher users & testers' },
    repo: 'https://github.com/Connexa-hub/Ungrid-downloads',
  },
  {
    slug: 'boqquote',
    name: 'BOQQuote',
    tagline: 'Estimates without the stress',
    description:
      'Offline estimate, bill of quantities, invoice, tasks and reminders for builders and everyday life. Works without internet.',
    status: 'active',
    live: false,
    audience: 'Builders, estimators & tradespeople',
    color: '#d4a94e',
    glyph: '🧱',
    features: ['Offline BOQ & estimates', 'Invoices', 'Tasks & reminders', 'APK releases'],
    channel: { label: 'BOQQuote WhatsApp Channel', url: 'https://whatsapp.com/channel/0029Vb9bVdP65yD4mBuDQJ2H', audience: 'Builders & estimators' },
    repo: 'https://github.com/Connexa-hub/BOQQuote',
  },
  {
    slug: 'player',
    name: 'Player · Lucent',
    tagline: 'A cinema in your pocket',
    description:
      'Android video player for phone and TV with equalizer and wide format support, built on Media3.',
    status: 'active',
    live: false,
    audience: 'Movie & video lovers',
    color: '#7c5cff',
    glyph: '🎬',
    features: ['Phone + Android TV', 'Equalizer', 'Wide format support', 'Media3 engine'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m', audience: 'Builders & early users' },
    repo: 'https://github.com/Connexa-hub/Player',
  },
  {
    slug: 'omni',
    name: 'Omni',
    tagline: 'Agents that build with you',
    description:
      'Autonomous multi-agent AI coding workspace (OmniBrain) — specialist agents plan, generate and review together. Earlier versions reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Builders & developers',
    color: '#2bb3c0',
    glyph: '🧠',
    features: ['Multi-agent workspace', 'OmniBrain core', 'Plan → generate → review', 'Enterprise-style flow'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m', audience: 'Builders & partners' },
    repo: 'https://github.com/Connexa-hub/Omniv2',
  },
  {
    slug: 'cairn',
    name: 'Cairn',
    tagline: 'Your phone book, supercharged',
    description:
      'Private, offline-first encrypted archive of contacts and call history on your own device, with optional zero-knowledge backup. No ads, no analytics.',
    status: 'reviving',
    live: false,
    audience: 'Privacy-first phone users',
    color: '#8a6d4b',
    glyph: '🔐',
    features: ['Encrypted on-device archive', 'Offline-first', 'Zero-knowledge backup option', 'No ads / no tracking'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m', audience: 'Early users' },
    repo: 'https://github.com/Connexa-hub/Cairn',
  },
  {
    slug: 'addis',
    name: 'Addis',
    tagline: 'Digital banking, simply',
    description:
      'Digital banking platform: wallet, transfers, VTU services, QR payments and admin panel. Reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Everyday banking users',
    color: '#2563eb',
    glyph: '🏦',
    features: ['Wallet & transfers', 'VTU services', 'QR payments', 'Admin panel'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m', audience: 'Early users' },
    repo: 'https://github.com/Connexa-hub/Addis-mobile',
  },
  {
    slug: 'add-is',
    name: 'Add-is',
    tagline: 'Bills paid in seconds',
    description:
      'VTU bill-payment platform — airtime, data, TV and electricity — with wallet and KYC. Reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Anyone paying bills',
    color: '#e0651f',
    glyph: '⚡',
    features: ['Airtime & data', 'TV & electricity', 'Wallet', 'KYC-ready'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m', audience: 'Early users' },
    repo: 'https://github.com/Connexa-hub/Add-is',
  },
  {
    slug: 'unipay',
    name: 'Unipay',
    tagline: 'One payment layer',
    description:
      'Early unified-payments library bringing multiple payment providers behind one simple interface. Reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Developers & businesses',
    color: '#c0267a',
    glyph: '💳',
    features: ['Unified provider interface', 'TypeScript packages', 'Developer-first'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m', audience: 'Developers' },
    repo: 'https://github.com/Connexa-hub/Unipay',
  },
  {
    slug: 'simgateway',
    name: 'SimGateway',
    tagline: 'Your SIM, bridged',
    description:
      'Android app turning a phone into a SIM gateway so calls can route through it from another phone. Reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Power users & small teams',
    color: '#0e7490',
    glyph: '📡',
    features: ['Phone-as-gateway', 'Call bridging', 'Android native'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: 'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m', audience: 'Early users' },
    repo: 'https://github.com/Connexa-hub/SimGateway',
  },
];

export const productBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

/** Mother-brand identity — investors, partners, builders. */
export const connexaChannel: Channel = {
  label: 'Connexa Hub Channel',
  url: 'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m',
  audience: 'Investors, partners & builders',
};

export const socials = [
  { label: 'Instagram', url: 'https://instagram.com/everneed.marketplace' },
  { label: 'Threads', url: 'https://threads.com/@everneed.marketplace' },
  { label: 'TikTok', url: 'https://tiktok.com/@everneedstore' },
  { label: 'Pinterest', url: 'https://pinterest.com/everneedmarketplace' },
  { label: 'Facebook Group', url: 'https://facebook.com/groups/2034064600594908' },
  { label: 'YouTube', url: 'https://youtube.com/@ConnexaHub' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/isreal-akinade-b6a2b5458' },
  { label: 'GitHub', url: 'https://github.com/Connexa-hub' },
];
