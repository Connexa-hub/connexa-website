import { NavLink, Outlet, Link } from 'react-router-dom';
import { products, socials, contacts } from '../data/products';
import AppIcon from './AppIcon';
import woven from '../assets/connexa-c-woven.png';

export default function Layout() {
  const navApps = ['everneed', 'ungrid', 'boqquote'].map((s) => products.find((p) => p.slug === s)!);
  return (
    <>
      <header className="nav"><div className="nav-inner">
        <Link className="v4-brand" to="/"><img src={woven} alt="" /><span>onnexa</span></Link>
        <nav className="nav-links" aria-label="Products">
          {navApps.map((p) => (
            <NavLink key={p.slug} to={`/${p.slug}`} className="v4-nav-app"><AppIcon p={p} size={26} />{p.name}</NavLink>
          ))}
          <NavLink to="/store">Store</NavLink>
          <NavLink to="/founder">Founder</NavLink>
          <NavLink to="/join">Join</NavLink>
        </nav>
      </div></header>
      <main><Outlet /></main>
      <footer><div className="wrap v4-footer">
        <img src={woven} alt="Connexa woven C" className="v4-footer-c" />
        <div className="v4-footer-word">Connexa</div>
        <div className="v4-footer-icons">
          {products.map((p) => (
            <Link key={p.slug} to={`/${p.slug}`} title={p.name}><AppIcon p={p} size={40} /><span>{p.name}</span></Link>
          ))}
        </div>
        <div className="footer-links v4-center">
          <Link to="/store">Connexa Store</Link>
          {socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
        </div>
        <div className="footer-links v4-center">
          <a href={`mailto:${contacts.general}`}>Connexa Hub general: {contacts.general}</a>
          <a href={`mailto:${contacts.partners}`}>Partners: {contacts.partners}</a>
        </div>
        <p>Connexa builds in public. “Coming soon” apps are not live for public use yet.</p>
      </div></footer>
    </>
  );
}
