import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';
import logo from './logo.svg';
import realHome from './real-home.png';

/**
 * Everneed, shown as it really is: the phone holds a real capture of the
 * product's own onboarding screen, and the identity uses the product's
 * real logo and tokens — brand #0F6B4F, deep #0B3D2E, gold #E3B93E,
 * cream #FAF6EE, Fraunces display type. Pre-launch staging: shopping is
 * not live yet, and the screen says so itself.
 */
export default function EverneedWorld() {
  const product = productBySlug('everneed');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div className="phone">
        <div className="phone-screen" style={{ background: '#faf6ee', minHeight: 0 }}>
          <img
            src={realHome}
            alt="Everneed onboarding screen, captured from the real product"
            style={{ width: '100%', display: 'block' }}
          />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 6 }}>
        <img src={logo} alt="Everneed logo" width={52} height={52} style={{ borderRadius: 14 }} />
        <div>
          <div style={{ fontWeight: 800, color: 'var(--cream)' }}>One marketplace. Countless stores.</div>
          <div style={{ fontSize: '0.88rem' }}>
            Independent sellers run their own storefronts; shoppers buy from
            stores near and far, in one app.
          </div>
        </div>
      </div>
      <p className="honesty-note">
        Real capture from the Everneed product on staging — test data only,
        shopping is not live yet. Brand #0F6B4F, deep #0B3D2E, gold #E3B93E,
        cream #FAF6EE; Fraunces, Bricolage Grotesque and Figtree, as bundled
        in the product.
      </p>
    </WorldPage>
  );
}
