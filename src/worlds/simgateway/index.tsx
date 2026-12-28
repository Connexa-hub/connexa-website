import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';
import icon from './icon.svg';

/**
 * Faithful SimGateway screen, rebuilt from the product's own colours:
 * dark #0B1020, blue #2563EB, bg #F4F6FB, green #15803D, amber #FBBF24.
 * Real launcher icon from the repository. Honest stage: early build,
 * final interface still in progress, needs two phones and a SIM.
 */
const blue = '#2563eb';

function Mode({ title, body, active }: { title: string; body: string; active?: boolean }) {
  return (
    <div style={{ background: '#fff', border: active ? `2px solid ${blue}` : '2px solid transparent', borderRadius: 20, padding: 16, boxShadow: '0 8px 22px rgba(11,16,32,0.07)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>{title}</strong>
        {active && <span style={{ background: '#e8f7ee', color: '#15803d', borderRadius: 999, padding: '3px 10px', fontSize: '0.72rem', fontWeight: 800 }}>This phone</span>}
      </div>
      <p style={{ margin: '5px 0 0', fontSize: '0.84rem', color: '#5b6474' }}>{body}</p>
    </div>
  );
}

export default function SimGatewayWorld() {
  const product = productBySlug('simgateway');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: '#f4f6fb', color: '#0b1020' }}>
          <div className="statusbar"><span>9:41</span><span>SimGateway</span></div>
          <div style={{ padding: '10px 18px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src={icon} alt="SimGateway icon" width={44} height={44} style={{ borderRadius: 12 }} />
            <span>
              <strong style={{ display: 'block', letterSpacing: '-0.02em' }}>SimGateway</strong>
              <span style={{ fontSize: '0.74rem', color: '#5b6474' }}>Your SIM, bridged</span>
            </span>
          </div>

          <div style={{ margin: '16px 14px 0', background: '#0b1020', color: '#fff', borderRadius: 24, padding: 18 }}>
            <div style={{ fontSize: '0.74rem', color: '#b9ccff' }}>Gateway status</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, margin: '4px 0' }}>Waiting for a second phone</div>
            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>
              Discovery runs on your local network; calls route through this
              phone&rsquo;s SIM.
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10, margin: '14px 14px 0' }}>
            <Mode title="Provider" body="This phone holds the SIM and takes the calls." active />
            <Mode title="Client" body="The other phone dials through the gateway." />
          </div>

          <div style={{ margin: '14px 14px 0', background: '#fff8e6', border: '1px solid #fbbf24', borderRadius: 18, padding: '12px 14px', fontSize: '0.82rem', color: '#7a5200' }}>
            Early stage build — the final interface is still being finished.
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ margin: '0 14px 16px', background: blue, color: '#fff', borderRadius: 999, padding: '14px 18px', textAlign: 'center', fontWeight: 800 }}>
            Start gateway
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from SimGateway colours (#0B1020, blue
        #2563EB) with the real launcher icon. Early stage, honestly
        labelled: it needs two phones and a SIM, and the final interface
        is not done yet.
      </p>
    </WorldPage>
  );
}
