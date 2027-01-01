import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import ShareBar from './ShareBar';
import AppIcon from './AppIcon';
import Phone from './Phone';
import ScreenshotCarousel from './ScreenshotCarousel';

/**
 * One clean app page (owner direction, 28 Dec 2026): head, See inside,
 * what it does, download and join — all in a single section, no second
 * screen/section below. Everneed alone shows the full real app in the
 * phone and routes See inside to its web portal; every other app shows
 * Play-Store-style real screenshots (swipe, tap for full view).
 */
export default function WorldPage({ product }: { product: Product; children?: ReactNode }) {
  const { channel } = product;
  const isEverneed = product.slug === 'everneed';
  return (
    <section className="world-hero" id="inside">
      <div className="world-glow" style={{ background: product.color }} />
      <div className="wrap" style={{ position: 'relative' }}>
        <p className="eyebrow">Connexa Universe · {product.audience}</p>
        <div className="v4-world-head"><AppIcon p={product} size={92} /><h1>{product.name}</h1></div>
        <p style={{ fontSize: '1.25rem', color: 'var(--cream)' }}>{product.tagline}</p>
        <span className={`badge ${product.status === 'active' ? 'badge-active' : 'badge-reviving'}`}>
          {product.live
            ? 'Live'
            : product.status === 'active'
              ? 'Building now · coming soon — not live yet'
              : 'Reviving soon — not live yet'}
        </span>
        {product.download && (
          <div className="download-row">
            <a className="btn btn-gold" href={product.download.url}>
              Download test build {product.download.version} (APK)
            </a>
            <span style={{ fontSize: '0.88rem', color: 'var(--cream-dim)' }}>
              Android test build, direct download. Not a store release yet.
            </span>
          </div>
        )}

        <h2 style={{ marginTop: 36 }}>Inside {product.name}</h2>
        <p>{isEverneed
          ? 'View freely — this is the real Everneed app preview in the phone, staging test data only. Shopping is not live yet; creating or account actions prompt you to join the waitlist.'
          : 'Real screenshots, exactly as the app looks — swipe through, tap any shot for full view.'}</p>
        {isEverneed && <p><Link className="btn btn-gold" to="/everneed/app">Everneed web portal (pre-launch) / Log in or join waitlist</Link></p>}
        {isEverneed
          ? <div className="v4-single-phone"><Phone p={product} big /></div>
          : <ScreenshotCarousel p={product} />}

        <h2 style={{ marginTop: 36 }}>What it does</h2>
        <p style={{ maxWidth: 720 }}>{product.description}</p>
        <ul className="feature-list">
          {product.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
        {product.repo && (
          <p><a href={product.repo} target="_blank" rel="noreferrer">View on GitHub ↗</a></p>
        )}
        {product.syncNote && (
          <div className="sync-note">
            <p className="eyebrow">Staying in sync</p>
            <p style={{ margin: 0 }}>{product.syncNote}</p>
          </div>
        )}

        <h2 style={{ marginTop: 36 }}>Join {product.name}</h2>
        <p>{channel.audience} get their own channel — no mixing audiences.</p>
        {channel.url ? (
          <a className="btn btn-gold" href={channel.url} target="_blank" rel="noreferrer">
            Join {channel.label}
          </a>
        ) : (
          <>
            <span className="btn" aria-disabled="true">{channel.label} — opening soon</span>{' '}
            <Link className="btn" to="/join">Join the waitlist</Link>
          </>
        )}
        {product.email && (
          <p>Contact {product.name}: <a href={`mailto:${product.email}`}>{product.email}</a></p>
        )}
        <ShareBar title={product.name} />
      </div>
    </section>
  );
}
