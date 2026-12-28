import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

export default function BuildoraWorld() {
  const product = productBySlug('buildora');
  if (!product) return null;
  return <WorldPage product={product} />;
}
