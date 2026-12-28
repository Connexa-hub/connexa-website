import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import ShareBar from './ShareBar';

/**
 * FIXED PATTERN for every product world:
 * Hero → Try it live (simulation, no download) → What it does →
 * Status → Join that product's own channel → Share.
 * Each world supplies only its simulation as children.
 */
export default function WorldPage({ product, children }: { product: Product; children: ReactNode }) {
  const { channel } = product;
  return (
    <>
      <section className="world-hero">
        <div className="world-glow" style={{ background: product.color }} />
        <div className="wrap" style={{ position: 'relative' }}>
          <p className="eyebrow">Connexa Universe · {product.audience}</p>
          <h1>{product.glyph} {product.name}</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--cream)' }}>{product.tagline}</p>
          <span className={`badge ${product.status === 'active' ? 'badge-active' : 'badge-reviving'}`}>
            {product.live ? 'Live' : product.status === 'active' ? 'Building now · coming soon' : 'Reviving soon'}
          </span>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <h2>Try it live — no download</h2>
          <p>A playable glimpse of how {product.name} will feel. This is a simulation, not the released product.</p>
          <div className="try-live">{children}</div>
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
