/**
 * SINGLE SOURCE OF TRUTH for every Connexa product world.
 * Edit names, copy, status, colours, channel links and download links
 * HERE only. Nav, Universe orbit, world pages, Join page and footer all
 * read from this file.
 *
 * Status honesty rule: 'active' = being built now, 'reviving' = earlier
 * product, work restarting soon. Nothing here claims a product is live
 * for public use unless `live: true` is set after a real launch. Test
 * builds are labelled as test builds, never as store releases.
 */

export type ProductStatus = 'active' | 'reviving';

export interface Channel {
  /** Display name, e.g. "Everneed WhatsApp Channel" */
  label: string;
  /** Real URL, or null while the channel does not exist yet. */
  url: string | null;
  audience: string;
}

export interface Download {
  /** Test-build version label, e.g. "v0.71.0". */
  version: string;
  /** Direct APK download URL from the product's public release. */
  url: string;
}

export interface Product {
  slug: string; // route: /<slug>
  name: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  live: boolean;
  audience: string;
  /** World accent colour (hex), from the product's own design tokens. */
  color: string;
  /** Short typographic mark shown on the planet / cards. */
  glyph: string;
  features: string[];
  channel: Channel;
  repo: string | null; // public GitHub repo URL or null if private/none
  download?: Download;
  /** Project contact email (@connexahub.dpdns.org). Each project shows only its own address. */
  email?: string;
  /** How this section is refreshed when the product changes. */
  syncNote?: string;
}

export const EVERNEED_WHATSAPP =
  'https://whatsapp.com/channel/0029Vb9dKzi2f3EJIxJYGv3y';

const CONNEXA_WHATSAPP =
  'https://whatsapp.com/channel/0029VbFIXQXCHDysqEkYfk3m';

