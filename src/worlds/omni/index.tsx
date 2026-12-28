import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

/**
 * Faithful Omni workspace screen, rebuilt from the product's Omni-Glass
 * identity: bg #0A0A0A, panels #0F0F0F / #1A1A1A, teal accent #00C7B7,
 * Inter + JetBrains Mono. The product repository carries no logo yet, so
 * this section says so and uses a product-true typographic mark.
 * Live agent runs need the product server; nothing here pretends to run.
 */
const bg = '#0a0a0a';
const panel = '#0f0f0f';
const panel2 = '#1a1a1a';
const teal = '#00c7b7';
const mono = "'JetBrains Mono', ui-monospace, monospace";

function Agent({ name, role, state }: { name: string; role: string; state: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <span>
        <strong style={{ display: 'block', fontSize: '0.86rem' }}>{name}</strong>
        <span style={{ fontSize: '0.72rem', opacity: 0.6 }}>{role}</span>
      </span>
      <span style={{ fontFamily: mono, fontSize: '0.68rem', color: state === 'done' ? teal : '#f5a524' }}>{state}</span>
    </div>
  );
}

export default function OmniWorld() {
  const product = productBySlug('omni');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: bg, color: '#f2f2f2', fontFamily: 'Inter, system-ui, sans-serif' }}>
          <div className="statusbar"><span>9:41</span><span style={{ fontFamily: mono, color: teal }}>omni</span></div>
          <div style={{ padding: '10px 18px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 38, height: 38, borderRadius: 12, background: panel2, border: `1px solid ${teal}`, color: teal, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700 }}>O</span>
            <span>
              <strong style={{ display: 'block', letterSpacing: '-0.02em' }}>Omni workspace</strong>
              <span style={{ fontSize: '0.74rem', opacity: 0.6 }}>Specialist agents, one canvas</span>
            </span>
          </div>

          <div style={{ margin: '16px 14px 0', background: panel, border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: 16 }}>
            <div style={{ fontFamily: mono, fontSize: '0.68rem', color: teal, letterSpacing: '0.08em' }}>TASK</div>
            <div style={{ fontWeight: 700, margin: '4px 0 6px' }}>Build the checkout screen</div>
            <Agent name="Planner" role="Breaks the work into steps" state="done" />
            <Agent name="Builder" role="Writes the code" state="working" />
            <Agent name="Reviewer" role="Checks the result" state="queued" />
          </div>

          <div style={{ margin: '12px 14px 0', background: panel2, borderRadius: 16, padding: '12px 14px', fontFamily: mono, fontSize: '0.72rem', lineHeight: 1.7 }}>
            <span style={{ color: teal }}>$</span> omni run checkout<br />
            <span style={{ opacity: 0.65 }}>plan ✓ · code … · review —</span>
          </div>

          <div style={{ flex: 1 }} />
          <div style={{ margin: '0 14px 16px', background: panel, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 999, padding: '13px 18px', color: 'rgba(255,255,255,0.55)', fontSize: '0.86rem' }}>
            Describe what to build…
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from Omni&rsquo;s Omni-Glass tokens (#0A0A0A,
        #0F0F0F, teal #00C7B7; Inter + JetBrains Mono). The product has no
        logo in its repository yet, so the mark above is typographic.
        Live agent runs happen in the product workspace, not on this page.
      </p>
    </WorldPage>
  );
}
