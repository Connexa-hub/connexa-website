import type { CSSProperties } from 'react';
import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

/**
 * Faithful UNGRID home screen, rebuilt from the Porcelain Arc identity:
 * porcelain surface, petrol ink, tangerine/mint/gold accents, free-form
 * placement with overlap and rotation, search pill, alphabet knob.
 */
const porcelain = '#f6f1e7';
const petrol = '#07201e';
const tangerine = '#ff7a45';
const mint = '#2ec4b6';
const gold = '#ffc542';

function Tile({ label, bg, style }: { label: string; bg: string; style?: CSSProperties }) {
  return (
    <div style={{ position: 'absolute', textAlign: 'center', ...style }}>
      <div style={{ width: 54, height: 54, borderRadius: 18, background: bg, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.15rem', boxShadow: '0 10px 22px rgba(7,32,30,0.22)', margin: '0 auto' }}>
        {label[0]}
      </div>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, color: petrol, marginTop: 4 }}>{label}</div>
    </div>
  );
}

export default function UngridWorld() {
  const product = productBySlug('ungrid');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: `linear-gradient(165deg, ${porcelain} 0%, #e9f0e8 55%, #dfeee9 100%)`, color: petrol }}>
          <div className="statusbar"><span>9:41</span><span>UNGRID</span></div>
          <div style={{ padding: '14px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
            <div style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1 }}>9:41</div>
            <div style={{ fontSize: '0.82rem', opacity: 0.7 }}>Your phone. Your form.</div>
            </div>
            <svg width="44" height="44" viewBox="0 0 44 44" aria-label="UNGRID arc mark">
              <path d="M8 34 A16 16 0 1 1 36 34" fill="none" stroke={tangerine} strokeWidth="5" strokeLinecap="round" />
              <circle cx="22" cy="34" r="4" fill={tangerine} />
            </svg>
          </div>

          <div style={{ position: 'relative', flex: 1, minHeight: 330 }}>
            <Tile label="Phone" bg={petrol} style={{ left: 26, top: 26 }} />
            <Tile label="Camera" bg={tangerine} style={{ left: 118, top: 58, transform: 'rotate(-6deg)' }} />
            <Tile label="Photos" bg={gold} style={{ right: 30, top: 22, transform: 'rotate(5deg)' }} />
            <Tile label="Buildora" bg="#14213d" style={{ left: 52, top: 138 }} />
            <Tile label="BOQQuote" bg="#1d4d2b" style={{ left: 140, top: 116, transform: 'rotate(4deg)' }} />
            <Tile label="Music" bg="#5b4bc4" style={{ right: 44, top: 150, transform: 'rotate(-4deg)' }} />
            <div style={{ position: 'absolute', left: 26, top: 238, right: 86, background: 'rgba(255,255,255,0.82)', borderRadius: 24, padding: '12px 16px', boxShadow: '0 12px 26px rgba(7,32,30,0.14)' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: tangerine, letterSpacing: '0.08em' }}>WIDGET · ANY APP</div>
              <div style={{ fontWeight: 800 }}>Site report due 4:00 pm</div>
              <div style={{ fontSize: '0.76rem', opacity: 0.7 }}>Placed free-form, sized by hand</div>
            </div>
            <div style={{ position: 'absolute', right: 14, top: 210, width: 44, height: 44, borderRadius: '50%', background: mint, color: petrol, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, boxShadow: '0 10px 22px rgba(7,32,30,0.25)' }}>B</div>
            <div style={{ position: 'absolute', right: 20, top: 262, fontSize: '0.66rem', fontWeight: 800, opacity: 0.55, writingMode: 'vertical-rl' }}>A · B · C · D · E</div>
          </div>

          <div style={{ margin: '0 16px 18px', background: '#fff', borderRadius: 999, padding: '13px 18px', display: 'flex', gap: 10, alignItems: 'center', boxShadow: '0 14px 30px rgba(7,32,30,0.18)', color: '#5c7375' }}>
            <span style={{ width: 18, height: 18, borderRadius: '50%', border: `3px solid ${petrol}`, display: 'inline-block' }} />
            <span>Search apps, contacts, anything</span>
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Faithful screen rebuilt from UNGRID&rsquo;s Porcelain Arc tokens and
        free-form home behaviour. App tiles here are plain placeholders; your
        real apps and the real UNGRID icon appear in the test build above.
      </p>
    </WorldPage>
  );
}
