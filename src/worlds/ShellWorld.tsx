import WorldPage from '../components/WorldPage';
import { productBySlug } from '../data/products';

/**
 * Honest shell for a product whose real screens are still being prepared
 * from its own repository. No simulated screens are shown here: the
 * section states plainly that the faithful screens are on their way.
 */
export default function ShellWorld({ slug }: { slug: string }) {
  const product = productBySlug(slug);
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <span
        aria-hidden="true"
        style={{
          width: 84, height: 84, borderRadius: 26, background: product.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem', fontWeight: 800, color: '#fff',
        }}
      >
        {product.glyph}
      </span>
      <p className="honesty-note">
        The real {product.name} screens are being prepared from the product
        repository and will appear here exactly as they look in the product.
        Until then, this section shows no simulation and claims nothing live.
      </p>
    </WorldPage>
  );
}
