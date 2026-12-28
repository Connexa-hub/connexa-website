import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';
import icon from './icon.png';

/**
 * Faithful Add-is home screen, rebuilt from the product theme:
 * indigo #6366f1 (dark #4f46e5), teal #14b8a6, success #28a745.
 * Real app icon from the Add-is repository. Wallet stays masked;
 * bill payment is not live yet.
 */
const indigo = '#6366f1';
const indigoDark = '#4f46e5';
const teal = '#14b8a6';

function Service({ label }: { label: string }) {
  return (
    <div style={{ background: '#fff', borderRadius: 18, padding: '14px 12px', boxShadow: '0 8px 22px rgba(79,70,229,0.08)', textAlign: 'center' }}>
      <div style={{ width: 44, height: 44, borderRadius: 14, background: '#eef2ff', color: indigoDark, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, margin: '0 auto' }}>
        {label[0]}
      </div>
      <div style={{ fontSize: '0.74rem', fontWeight: 700, marginTop: 6 }}>{label}</div>
    </div>
  );
}

export default function AddIsWorld() {
  const product = productBySlug('add-is');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: '#f6f7fb', color: '#17172b' }}>
          <div className="statusbar"><span>9:41</span><span>Add-is</span></div>
          <div style={{ padding: '10px 18px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src={icon} alt="Add-is app icon" width={44} height={44} style={{ borderRadius: 12, objectFit: 'cover' }} />
            <span>
              <strong style={{ display: 'block', letterSpacing: '-0.02em' }}>Add-is</strong>
              <span style={{ fontSize: '0.74rem', color: '#6b7280' }}>Bills paid in seconds</span>
            </span>
          </div>

          <div style={{ margin: '16px 14px 0', background: `linear-gradient(135deg, ${indigo}, ${teal})`, color: '#fff', borderRadius: 24, padding: 18 }}>
            <div style={{ fontSize: '0.74rem', opacity: 0.9 }}>Wallet</div>
            <div style={{ fontSize: '1.7rem', fontWeight: 800, letterSpacing: '0.06em' }}>••••••</div>
            <div style={{ fontSize: '0.74rem', opacity: 0.9 }}>Fund once, pay everything</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, margin: '16px 14px 0' }}>
            <Service label="Airtime" />
            <Service label="Data" />
            <Service label="Electricity" />
            <Service label="TV" />
            <Service label="Education" />
            <Service label="Insurance" />
          </div>

          <div style={{ margin: '16px 14px 0', background: '#fff', borderRadius: 20, padding: 16, boxShadow: '0 8px 22px rgba(79,70,229,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '0.92rem' }}>KYC</strong>
              <span style={{ background: '#e6f7f4', color: '#0f766e', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 800 }}>Ready</span>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: '#6b7280' }}>
              Verify once, higher limits everywhere.
            </p>
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ margin: '0 14px 16px', background: '#fff', borderRadius: 28, padding: '12px 8px', display: 'flex', justifyContent: 'space-around', boxShadow: '0 10px 26px rgba(79,70,229,0.12)', fontSize: '0.68rem', fontWeight: 700 }}>
            <span style={{ color: indigoDark }}>Home</span>
            <span style={{ opacity: 0.5 }}>Wallet</span>
            <span style={{ opacity: 0.5 }}>History</span>
            <span style={{ opacity: 0.5 }}>Profile</span>
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from the Add-is theme (indigo #6366f1, teal
        #14b8a6) with the real app icon. The wallet stays masked here —
        payments are not live yet, and no figures are invented.
      </p>
    </WorldPage>
  );
}
