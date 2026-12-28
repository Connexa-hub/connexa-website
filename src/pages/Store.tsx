import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { products, type Product } from '../data/products';
import everneedLogo from '../worlds/everneed/logo.svg';
import everneedShot from '../worlds/everneed/real-home.png';
import addisLogo from '../worlds/addis/logo.png';
import addIsIcon from '../worlds/add-is/icon.png';
import simGatewayIcon from '../worlds/simgateway/icon.svg';
import ungridIcon from '../worlds/ungrid/icon.svg';
import cairnIcon from '../worlds/cairn/icon.svg';
import playerIcon from '../worlds/player/icon.png';
import playerShot1 from '../worlds/player/shot-1.webp';
import playerShot2 from '../worlds/player/shot-2.webp';
import playerShot3 from '../worlds/player/shot-3.webp';
import playerShot4 from '../worlds/player/shot-4.webp';

/**
 * Connexa Store — direct installs before any store listing.
 * Play-store layout, honest data: Install exists ONLY where
 * products.ts carries a verified release download. Everything
 * else is coming-soon with a channel join, never a fake button.
 * Real logo assets from the product worlds; typographic mark
 * only where no asset is embedded yet.
 */
const logoBySlug: Record<string, string> = {
  everneed: everneedLogo,
  addis: addisLogo,
  'add-is': addIsIcon,
  simgateway: simGatewayIcon,
  ungrid: ungridIcon,
  cairn: cairnIcon,
  player: playerIcon,
};

const shotsBySlug: Record<string, string[]> = {
  everneed: [everneedShot],
  player: [playerShot1, playerShot2, playerShot3, playerShot4],
};

const categoryBySlug: Record<string, string> = {
  everneed: 'Marketplace',
  ungrid: 'Launcher',
  addis: 'Finance',
  'add-is': 'Finance',
  unipay: 'Finance',
  omni: 'AI',
  player: 'Media',
  buildora: 'Tools',
  boqquote: 'Tools',
  cairn: 'Tools',
  simgateway: 'Tools',
};

const CATEGORIES = ['All', 'Marketplace', 'Launcher', 'Finance', 'Tools', 'AI', 'Media'];

function metaLine(p: Product): string {
  if (p.download) return `${p.download.version} · Test build`;
  if (p.slug === 'everneed') return 'Pre-launch';
  if (p.slug === 'unipay') return 'Developer library';
  return 'Coming soon';
}

function AppIcon({ p, size = 72 }: { p: Product; size?: number }) {
  const logo = logoBySlug[p.slug];
  const style = { width: size, height: size, borderRadius: Math.round(size * 0.24) };
  return logo ? (
    <img className="ps-icon" style={style} src={logo} alt={`${p.name} icon`} />
  ) : (
    <span
      className="ps-icon ps-mark"
      style={{ ...style, background: p.color, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      {p.glyph}
    </span>
  );
}

function InstallButton({ p, big = false }: { p: Product; big?: boolean }) {
  if (p.download) {
    return (
      <a
        className={`ps-install${big ? ' ps-install-big' : ''}`}
        href={p.download.url}
        onClick={(e) => e.stopPropagation()}
      >
        Install
      </a>
    );
  }
  if (p.channel.url) {
    return (
      <a
        className={`ps-notify${big ? ' ps-install-big' : ''}`}
        href={p.channel.url}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
      >
        Notify me
      </a>
    );
  }
  return <span className="ps-notify ps-notify-off">Coming soon</span>;
}

function AppRow({ p, onOpen }: { p: Product; onOpen: (p: Product) => void }) {
  return (
    <article className="ps-row" onClick={() => onOpen(p)} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(p)}>
      <AppIcon p={p} />
      <div className="ps-row-main">
        <h3>{p.name}</h3>
        <p className="ps-dev">Connexa Hub</p>
        <p className="ps-meta">
          <span className="ps-cat">{categoryBySlug[p.slug]}</span>
          <span aria-hidden="true">·</span>
          <span>{metaLine(p)}</span>
          {p.download && <span className="ps-test">Test build — not a store release yet</span>}
        </p>
        <p className="ps-short">{p.tagline}</p>
      </div>
      <InstallButton p={p} />
    </article>
  );
}

function Detail({ p, onClose }: { p: Product; onClose: () => void }) {
  const shots = shotsBySlug[p.slug] ?? [];
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="ps-overlay" onClick={onClose}>
      <div className="ps-sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={p.name}>
        <button className="ps-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="ps-detail-head">
          <AppIcon p={p} size={96} />
          <div>
            <h2>{p.name}</h2>
            <p className="ps-dev">Connexa Hub</p>
            <p className="ps-meta">
              <span className="ps-cat">{categoryBySlug[p.slug]}</span>
              <span aria-hidden="true">·</span>
              <span>{metaLine(p)}</span>
            </p>
          </div>
        </div>

        <div className="ps-detail-actions">
          <InstallButton p={p} big />
          <Link className="ps-ghost" to={`/${p.slug}`}>See inside</Link>
        </div>
        {p.download && (
          <p className="ps-honest">Test build {p.download.version} — direct APK, not a store release yet.</p>
        )}
        {!p.download && p.slug === 'everneed' && (
          <p className="ps-honest">Pre-launch — not live for shopping yet. Join the channel to hear first.</p>
        )}

        {shots.length > 0 && (
          <div className="ps-shots">
            {shots.map((s, i) => (
              <img key={i} src={s} alt={`${p.name} screenshot ${i + 1}`} loading="lazy" />
            ))}
          </div>
        )}

        <h3 className="ps-h">About this app</h3>
        <p className="ps-about">{p.description}</p>
        <ul className="ps-features">
          {p.features.map((f) => <li key={f}>{f}</li>)}
        </ul>

        <h3 className="ps-h">What&apos;s new</h3>
        <p className="ps-about">
          {p.download
            ? `Version ${p.download.version} is the current verified test build. New builds land here first — install over the old one and your data stays.`
            : 'No install yet. The first build will appear here, labelled honestly with its version.'}
        </p>

        <h3 className="ps-h">How to install</h3>
        <ol className="ps-steps">
          <li><strong>Download the APK</strong> — tap Install and let the file finish.</li>
          <li><strong>Allow install from your browser</strong> — Android may ask; allow it for this install.</li>
          <li><strong>Open and install</strong> — the app lives on your home screen like any other.</li>
        </ol>
        <p className="ps-honest">Only download Connexa apps from Connexa Hub.</p>

        {p.channel.url && (
          <a className="ps-channel" href={p.channel.url} target="_blank" rel="noreferrer">
            Join {p.channel.label} →
          </a>
        )}
      </div>
    </div>
  );
}

