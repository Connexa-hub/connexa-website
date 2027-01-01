import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { products, connexaChannel, contacts } from '../data/products';
import AppIcon from '../components/AppIcon';
import Phone from '../components/Phone';
import woven from '../assets/connexa-c-woven.png';
import akinsoft from '../assets/icons/akinsoft.svg';

export default function Home() {
  const [splash, setSplash] = useState(() => !sessionStorage.getItem('cx-splash'));
  const everneed = products.find((p) => p.slug === 'everneed')!;
  const installable = products.filter((p) => p.download);
  useEffect(() => {
    if (!splash) return;
    const t = setTimeout(() => { setSplash(false); sessionStorage.setItem('cx-splash', '1'); }, 2400);
    return () => clearTimeout(t);
  }, [splash]);
  return (
    <>
      {splash && (
        <button className="v4-splash" onClick={() => setSplash(false)} aria-label="Enter Connexa">
          <span className="v4-splash-in"><img src={woven} alt="" /><span>onnexa</span></span>
        </button>
      )}
      <section className="wrap v4-hero">
        <div>
          <p className="eyebrow">Connexa Hub · apps, exactly as they are</p>
          <h1>One identity.<br /><em>Many worlds.</em></h1>
          <p className="v4-lead">Every Connexa app with its real icon, real screens and honest status — tap any app and step inside its phone. Available test builds install direct; coming-soon apps are notify or waitlist only.</p>
          <div className="v4-cta">
            <Link className="btn btn-gold" to="/store">Open Connexa Store</Link>
            <Link className="btn" to="/everneed"><AppIcon p={everneed} size={22} /> Everneed</Link>
          </div>
          <div className="v4-hero-icons">
            {products.map((p) => (
              <Link key={p.slug} to={`/${p.slug}`} title={p.name}><AppIcon p={p} size={44} /></Link>
            ))}
          </div>
        </div>
        <Phone p={everneed} big />
      </section>
      <section className="section wrap">
        <p className="eyebrow">The apps</p><h2>Tap an icon. Step inside.</h2>
        <div className="v4-icon-grid">
          {products.map((p) => (
            <Link key={p.slug} className="v4-app-tile" to={`/${p.slug}`}>
              <AppIcon p={p} size={76} /><strong>{p.name}</strong>
              <span>{p.download ? `Install ${p.download.version}` : p.status === 'active' ? 'Coming soon' : 'Reviving soon'}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section wrap">
        <p className="eyebrow">Connexa Store</p><h2>Ready to install</h2>
        <div className="v4-store-rows">
          {installable.map((p) => (
            <div key={p.slug} className="v4-store-row">
              <Link to={`/${p.slug}`} className="v4-store-main">
                <AppIcon p={p} size={60} />
                <span><strong>{p.name}</strong><small>Connexa Hub · {p.download!.version} · Test build</small></span>
              </Link>
              <a className="v4-install" href={p.download!.url}>Install</a>
            </div>
          ))}
        </div>
        <Link className="btn" to="/store">All apps in the Store →</Link>
      </section>
      <section className="section wrap v4-two">
        <article className="v4-line-card">
          <img src={akinsoft} alt="Akinsoft Homes icon" width={72} height={72} style={{ borderRadius: 18 }} />
          <h2>Akinsoft Homes</h2>
          <p>Building &amp; real estate line — projects, site work and homes, with BOQQuote for estimates.</p>
          <Link className="btn btn-gold" to="/boqquote">Estimate with BOQQuote</Link> <a className="btn" href={"mailto:"+contacts.akinsoft}>{contacts.akinsoft}</a>
        </article>
        <article className="v4-line-card">
          <img src={woven} alt="Connexa woven C" width={72} height={72} />
          <h2>Deals &amp; affiliates</h2>
          <p>Partner offers and affiliate picks, clearly labelled — coming with the Store.</p>
          <Link className="btn" to="/store">See the Store</Link>
        </article>
      </section>
      <section className="section wrap">
        <p className="eyebrow">WhatsApp Channels</p><h2>Each audience, its own channel</h2>
        <div className="v4-channels">
          {[everneed, ...products.filter((p) => ['ungrid', 'boqquote'].includes(p.slug))].map((p) => (
            <a key={p.slug} className="v4-chan" href={p.channel.url ?? '#'} target="_blank" rel="noreferrer">
              <AppIcon p={p} size={52} /><span><strong>{p.name}</strong><small>{p.channel.audience}</small></span><span aria-hidden>→</span>
            </a>
          ))}
          <a className="v4-chan" href={connexaChannel.url ?? '#'} target="_blank" rel="noreferrer">
            <img src={woven} alt="" width={52} height={52} /><span><strong>Connexa Hub</strong><small>{connexaChannel.audience}</small></span><span aria-hidden>→</span>
          </a>
        </div>
      </section>
    </>
  );
}
