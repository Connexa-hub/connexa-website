import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

/**
 * Faithful Lucent player screen, rebuilt from the product direction:
 * cinema-dark surface, violet accent, pill tabs, equalizer, and the
 * seekbar at the true bottom of the screen.
 */
const ink = '#08090c';
const violet = '#8b6cff';
const soft = '#ededf2';

const bars = [38, 62, 48, 80, 56, 92, 44, 70, 52, 84, 40, 66];

export default function PlayerWorld() {
  const product = productBySlug('player');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: ink, color: soft }}>
          <div className="statusbar"><span>9:41</span><span>Lucent</span></div>
          <div style={{ padding: '10px 18px 0', display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontWeight: 900, fontSize: '1.35rem', color: '#fff' }}>Lucent</span>
            <span style={{ fontSize: '0.76rem', color: '#a79fd1' }}>a cinema in your pocket</span>
          </div>

          <div style={{ margin: '14px 16px 0', display: 'flex', gap: 8, fontSize: '0.78rem', fontWeight: 800 }}>
            {['Library', 'Streaming', 'Vault'].map((t, i) => (
              <span key={t} style={{ background: i === 0 ? violet : '#1a1630', color: i === 0 ? '#fff' : '#a79fd1', borderRadius: 999, padding: '8px 14px' }}>{t}</span>
            ))}
          </div>

          <div style={{ margin: '16px 14px 0', borderRadius: 26, overflow: 'hidden', background: 'linear-gradient(150deg,#2a1b5e 0%,#120c2e 55%,#05030d 100%)', padding: '34px 18px 18px', position: 'relative' }}>
            <div style={{ width: 62, height: 62, borderRadius: '50%', background: 'rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
              <span style={{ width: 0, height: 0, borderTop: '11px solid transparent', borderBottom: '11px solid transparent', borderLeft: '18px solid #fff', marginLeft: 5 }} />
            </div>
            <div style={{ textAlign: 'center', marginTop: 16, fontWeight: 800, color: '#fff' }}>Harbor Bay — site walkthrough</div>
            <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#a79fd1' }}>MP4 · 1080p · subtitles on</div>
          </div>

          <div style={{ margin: '16px 16px 0', background: '#151126', borderRadius: 24, padding: '14px 16px' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', color: '#a79fd1' }}>EQUALIZER</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 64, marginTop: 10 }}>
              {bars.map((h, i) => (
                <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 6, background: i % 3 === 0 ? violet : '#3a2f73' }} />
              ))}
            </div>
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ padding: '0 18px 6px', display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: '#a79fd1' }}>
            <span>12:04</span><span>-38:51</span>
          </div>
          <div style={{ height: 5, background: '#241c47', position: 'relative' }}>
            <div style={{ width: '24%', height: '100%', background: violet }} />
            <span style={{ position: 'absolute', left: '24%', top: '50%', transform: 'translate(-50%,-50%)', width: 15, height: 15, borderRadius: '50%', background: '#fff' }} />
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from Lucent&rsquo;s cinema-dark design, pill
        tabs and bottom seekbar. The title shown is a sample; the real player
        is in the test build above.
      </p>
    </WorldPage>
  );
}
