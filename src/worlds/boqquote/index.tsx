import WorldPage from '../../components/WorldPage';
import LivePreview from '../../preview/LivePreview';
import { productBySlug } from '../../data/products';

export default function BoqquoteWorld() {
  const product = productBySlug('boqquote');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <LivePreview p={product} />
    </WorldPage>
  );
}
