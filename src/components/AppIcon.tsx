import type { Product } from '../data/products';
import everneed from '../worlds/everneed/logo.svg';
import addis from '../worlds/addis/logo.png';
import addIs from '../worlds/add-is/icon.png';
import sim from '../worlds/simgateway/icon.svg';
import ungrid from '../worlds/ungrid/icon.svg';
import cairn from '../worlds/cairn/icon.svg';
import player from '../worlds/player/icon.png';
/* Product-true generated marks where repo carries no icon asset yet
   (Buildora B+amber orb, BOQQuote midnight/lime, Omni nodes, Unipay U).
   Replace with real repo icon when exported — labelled in sync notes. */
import buildora from '../assets/icons/buildora.svg';
import boqquote from '../assets/icons/boqquote.svg';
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
