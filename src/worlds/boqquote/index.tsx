import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

/**
 * Faithful BOQQuote screen, rebuilt from the product identity:
 * midnight near-black green with signal-lime, living-sky header,
 * estimate rows with a clear total. Works offline.
 */
const midnight = '#07130d';
const panel = '#0d2a1a';
const lime = '#b6f34c';
const soft = '#f2f7e8';

function Row({ item, qty, amount }: { item: string; qty: string; amount: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '10px 0', borderBottom: '1px solid rgba(182,243,76,0.14)' }}>
      <span>{item}<br /><small style={{ color: '#8fae94' }}>{qty}</small></span>
      <strong style={{ color: lime }}>{amount}</strong>
    </div>
  );
}

export default function BoqquoteWorld() {
  const product = productBySlug('boqquote');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: midnight, color: soft }}>
          <div style={{ background: 'linear-gradient(180deg,#123524 0%,#0a2417 55%,#07130d 100%)', paddingBottom: 14, position: 'relative', overflow: 'hidden' }}>
            <div className="statusbar"><span>9:41</span><span>BOQQuote</span></div>
            <div style={{ position: 'absolute', right: 34, top: 34, width: 44, height: 44, borderRadius: '50%', background: 'radial-gradient(circle at 40% 40%, #fff7cc, #ffd94d 70%)', boxShadow: '0 0 34px rgba(255,217,77,0.75)' }} />
            <div style={{ padding: '16px 18px 0' }}>
              <div style={{ fontSize: '0.78rem', color: '#9fc4a8' }}>Good morning</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff' }}>What are we<br />pricing today?</div>
            </div>
          </div>

          <div style={{ margin: '4px 14px 0', background: panel, border: '1px solid rgba(182,243,76,0.22)', borderRadius: 24, padding: '6px 16px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10 }}>
              <strong style={{ color: '#fff' }}>Plastering estimate</strong>
              <span style={{ background: lime, color: '#142b05', borderRadius: 999, padding: '3px 10px', fontSize: '0.7rem', fontWeight: 800 }}>OFFLINE</span>
            </div>
            <Row item="Cement" qty="149 bags" amount="₦1,117,500" />
            <Row item="Sharp sand" qty="52.17 tonnes" amount="₦626,040" />
            <Row item="Labour" qty="walls + parapet" amount="₦1,248,000" />
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12 }}>
              <span style={{ color: '#9fc4a8' }}>Total</span>
              <strong style={{ fontSize: '1.15rem', color: '#fff' }}>₦2,991,540</strong>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, margin: '12px 14px 0', textAlign: 'center', fontSize: '0.74rem', fontWeight: 700 }}>
            {['Estimate', 'Invoice', 'Reminders'].map((t, i) => (
              <div key={t} style={{ background: i === 0 ? lime : panel, color: i === 0 ? '#142b05' : soft, borderRadius: 18, padding: '12px 4px' }}>{t}</div>
            ))}
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ margin: '0 14px 16px', background: panel, borderRadius: 999, padding: '12px 18px', display: 'flex', justifyContent: 'space-between', color: '#8fae94' }}>
            <span>Ask, capture, or price anything…</span>
            <span style={{ color: lime, fontWeight: 800 }}>Send</span>
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from BOQQuote&rsquo;s midnight-and-lime identity
        and living-sky header. Figures shown are a sample estimate; the real
        app and icon are in the test build above.
      </p>
    </WorldPage>
  );
}
