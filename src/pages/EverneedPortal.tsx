import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { productBySlug } from '../data/products';
import Gate from '../components/Gate';
const p = productBySlug('everneed')!;
const GATED = /sign in|log ?in|create account|checkout|buy now|register/i;
export default function EverneedPortal() {
  const [gate, setGate] = useState(false);
  const ref = useRef<HTMLIFrameElement>(null);
  const hook = () => {
    try {
      const doc = ref.current?.contentDocument; if (!doc) return;
      doc.addEventListener('click', (e) => {
        const t = (e.target as HTMLElement).closest('button,a,[role=button]');
        if (t && GATED.test(t.textContent || '')) { e.preventDefault(); e.stopPropagation(); setGate(true); }
      }, true);
    } catch { /* cross-origin guard */ }
  };
  return (
    <section className="portal">
      <div className="portal-bar wrap">
        <Link to="/everneed">← Everneed</Link>
        <strong>Everneed web portal</strong>
        <span className="ps-badge">Preview · staging test data · not live for shopping</span>
        <button className="ps-ghost" onClick={() => setGate(true)}>Log in / Get the app</button>
      </div>
      <iframe ref={ref} onLoad={hook} className="portal-frame" src="/apps/everneed/index.html#/home" scrolling="yes" title="Everneed real web app preview" />
      {gate && <Gate p={p} onClose={() => setGate(false)} />}
    </section>
  );
}
