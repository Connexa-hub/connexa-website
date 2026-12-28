import type { Product } from '../data/products';
import everneed from '../worlds/everneed/logo.svg';
import addis from '../worlds/addis/logo.png';
import addIs from '../worlds/add-is/icon.png';
import sim from '../worlds/simgateway/icon.svg';
import ungrid from '../worlds/ungrid/icon.svg';
import cairn from '../worlds/cairn/icon.svg';
import player from '../worlds/player/icon.png';
/* Real exported app icons for Buildora/BOQQuote/UNGRID/Cairn/Lucent.
   Omni/Unipay marks remain product-true until their repos export icons. */
import buildora from '../worlds/buildora/icon.svg';
import boqquote from '../worlds/boqquote/icon.svg';
import omni from '../assets/icons/omni.svg';
import unipay from '../assets/icons/unipay.svg';

export const iconBySlug: Record<string, string> = {
  everneed, addis, 'add-is': addIs, simgateway: sim, ungrid, cairn, player,
  buildora, boqquote, omni, unipay,
};

export default function AppIcon({ p, size = 64 }: { p: Product; size?: number }) {
  return (
    <img className="app-icon" src={iconBySlug[p.slug]} alt={`${p.name} icon`}
      width={size} height={size}
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.26) }} />
  );
}