export const products: Product[] = [
  {
    slug: 'buildora',
    email: 'buildora@connexahub.dpdns.org',
    name: 'Buildora',
    tagline: 'Watch it rise. Trust every stage.',
    description:
      'Construction and architecture workspace: plan creator with real blockwork and quantities, live project workspaces with site reports, role feeds for engineers, architects and trades, and milestone approvals the client can actually see.',
    status: 'active',
    live: false,
    audience: 'Builders, architects, engineers & clients',
    color: '#14213d',
    glyph: 'B',
    features: [
      'Plan creator — 2D and 3D, foundation first',
      'Blockwork courses driving live quantities and BOQ',
      'Site reports, annotated feeds and stage approvals',
      'Buildora assistant, inside the product',
      'Hiring search across construction trades',
    ],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: CONNEXA_WHATSAPP, audience: 'Builders & early users' },
    repo: 'https://github.com/Connexa-hub/Buildora-downloads',
    download: {
      version: 'v0.71.0',
      url: 'https://github.com/Connexa-hub/Buildora-downloads/releases/download/v0.71.0/buildora-test-v0.71.0.apk',
    },
    syncNote:
      'This section is refreshed from the Buildora repository at every release: screens and tokens follow the locked warm-ivory, navy and amber-orange design, and the download link moves to the newest verified test build.',
  },
  {
    slug: 'boqquote',
    email: 'boqquote@connexahub.dpdns.org',
    name: 'BOQQuote',
    tagline: 'Measure it. Price it. Get paid.',
    description:
      'Offline estimates, bills of quantities, invoices, tasks and reminders for builders, traders and everyday life. Midnight-and-lime identity with a living-sky header, structured capture, and prices that are never invented.',
    status: 'active',
    live: false,
    audience: 'Builders, estimators, trades & everyday life',
    color: '#b6f34c',
    glyph: 'Q',
    features: [
      'Offline BOQ, estimates and invoices',
      'Living-sky header, day and night',
      'Structured capture — documents, lists, recipes',
      'Tasks, reminders and buy lists',
      'BOQQuote assistant, inside the product',
    ],
    channel: { label: 'BOQQuote WhatsApp Channel', url: 'https://whatsapp.com/channel/0029Vb9bVdP65yD4mBuDQJ2H', audience: 'Builders & estimators' },
    repo: 'https://github.com/Connexa-hub/BOQQuote',
    download: {
      version: 'v0.7.10',
      url: 'https://github.com/Connexa-hub/BOQQuote/releases/download/v0.7.10/BOQQuote-v0.7.10.apk',
    },
    syncNote:
      'This section is refreshed from the BOQQuote repository at every release: midnight-and-lime tokens and the living-sky header stay exact, and the download link moves to the newest verified test build.',
  },
  {
    slug: 'ungrid',
    email: 'ungrid@connexahub.dpdns.org',
    name: 'UNGRID',
    tagline: 'Your phone. Your form.',
    description:
      'Free-form Android launcher in the Porcelain Arc identity. Everything editable — overlap, rotation, widgets from any app, alphabet knob, adaptive drawer — easy for everybody first, pro studio inside. No grid unless you want one.',
    status: 'active',
    live: false,
    audience: 'Everyday phone users & customisers',
    color: '#07201e',
    glyph: '◎',
    features: [
      'Free-form home canvas — overlap and rotate anything',
      'Widgets from every app, placed by hand',
      'Alphabet knob and adaptive bottom-sheet drawer',
      'Search pill with universal search',
    ],
    channel: { label: 'UNGRID WhatsApp Channel', url: 'https://whatsapp.com/channel/0029Vb9Ztwq545upetgEp42r', audience: 'Launcher users & testers' },
    repo: 'https://github.com/Connexa-hub/Ungrid-downloads',
    download: {
      version: 'v0.12.17-stage3',
      url: 'https://github.com/Connexa-hub/Ungrid-downloads/releases/download/v0.12.17-stage3/Ungrid-v0.12.17-stage3.apk',
    },
    syncNote:
      'This section is refreshed from the UNGRID repository at every stage release: Porcelain Arc tokens (porcelain, petrol, tangerine, mint, gold) and home behaviour stay exact, and the download link moves to the newest verified test build.',
  },
  {
    slug: 'cairn',
    email: 'cairn@connexahub.dpdns.org',
    name: 'Cairn',
    tagline: 'Your phone book, supercharged',
    description:
      'Private, offline-first archive of contacts and call history on your own device: grouped recents with repeat counts, directions never mixed, day-to-year insights, and optional encrypted backup. No ads, no analytics.',
    status: 'active',
    live: false,
    audience: 'Privacy-first phone users',
    color: '#00d632',
    glyph: 'C',
    features: [
      'Grouped recents — repeats counted, directions separate',
      'Offline-first, encrypted on-device archive',
      'Archive insights by day, week, month and year',
      'No ads, no tracking',
    ],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: CONNEXA_WHATSAPP, audience: 'Early users' },
    repo: 'https://github.com/Connexa-hub/Cairn-downloads',
    download: {
      version: 'v1.6.0',
      url: 'https://github.com/Connexa-hub/Cairn-downloads/releases/download/v1.6.0/cairn-test-v1.6.0.apk',
    },
    syncNote:
      'This section is refreshed from the Cairn downloads repository at every release: pill-tab recents design and the bold C mark stay exact, and the download link moves to the newest verified test build.',
  },
  {
    slug: 'player',
    email: 'lucent@connexahub.dpdns.org',
    name: 'Player · Lucent',
    tagline: 'A cinema in your pocket',
    description:
      'Android video player for phone and TV, built on Media3: wide format support, equalizer, subtitles, mini-player and picture-in-picture, with a seekbar at the true bottom and controls that answer on the first tap.',
    status: 'active',
    live: false,
    audience: 'Movie & video lovers',
    color: '#8b6cff',
    glyph: '▶',
    features: [
      'Phone and Android TV',
      'Equalizer and wide format support',
      'Subtitles, mini-player and picture-in-picture',
      'Media3 engine',
    ],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: CONNEXA_WHATSAPP, audience: 'Builders & early users' },
    repo: 'https://github.com/Connexa-hub/Lucent-downloads',
    download: {
      version: 'v0.203',
      url: 'https://github.com/Connexa-hub/Lucent-downloads/releases/download/v0.203/Lucent-v0.203.apk',
    },
    syncNote:
      'This section is refreshed from the Lucent downloads repository at every release: cinema-dark tokens and player layout stay exact, and the download link moves to the newest verified test build.',
  },
  {
    slug: 'everneed',
    email: 'everneed@connexahub.dpdns.org',
    name: 'Everneed',
    tagline: 'Everything you need, delivered',
    description:
      'Flagship multivendor marketplace where independent sellers run their own storefronts and shoppers buy without stress. Global scope, coming soon — not live for shopping yet.',
    status: 'active',
    live: false,
    audience: 'Independent sellers & shoppers',
    color: '#0f6b4f',
    glyph: 'E',
    features: ['Seller storefronts', 'Shopper app + web portal', 'Admin console', 'Stores near you + deals first'],
    channel: { label: 'Everneed WhatsApp Channel', url: EVERNEED_WHATSAPP, audience: 'Sellers & shoppers' },
    repo: 'https://github.com/Connexa-hub/Everneed',
    syncNote:
      'This section is refreshed from the Everneed repository as the product changes: real logo, real captured screens and exact tokens (brand #0F6B4F, deep #0B3D2E, gold #E3B93E, cream #FAF6EE) stay true to the app, and status stays honest until launch.',
  },
  {
    slug: 'omni',
    email: 'omni@connexahub.dpdns.org',
    name: 'Omni',
    tagline: 'Agents that build with you',
    description:
      'Multi-agent coding workspace — specialist agents plan, generate and review together. Earlier versions reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Builders & developers',
    color: '#00c7b7',
    glyph: 'O',
    features: ['Specialist agents: plan, build, review', 'Editor + terminal in one canvas', 'Omni-Glass dark workspace'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: CONNEXA_WHATSAPP, audience: 'Builders & partners' },
    repo: 'https://github.com/Connexa-hub/Omniv2',
    syncNote:
      'This section is refreshed from the Omni repository as the product changes: Omni-Glass tokens (#0A0A0A, teal #00C7B7) and workspace layout stay exact, and the real logo replaces the typographic mark once the product carries one.',
  },
  {
    slug: 'addis',
    email: 'addis@connexahub.dpdns.org',
    name: 'Addis',
    tagline: 'Digital banking, simply',
    description:
      'Digital banking platform: wallet, transfers, VTU services, QR payments and admin panel. Reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Everyday banking users',
    color: '#1e3a8a',
    glyph: 'A',
    features: ['Wallet & transfers', 'VTU services', 'QR payments', 'Admin panel'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: CONNEXA_WHATSAPP, audience: 'Early users' },
    repo: 'https://github.com/Connexa-hub/Addis-mobile',
    syncNote:
      'This section is refreshed from the Addis-mobile repository as the product changes: real logo and navy/cyan tokens stay exact, and status moves only when banking truly opens.',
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
    color: '#6366f1',
    glyph: '+',
    features: ['Airtime & data', 'TV & electricity', 'Wallet', 'KYC-ready'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: CONNEXA_WHATSAPP, audience: 'Early users' },
    repo: 'https://github.com/Connexa-hub/Add-is',
    syncNote:
      'This section is refreshed from the Add-is repository as the product changes: real app icon and indigo/teal theme stay exact, and status moves only when payments truly open.',
  },
  {
    slug: 'unipay',
    email: 'unipay@connexahub.dpdns.org',
    name: 'Unipay',
    tagline: 'One payment layer',
    description:
      'Early unified-payments library bringing multiple payment providers behind one simple interface. Reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Developers & businesses',
    color: '#c0267a',
    glyph: 'U',
    features: ['Unified provider interface', 'TypeScript packages', 'Developer-first'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: CONNEXA_WHATSAPP, audience: 'Developers' },
    repo: 'https://github.com/Connexa-hub/Unipay',
    syncNote:
      'This section is refreshed from the Unipay repository as the library changes: the code shown is the real public interface, and the package list follows the repository exactly.',
  },
  {
    slug: 'simgateway',
    email: 'simgateway@connexahub.dpdns.org',
    name: 'SimGateway',
    tagline: 'Your SIM, bridged',
    description:
      'Android app turning a phone into a SIM gateway so calls can route through it from another phone. Reviving soon.',
    status: 'reviving',
    live: false,
    audience: 'Power users & small teams',
    color: '#2563eb',
    glyph: 'S',
    features: ['Phone-as-gateway', 'Call bridging', 'Android native'],
    channel: { label: 'Connexa Hub WhatsApp Channel', url: CONNEXA_WHATSAPP, audience: 'Early users' },
    repo: 'https://github.com/Connexa-hub/SimGateway',
    syncNote:
      'This section is refreshed from the SimGateway repository at every stage: real icon and colours stay exact, and the stage label moves only when the product does.',
  },
];

