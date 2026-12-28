import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import AppIcon from './AppIcon';
import Gate from './Gate';
import everneedShot from '../worlds/everneed/real-home.png';
import playerShot from '../worlds/player/shot-1.webp';


/** Everneed live preview, v12: wrapper is the scroller, iframe has a
    hard 1500px minimum height so the wrapper always has scroll range
    even before/without height measurement, continuous ResizeObserver +
    MutationObserver height sync, and NO scroll pinning transforms
    (v11 pinning + one-shot measure could leave iframe == wrapper height
    = zero scroll range, static in real browsers). App tab bar is a
    parent-document sticky bar so tabs stay visible while scrolling. */
function LiveEverneed() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [route, setRoute] = useState('home');
  useEffect(() => {
    const wrap = wrapRef.current, frame = frameRef.current;
    if (!wrap || !frame) return;
    let ro: ResizeObserver | null = null, mo: MutationObserver | null = null, lastHash = '';
    const sync = () => {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      const h = Math.max(1500, doc.body.scrollHeight, doc.documentElement.scrollHeight,
        doc.querySelector('main')?.scrollHeight ?? 0);
      if (Math.abs(h - frame.offsetHeight) > 2) frame.style.height = `${h}px`;
      const hash = frame.contentWindow?.location.hash ?? '';
      if (lastHash && hash !== lastHash) { wrap.scrollTop = 0; setRoute(hash.replace('#/', '') || 'home'); }
      lastHash = hash;
    };
    const observe = () => {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      ro?.disconnect(); mo?.disconnect();
      ro = new ResizeObserver(sync); ro.observe(doc.body); ro.observe(doc.documentElement);
      mo = new MutationObserver(sync);
      mo.observe(doc.body, { childList: true, subtree: true, attributes: true });
      sync();
    };
    frame.addEventListener('load', observe);
    const iv = window.setInterval(sync, 500);
    observe();
    return () => { frame.removeEventListener('load', observe); window.clearInterval(iv); ro?.disconnect(); mo?.disconnect(); };
  }, []);
  const go = (r: string) => {
    const frame = frameRef.current;
    if (frame?.contentWindow) frame.contentWindow.location.hash = `#/${r}`;
    setRoute(r);
    if (wrapRef.current) wrapRef.current.scrollTop = 0;
  };
  return (
    <div className="v12-scroll" ref={wrapRef}>
      <iframe ref={frameRef} className="v12-live"
        src="/apps/everneed/index.html?v=12#/home" scrolling="yes"
        title="Everneed real app preview" />
      <div className="v12-tabbar" role="tablist" aria-label="Everneed app tabs">
        {[['home', 'Home'], ['shop', 'Shop'], ['cart', 'Cart'], ['me', 'Me']].map(([r, label]) => (
          <button key={r} role="tab" aria-selected={route === r}
            className={route === r ? 'on' : ''} onClick={() => go(r)}>{label}</button>
        ))}
      </div>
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
        <Link className="v12-open" to="/everneed/app">Open full app — scrolls full-screen →</Link>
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
