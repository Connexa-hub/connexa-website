import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import ShareBar from './ShareBar';
import AppIcon from './AppIcon';
import Phone from './Phone';
import ScreenshotCarousel from './ScreenshotCarousel';

/**
 * Fixed pattern for every product world:
 * Hero → Inside the product (faithful screens) → What it does →
 * Status + download → Join that product's own channel → Share.
 * Each world supplies only its screens as children.
 */
export default function WorldPage({ product }: { product: Product; children?: ReactNode }) {
  const { channel } = product;
  return (
    <>
      <section className="world-hero">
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
        </div>
      </section>

      <section id="inside" className="section" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <h2>Inside {product.name}</h2><p>{product.slug === 'everneed' ? 'View freely — this is the real Everneed app running in the phone. Creating or account actions prompt you to get the app or join the waitlist.' : 'Real screenshots, exactly as the app looks — swipe through, tap any shot for full view.'}</p>{product.slug === 'everneed' && <p><Link className="btn btn-gold" to="/everneed/app">Open Everneed web portal / Log in</Link></p>}
          {product.slug === 'everneed'
            ? <div className="v4-single-phone"><Phone p={product} big /></div>
            : <ScreenshotCarousel p={product} />}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>What it does</h2>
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
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Join {product.name}</h2>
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
          <ShareBar title={product.name} />
        </div>
      </section>
    </>
  );
}
