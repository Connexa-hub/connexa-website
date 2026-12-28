import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import AppIcon from './AppIcon';
import Gate from './Gate';
import everneedShot from '../worlds/everneed/real-home.png';
import playerShot from '../worlds/player/shot-1.webp';


/** Everneed live preview, v11 architecture: the phone screen wrapper is
    the scroller (classic overflow-y:auto + momentum touch), and the
    iframe is sized to the app's full content height (same-origin
    measured). Touch drag therefore scrolls a normal parent-document
    element — no reliance on iframe-internal scrolling, which stayed
    static on the owner's Hot 70. No transforms anywhere. The app's
    fixed header/nav/fab are pinned into the visible window on scroll. */
function LiveEverneed() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const wrap = wrapRef.current, frame = frameRef.current;
    if (!wrap || !frame) return;
    let raf = 0, lastHash = '';
    const pin = () => {
      const doc = frame.contentDocument; if (!doc) return;
      const st = wrap.scrollTop, vh = wrap.clientHeight;
      const ch = frame.offsetHeight;
      const top = doc.querySelector<HTMLElement>('header');
      if (top) top.style.transform = `translateY(${st}px)`;
      const nav = doc.querySelector<HTMLElement>('nav');
      if (nav) nav.style.transform = `translate(-50%, ${st + vh - ch}px)`;
      doc.querySelectorAll<HTMLElement>('#fab,.afab,#netdot').forEach((el) => {
        el.style.transform = `translateY(${st + vh - ch}px)`;
      });
      doc.querySelectorAll<HTMLElement>('#off,#notes').forEach((el) => {
        el.style.transform = `translateY(${st}px)`;
      });
    };
    const measure = () => {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      const h = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight);
      if (h > 0 && Math.abs(h - frame.offsetHeight) > 2) frame.style.height = `${h}px`;
      const hash = frame.contentWindow?.location.hash ?? '';
      if (lastHash && hash !== lastHash) wrap.scrollTop = 0;
      lastHash = hash;
      pin();
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(pin); };
    wrap.addEventListener('scroll', onScroll, { passive: true });
    frame.addEventListener('load', measure);
    const iv = window.setInterval(measure, 600);
    measure();
    return () => {
      wrap.removeEventListener('scroll', onScroll);
      frame.removeEventListener('load', measure);
      window.clearInterval(iv); cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="v11-scroll" ref={wrapRef}>
      <iframe ref={frameRef} className="v11-live"
        src="/apps/everneed/index.html?v=11#/home" scrolling="yes"
        title="Everneed real app preview" />
    </div>
  );
}

/** Interactive phone: swipe/tap tabs — Screen · Features · Get it.
    Real captured screenshot where one exists (Everneed, Lucent);
    otherwise faithful screen built from product tokens + real icon. */
export default function Phone({ p, big = false }: { p: Product; big?: boolean }) {
  const [tab, setTab] = useState(0);
  const [gate, setGate] = useState(false);
  const startX = useRef<number | null>(null);
  const shot = p.slug === 'everneed' ? everneedShot : p.slug === 'player' ? playerShot : null;
  const tabs = ['Screen', 'Features', 'Get it'];
  return (
    <div className="phone-wrap">
    <div className={`v4-phone${big ? ' v4-phone-big' : ''}`}
      onTouchStart={p.slug === 'everneed' ? undefined : (e) => { startX.current = e.touches[0].clientX; }}
      onTouchEnd={p.slug === 'everneed' ? undefined : (e) => {
        if (startX.current == null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (dx < -40) setTab(Math.min(2, tab + 1));
        if (dx > 40) setTab(Math.max(0, tab - 1));
        startX.current = null;
      }}>
      <span className="phone-btn phone-btn-vol" aria-hidden="true" />
      <span className="phone-btn phone-btn-vol2" aria-hidden="true" />
      <span className="phone-btn phone-btn-power" aria-hidden="true" />
      <div className="v4-notch" aria-hidden="true" />
      <div className="v4-screen" style={{ ['--app' as string]: p.color }}>
        {tab === 0 && (p.slug === 'everneed' ? (
          <LiveEverneed />
        ) : shot ? (
          <img className="v4-shot" src={shot} alt={`${p.name} — real captured screen`} />
        ) : (
          <div className="v4-app-home">
            <div className="v4-status"><span>9:41</span><span>{p.name}</span></div>
            <AppIcon p={p} size={84} />
            <strong>{p.name}</strong>
            <span>{p.tagline}</span>
            <div className="v4-mini-rows">
              {p.features.slice(0, 3).map((f) => (
                <div key={f}><AppIcon p={p} size={26} /><span>{f}</span></div>
              ))}
            </div>
            <span className="v4-honest">{p.live ? 'Live' : p.download ? `Test build ${p.download.version}` : 'Coming soon — not live yet'}</span>
          </div>
        ))}
        {tab === 1 && (
          <div className="v4-app-page">
            <div className="v4-status"><span>9:41</span><span>Features</span></div>
            <AppIcon p={p} size={56} /><strong>{p.name}</strong>
            {p.features.map((f) => <p key={f} className="v4-feat">✓ {f}</p>)}
          </div>
        )}
        {tab === 2 && (
          <div className="v4-app-page">
            <div className="v4-status"><span>9:41</span><span>Get it</span></div>
            <AppIcon p={p} size={72} /><strong>{p.name}</strong>
            <span>{p.audience}</span>
            {p.download
              ? <a className="v4-install" href={p.download.url}>Install {p.download.version}</a>
              : p.channel.url && <a className="v4-install" href={p.channel.url} target="_blank" rel="noreferrer">Notify me</a>}
            <Link className="v4-inside" to={p.slug === 'everneed' ? '/everneed/app' : `/${p.slug}#inside`}>See inside →</Link>
            <button className="v4-inside" onClick={() => setGate(true)}>{p.download ? 'Use fully — get the app' : 'Log in / Join waitlist'}</button>
            <span className="v4-honest">{p.download ? 'Direct APK test build — not a store release yet' : 'Pre-launch — join the channel to hear first'}</span>
          </div>
        )}
      </div>
    </div>
      {p.slug === 'everneed' && (
        <Link className="v11-open" to="/everneed/app">Open full app — scrolls full-screen →</Link>
      )}
      <div className="v4-tabs" role="tablist" aria-label={`${p.name} phone tabs`}>
        {tabs.map((t, i) => (
          <button key={t} role="tab" aria-selected={tab === i}
            className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      {gate && <Gate p={p} onClose={() => setGate(false)} />}
    </div>
  );
}
