import { useRef, useState } from 'react';
import type { Product } from '../data/products';
import { shotsBySlug } from '../data/shots';
import AppIcon from './AppIcon';

/** Play-Store style screenshots: swipe/scroll strip, arrows, dots,
 *  tap for full view (swipe/arrows/Esc). Real shots only; where
 *  none exist yet, honest emulator-pending card. */
export default function ScreenshotCarousel({ p, compact = false }: { p: Product; compact?: boolean }) {
  const shots = shotsBySlug[p.slug] ?? [];
  const [idx, setIdx] = useState(0);
  const [full, setFull] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    const n = Math.max(0, Math.min(shots.length - 1, i));
    setIdx(n);
    track.current?.children[n]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };
  if (!shots.length) return (
    <div className={`shot-pending${compact ? ' shot-compact' : ''}`}>
      <AppIcon p={p} size={compact ? 44 : 72} />
      <strong>{p.name} screenshots coming</strong>
      <span>Real emulator screenshots are being captured — no fake previews.</span>
    </div>
  );
  return (
    <div className={`shot-wrap${compact ? ' shot-compact' : ''}`} onClick={(e) => e.stopPropagation()}>
      <div className="shot-track" ref={track} onScroll={(e) => {
        const el = e.currentTarget; const w = el.children[0]?.clientWidth || 1;
        setIdx(Math.round(el.scrollLeft / (w + 12)));
      }}>
        {shots.map((s, i) => (
          <button key={i} className="shot-item" onClick={() => setFull(i)} aria-label={`View ${p.name} screenshot ${i + 1} full screen`}>
            <img src={s} alt={`${p.name} — real screenshot ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {shots.length > 1 && <>
        <button className="shot-arrow shot-prev" onClick={() => go(idx - 1)} aria-label="Previous screenshot">‹</button>
        <button className="shot-arrow shot-next" onClick={() => go(idx + 1)} aria-label="Next screenshot">›</button>
        <div className="shot-dots">{shots.map((_, i) => (
          <button key={i} className={i === idx ? 'on' : ''} onClick={() => go(i)} aria-label={`Screenshot ${i + 1}`} />
        ))}</div>
      </>}
      {full !== null && (
        <div className="shot-full" role="dialog" aria-modal="true" aria-label={`${p.name} screenshot ${full + 1}`}
          onClick={() => setFull(null)}
          onTouchStart={(e) => { (e.currentTarget as any)._x = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - ((e.currentTarget as any)._x ?? 0);
            if (dx < -40) setFull(Math.min(shots.length - 1, full + 1));
            if (dx > 40) setFull(Math.max(0, full - 1)); }}>
          <img src={shots[full]} alt={`${p.name} — real screenshot ${full + 1}`} onClick={(e) => e.stopPropagation()} />
          <button className="shot-full-close" onClick={() => setFull(null)} aria-label="Close">✕</button>
          {shots.length > 1 && <>
            <button className="shot-arrow shot-prev" onClick={(e) => { e.stopPropagation(); setFull(Math.max(0, full - 1)); }} aria-label="Previous">‹</button>
            <button className="shot-arrow shot-next" onClick={(e) => { e.stopPropagation(); setFull(Math.min(shots.length - 1, full + 1)); }} aria-label="Next">›</button>
            <span className="shot-count">{full + 1} / {shots.length}</span>
          </>}
        </div>
      )}
    </div>
  );
}
