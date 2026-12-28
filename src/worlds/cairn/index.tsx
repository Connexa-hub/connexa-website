import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

export default function CairnWorld() {
  const product = productBySlug('cairn');
  if (!product) return null;
  return <WorldPage product={product} />;
}
