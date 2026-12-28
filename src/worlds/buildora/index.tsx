import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

/**
 * Faithful Buildora home screen, rebuilt from the product's locked design:
 * warm ivory, navy and amber-orange, radius 28/32, Home in the centre of
 * the bottom bar, floating + for creating. Mark: bold B with amber orb,
 * as in the product icon.
 */
const navy = '#14213d';
const amber = '#ff8a1e';
const ivory = '#fbf7f0';
const peach = '#ffe7c2';

function Stage({ label, state }: { label: string; state: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid #eee3d2' }}>
      <span style={{ fontWeight: 600 }}>{label}</span>
      <span style={{ color: state === 'Approved' ? '#15803d' : '#b45309', fontWeight: 700, fontSize: '0.78rem' }}>{state}</span>
    </div>
  );
}

export default function BuildoraWorld() {
  const product = productBySlug('buildora');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: ivory, color: navy }}>
          <div className="statusbar"><span>9:41</span><span>Buildora</span></div>
          <div style={{ padding: '10px 18px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ position: 'relative', fontSize: '1.7rem', fontWeight: 900, lineHeight: 1 }}>
              B<span style={{ position: 'absolute', right: -9, top: 2, width: 9, height: 9, borderRadius: '50%', background: amber }} />
            </span>
            <span style={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.02em' }}>buildora</span>
          </div>
          <p style={{ padding: '2px 18px 0', margin: 0, fontSize: '0.82rem', color: '#6b7280' }}>
            Watch it rise. Trust every stage.
          </p>

          <div style={{ margin: '16px 14px 0', background: '#fff', borderRadius: 28, padding: 16, boxShadow: '0 10px 28px rgba(22,35,63,0.10)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>Harbor Bay duplex</strong>
              <span style={{ background: peach, color: '#9a3412', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 800 }}>Blockwork</span>
            </div>
            <div style={{ height: 8, borderRadius: 999, background: '#f1e7d6', margin: '12px 0 4px' }}>
              <div style={{ width: '46%', height: '100%', borderRadius: 999, background: amber }} />
            </div>
            <Stage label="Foundation" state="Approved" />
            <Stage label="Blockwork — course 9 of 16" state="On site" />
            <Stage label="Lintel &amp; ring beam" state="Next" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, margin: '12px 14px 0' }}>
            <div style={{ background: navy, color: ivory, borderRadius: 24, padding: 14 }}>
              <div style={{ fontSize: '0.72rem', opacity: 0.75 }}>Blocks so far</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>3,842</div>
              <div style={{ fontSize: '0.72rem', opacity: 0.75 }}>from the plan, live</div>
            </div>
            <div style={{ background: peach, borderRadius: 24, padding: 14 }}>
              <div style={{ fontSize: '0.72rem', color: '#9a3412' }}>Site report</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800 }}>Today, 8:12</div>
              <div style={{ fontSize: '0.72rem', color: '#9a3412' }}>photos + notes</div>
            </div>
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ position: 'relative', margin: '0 14px 16px', background: '#fff', borderRadius: 32, padding: '12px 8px', display: 'flex', justifyContent: 'space-around', boxShadow: '0 10px 28px rgba(22,35,63,0.12)', fontSize: '0.68rem', fontWeight: 700 }}>
            <span style={{ opacity: 0.55 }}>Plan</span>
            <span style={{ opacity: 0.55 }}>Messages</span>
            <span style={{ color: amber }}>Home</span>
            <span style={{ opacity: 0.55 }}>Alerts</span>
            <span style={{ opacity: 0.55 }}>Profile</span>
            <span style={{ position: 'absolute', right: 14, top: -58, width: 46, height: 46, borderRadius: '50%', background: amber, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', boxShadow: '0 12px 24px rgba(245,158,11,0.45)' }}>+</span>
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from Buildora&rsquo;s locked design tokens
        (warm ivory, navy, amber-orange). The real icon and full app are in
        the test build above.
      </p>
    </WorldPage>
  );
}
