import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

export default function PlayerWorld() {
  const product = productBySlug('player');
  if (!product) return null;
  return <WorldPage product={product} />;
}