export const productBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

/** Connexa Hub public domain and split contact emails. Each project
 * uses only its own address; never combine projects into one email. */
export const SITE_URL = 'https://connexahub.dpdns.org';
export const contacts = {
  general: 'hello@connexahub.dpdns.org',
  founder: 'isreal@connexahub.dpdns.org',
  partners: 'partners@connexahub.dpdns.org',
  everneedSupport: 'support@connexahub.dpdns.org',
  everneedSellers: 'sellers@connexahub.dpdns.org',
  ungridCity: 'ungridcity@connexahub.dpdns.org',
  akinsoft: 'akinsoft@connexahub.dpdns.org',
};

/** Mother-brand identity — investors, partners, builders. */
export const connexaChannel: Channel = {
  label: 'Connexa Hub Channel',
  url: CONNEXA_WHATSAPP,
  audience: 'Investors, partners & builders',
};

export const socials = [
  { label: 'Connexa Hub YouTube', url: 'https://youtube.com/@ConnexaHub' },
  { label: 'Connexa Hub WhatsApp', url: CONNEXA_WHATSAPP },
  { label: 'Everneed Instagram', url: 'https://instagram.com/everneed.marketplace' },
  { label: 'Everneed Threads', url: 'https://threads.com/@everneed.marketplace' },
  { label: 'Everneed X', url: 'https://x.com/everneedmarket' },
  { label: 'Everneed TikTok', url: 'https://tiktok.com/@everneedstore' },
  { label: 'Everneed Pinterest', url: 'https://pinterest.com/everneedmarketplace' },
  { label: 'Everneed Facebook Group', url: 'https://facebook.com/groups/2034064600594908' },
  { label: 'GitHub', url: 'https://github.com/Connexa-hub' },
];
