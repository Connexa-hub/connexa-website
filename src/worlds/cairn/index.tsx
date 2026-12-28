import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

/**
 * Faithful Cairn recents screen, rebuilt from the product direction:
 * fluid pill tabs (Recents | Contacts), grouped call history with repeat
 * counts, directions never mixed, bold C mark holding a handset.
 */
const ink = '#0a0a0a';
const panel = '#161616';
const green = '#00d632';
const soft = '#e7f2e8';

function Call({ name, detail, count, tone }: { name: string; detail: string; count?: number; tone: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: '1px solid rgba(231,242,232,0.08)' }}>
      <span style={{ width: 44, height: 44, borderRadius: '50%', background: panel, border: `2px solid ${tone}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: tone }}>
        {name[0]}
      </span>
      <span style={{ flex: 1 }}>
        <strong style={{ color: '#fff' }}>{name}{count ? ` (${count})` : ''}</strong>
        <br /><small style={{ color: '#93a897' }}>{detail}</small>
      </span>
      <span style={{ color: tone, fontWeight: 800, fontSize: '0.78rem' }}>Call</span>
    </div>
  );
}

export default function CairnWorld() {
  const product = productBySlug('cairn');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: ink, color: soft }}>
          <div className="statusbar"><span>9:41</span><span>Cairn</span></div>
          <div style={{ padding: '12px 18px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '1.9rem', fontWeight: 900, color: green, lineHeight: 1 }}>C</span>
            <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#fff' }}>Cairn</span>
            <span style={{ marginLeft: 'auto', fontSize: '0.7rem', fontWeight: 800, color: green, border: `1px solid ${green}`, borderRadius: 999, padding: '3px 9px' }}>ON DEVICE</span>
          </div>

          <div style={{ margin: '16px 16px 0', background: panel, borderRadius: 999, padding: 5, display: 'flex' }}>
            <span style={{ flex: 1, textAlign: 'center', background: green, color: '#06230f', borderRadius: 999, padding: '9px 0', fontWeight: 800 }}>Recents</span>
            <span style={{ flex: 1, textAlign: 'center', padding: '9px 0', fontWeight: 700, color: '#93a897' }}>Contacts</span>
          </div>

          <div style={{ padding: '14px 18px 0' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', color: '#93a897' }}>TODAY</div>
            <Call name="Architect" detail="Incoming · 8:42 am · 6 min" count={3} tone={green} />
            <Call name="Site foreman" detail="Outgoing · 7:15 am · SIM 1" tone="#7dd3fc" />
            <Call name="Unknown number" detail="Missed · yesterday · tap to save" tone="#f87171" />
            <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', color: '#93a897', marginTop: 14 }}>ARCHIVE</div>
            <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: '#93a897' }}>
              Every call kept on your phone — day, week, month and year
              insights, encrypted, with optional backup. No ads, no tracking.
            </p>
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ margin: '0 16px 18px', background: panel, borderRadius: 999, padding: '13px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#93a897' }}>Pull up for dialpad</span>
            <span style={{ background: green, color: '#06230f', borderRadius: 999, padding: '6px 14px', fontWeight: 800 }}>Dial</span>
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from Cairn&rsquo;s pill-tab, grouped-recents
        design. Names shown are sample entries; the real app and icon are in
        the test build above.
      </p>
    </WorldPage>
  );
}
