import WorldPage from '../../components/WorldPage';
import LivePreview from '../../preview/LivePreview';
import { productBySlug } from '../../data/products';

export default function PlayerWorld() {
  const product = productBySlug('player');
  if (!product) return null;
  return (
    <WorldPage product={product}>
      <LivePreview p={product} />
    </WorldPage>
  );
}
