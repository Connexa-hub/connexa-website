import type { Product } from '../data/products';
export default function Gate({ p, onClose }: { p: Product; onClose: () => void }) {
  return (
    <div className="gate-overlay" role="dialog" aria-modal="true" aria-label={`Get ${p.name}`}>
      <div className="gate-card">
        <button className="ps-close" onClick={onClose} aria-label="Close">✕</button>
        <h3>You're viewing {p.name}</h3>
        <p>Creating, buying, selling and account actions happen in the full app.
           {p.download ? ' Install the test build to use it fully.' : ' Join the waitlist and you will hear first at launch.'}</p>
        {p.download
          ? <a className="v4-install" href={p.download.url}>Install {p.name} {p.download.version}</a>
          : p.channel.url && <a className="v4-install" href={p.channel.url} target="_blank" rel="noreferrer">Join waitlist — {p.channel.label}</a>}
        <button className="ps-ghost" onClick={onClose}>Keep viewing</button>
      </div>
    </div>
  );
}