export default function Store() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState<Product | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (cat !== 'All' && categoryBySlug[p.slug] !== cat) return false;
      if (!q) return true;
      return `${p.name} ${p.tagline} ${categoryBySlug[p.slug]}`.toLowerCase().includes(q);
    });
  }, [query, cat]);

  const installable = visible.filter((p) => p.download);
  const comingSoon = visible.filter((p) => !p.download);
  const everneed = products.find((p) => p.slug === 'everneed')!;

  return (
    <div className="ps">
      <header className="ps-header wrap">
        <div className="ps-title-row">
          <h1>Connexa Store</h1>
          <span className="ps-badge">Direct install</span>
        </div>
        <p className="ps-sub">Connexa apps, straight to your phone — before any store listing.</p>
        <label className="ps-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Search apps"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search apps"
          />
        </label>
        <nav className="ps-chips" aria-label="Categories">
          {CATEGORIES.map((c) => (
            <button key={c} className={cat === c ? 'ps-chip ps-chip-on' : 'ps-chip'}
              onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </nav>
      </header>

      {cat === 'All' && !query && (
        <section className="wrap">
          <article className="ps-featured" onClick={() => setOpen(everneed)} role="button" tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setOpen(everneed)}>
            <div className="ps-featured-copy">
              <p className="eyebrow">Featured · Coming soon</p>
              <h2>Everneed</h2>
              <p>Everything you need, delivered. Independent sellers, one marketplace — global scope.</p>
              <InstallButton p={everneed} big />
            </div>
            <div className="ps-featured-phone">
              <img src={everneedShot} alt="Everneed app — real captured screen" />
            </div>
          </article>
        </section>
      )}

      <main className="wrap">
        {installable.length > 0 && (
          <section>
            <div className="ps-section-head">
              <h2>Ready to install</h2>
              <span>Test builds · direct APK</span>
            </div>
            <div className="ps-list">
              {installable.map((p) => <AppRow key={p.slug} p={p} onOpen={setOpen} />)}
            </div>
          </section>
        )}

        {comingSoon.length > 0 && (
          <section>
            <div className="ps-section-head">
              <h2>Coming soon</h2>
              <span>Get notified on launch</span>
            </div>
            <div className="ps-list ps-list-muted">
              {comingSoon.map((p) => <AppRow key={p.slug} p={p} onOpen={setOpen} />)}
            </div>
          </section>
        )}

        {visible.length === 0 && (
          <p className="ps-empty">No apps match “{query}”. Try another search or category.</p>
        )}

        <section className="ps-how">
          <h2>How direct install works</h2>
          <div className="ps-how-grid">
            <div><strong>1 · Download</strong><p>Tap Install — the verified APK downloads from Connexa Hub.</p></div>
            <div><strong>2 · Allow</strong><p>Android may ask to allow installs from your browser. Allow it once.</p></div>
            <div><strong>3 · Open</strong><p>Install, open, done. Updates install over the old version — data stays.</p></div>
          </div>
          <p className="ps-honest">Stay safe: only download Connexa apps from Connexa Hub. Test builds are labelled test builds — never store releases.</p>
        </section>
      </main>

      {open && <Detail p={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
