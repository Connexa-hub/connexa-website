import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';
import logo from './logo.png';

/**
 * Faithful Addis home screen, rebuilt from the product's own tokens:
 * navy #1e3a8a, cyan #0891b2, green #059669, bg #f8fafc, slate #64748b.
 * Real logo from the Addis-mobile repository. Wallet figures are shown
 * masked — no invented balances, and banking is not live yet.
 */
const navy = '#1e3a8a';
const cyan = '#0891b2';

function Action({ label }: { label: string }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ width: 52, height: 52, borderRadius: 18, background: '#e0f2fe', color: navy, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, margin: '0 auto' }}>
        {label[0]}
      </div>
      <div style={{ fontSize: '0.7rem', fontWeight: 700, marginTop: 5 }}>{label}</div>
    </div>
  );
}

export default function AddisWorld() {
  const product = productBySlug('addis');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: '#f8fafc', color: '#0f172a' }}>
          <div className="statusbar"><span>9:41</span><span>Addis</span></div>
          <div style={{ padding: '10px 18px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src={logo} alt="Addis logo" width={44} height={44} style={{ borderRadius: 12, objectFit: 'cover' }} />
            <span>
              <strong style={{ display: 'block', letterSpacing: '-0.02em' }}>Addis</strong>
              <span style={{ fontSize: '0.74rem', color: '#64748b' }}>Digital banking, simply</span>
            </span>
          </div>

          <div style={{ margin: '16px 14px 0', background: `linear-gradient(135deg, ${navy}, ${cyan})`, color: '#fff', borderRadius: 24, padding: 18 }}>
            <div style={{ fontSize: '0.74rem', opacity: 0.85 }}>Wallet balance</div>
            <div style={{ fontSize: '1.7rem', fontWeight: 800, letterSpacing: '0.06em' }}>••••••</div>
            <div style={{ fontSize: '0.74rem', opacity: 0.85 }}>Hidden until you sign in</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, margin: '18px 14px 0' }}>
            <Action label="Transfer" />
            <Action label="Airtime" />
            <Action label="Data" />
            <Action label="QR pay" />
          </div>

          <div style={{ margin: '18px 14px 0', background: '#fff', borderRadius: 20, padding: 16, boxShadow: '0 8px 24px rgba(30,58,138,0.08)' }}>
            <strong style={{ fontSize: '0.92rem' }}>Services</strong>
            {['Wallet & transfers', 'VTU services', 'QR payments'].map((s) => (
              <div key={s} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid #eef2f7', fontSize: '0.86rem' }}>
                <span>{s}</span><span style={{ color: '#059669', fontWeight: 700 }}>›</span>
              </div>
            ))}
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ margin: '0 14px 16px', background: '#fff', borderRadius: 28, padding: '12px 8px', display: 'flex', justifyContent: 'space-around', boxShadow: '0 10px 26px rgba(30,58,138,0.12)', fontSize: '0.68rem', fontWeight: 700 }}>
            <span style={{ color: navy }}>Home</span>
            <span style={{ opacity: 0.5 }}>Payments</span>
            <span style={{ opacity: 0.5 }}>Services</span>
            <span style={{ opacity: 0.5 }}>Profile</span>
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from Addis tokens (navy #1e3a8a, cyan
        #0891b2) with the real product logo. Balances stay masked here —
        banking is not live yet, and no figures are invented.
      </p>
    </WorldPage>
  );
}
