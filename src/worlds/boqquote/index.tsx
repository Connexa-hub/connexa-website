import WorldPage from '../../components/WorldPage';
import { productBySlug } from '../../data/products';

export default function BoqquoteWorld() {
  const product = productBySlug('boqquote');
  if (!product) return null;
  return <WorldPage product={product} />;
}
