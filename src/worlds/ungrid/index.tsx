import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

export default function UngridWorld() {
  const product = productBySlug('ungrid');
  if (!product) return null;
  return <WorldPage product={product} />;
}
