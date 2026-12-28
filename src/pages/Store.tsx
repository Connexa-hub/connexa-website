import { Link } from 'react-router-dom';
import { products, type Product } from '../data/products';
import everneedLogo from '../worlds/everneed/logo.svg';
import addisLogo from '../worlds/addis/logo.png';
import addIsIcon from '../worlds/add-is/icon.png';
import simGatewayIcon from '../worlds/simgateway/icon.svg';

/**
 * Connexa Store — direct installs before any store listing.
 * Install buttons exist ONLY where products.ts carries a verified
 * release download. Everything else is honest coming-soon with a
 * channel join, never a fake button. Real logo assets are reused
 * from the product worlds; where no asset is embedded yet, the
 * product-true typographic mark stands in and says so by design.
 */
const logoBySlug: Record<string, string> = {
  everneed: everneedLogo,
  addis: addisLogo,
  'add-is': addIsIcon,
  simgateway: simGatewayIcon,
};

function statusLabel(p: Product): string {
  if (p.download) return `Test build ${p.download.version} · not a store release yet`;
  if (p.slug === 'everneed') return 'Pre-launch · coming soon';
  if (p.slug === 'unipay') return 'Developer library · no phone install';
  return 'Reviving soon · no install yet';
}

function StoreCard({ p }: { p: Product }) {
  const logo = logoBySlug[p.slug];
  return (
    <article className="store-card">
      <div className="store-card-head">
        {logo ? (
          <img className="store-logo" src={logo} alt={`${p.name} logo`} width={64} height={64} />
        ) : (
          <span className="store-logo store-mark" style={{ background: p.color }} aria-hidden="true">
            {p.glyph}
          </span>
        )}
        <div>
          <h3>{p.name}</h3>
          <p className="store-tagline">{p.tagline}</p>
        </div>
      </div>
      <p className="store-desc">{p.description}</p>
      <p>
        <span className={`badge ${p.download ? 'badge-active' : 'badge-reviving'}`}>
          {statusLabel(p)}
        </span>
      </p>
      <div className="store-actions">
        {p.download ? (
          <a className="btn btn-gold" href={p.download.url}>
            Install {p.download.version} (APK)
          </a>
        ) : p.channel.url ? (
          <a className="btn" href={p.channel.url} target="_blank" rel="noreferrer">
            Coming soon — join channel
          </a>
        ) : (
          <span className="btn" aria-disabled="true">Coming soon</span>
        )}
        <Link className="btn" to={`/${p.slug}`}>See inside</Link>
      </div>
    </article>
  );
}

export default function Store() {
  const installable = products.filter((p) => p.download);
  const comingSoon = products.filter((p) => !p.download);
  return (
    <>
      <section className="world-hero">
        <div className="world-glow" style={{ background: '#d4a94e' }} />
        <div className="wrap" style={{ position: 'relative' }}>
          <p className="eyebrow">Connexa Store · direct install</p>
          <h1>Install Connexa apps, straight to your phone</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--cream)', maxWidth: 720 }}>
            No waiting for a store listing. Verified test builds install
            directly from here — honest status on every app, and nothing
            offered for download before it truly exists.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <h2>Ready to install</h2>
          <p>Android test builds, direct APK download. Labelled test builds — not store releases yet.</p>
          <div className="store-grid">
            {installable.map((p) => <StoreCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Coming soon</h2>
          <p>Still being built or reviving. Join the product channel and hear first when installs open.</p>
          <div className="store-grid">
            {comingSoon.map((p) => <StoreCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>How to install</h2>
          <ol className="store-steps">
            <li><strong>Download the APK</strong> — tap Install on the app above and let the file finish downloading.</li>
            <li><strong>Allow install from your browser</strong> — open the downloaded file; Android may ask to allow installs from this browser. Allow it for this install.</li>
            <li><strong>Open and install</strong> — tap Install, then Open. The app now lives on your home screen like any other.</li>
          </ol>
          <div className="sync-note">
            <p className="eyebrow">Updates</p>
            <p style={{ margin: 0 }}>
              New test builds land here first. When a newer version shows on
              this page, download it and install over the old one — your app
              data stays. Version labels on every card tell you exactly what
              you are getting.
            </p>
          </div>
          <div className="sync-note">
            <p className="eyebrow">Stay safe</p>
            <p style={{ margin: 0 }}>
              Only download Connexa apps from Connexa Hub. If an APK claiming
              to be a Connexa product comes from anywhere else, do not install
              it — come back here for the verified build.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
