import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

/**
 * Unipay is a developer library — no app, no logo, no checkout screen
 * exists, so none is invented here. This section shows the real public
 * interface from the repository (packages/unipay-core) and the real
 * package list, exactly as a developer meets them.
 */
const code = `// packages/unipay-core/src/Provider.ts
export interface Provider {
  charge(data: ChargeData): Promise<ChargeResponse>;
  verify(transactionReference: string):
    Promise<VerifyResponse>;
}

export interface ChargeData {
  email: string;
  amount: number;
  name?: string;
  currency?: string;
  paymentDescription?: string;
  redirectUrl?: string;
  cancelUrl?: string;
  paymentMethods?: string[];
  metadata?: Record<string, any>;
  providerOptions?: Record<string, any>;
}`;

const packages = [
  ['unipay-core', 'The one interface every provider speaks'],
  ['unipay-paystack', 'Paystack provider package'],
  ['unipay-flutterwave', 'Flutterwave provider package'],
  ['unipay-monnify', 'Monnify provider package'],
  ['unipay-paypal', 'PayPal provider package'],
  ['unipay-stripe', 'Stripe provider package'],
];

export default function UnipayWorld() {
  const product = productBySlug('unipay');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <div style={{ width: 'min(680px, 94vw)', background: '#0d1117', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 20, overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', gap: 7, padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
            <span key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
          ))}
          <span style={{ marginLeft: 8, fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', fontFamily: 'ui-monospace, monospace' }}>
            unipay-core / Provider.ts
          </span>
        </div>
        <pre style={{ margin: 0, padding: '16px 18px', overflowX: 'auto', fontSize: '0.8rem', lineHeight: 1.65, color: '#e6edf3', fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}>
          {code}
        </pre>
      </div>

      <div style={{ width: 'min(680px, 94vw)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
        {packages.map(([name, body]) => (
          <div key={name} style={{ border: '1px solid var(--line)', borderRadius: 16, padding: '14px 16px', background: 'rgba(244,234,213,0.03)' }}>
            <strong style={{ fontFamily: 'ui-monospace, monospace', fontSize: '0.88rem', color: 'var(--cream)' }}>{name}</strong>
            <p style={{ margin: '4px 0 0', fontSize: '0.84rem' }}>{body}</p>
          </div>
        ))}
      </div>

      <p className="honesty-note">
        Unipay is a TypeScript library, not an app — there is no logo and no
        checkout screen, so none is invented here. Above is the real public
        interface from the repository: one charge/verify contract, many
        providers behind it.
      </p>
    </WorldPage>
  );
}
