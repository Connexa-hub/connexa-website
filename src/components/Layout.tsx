import { NavLink, Outlet, Link } from 'react-router-dom';
import { products, socials } from '../data/products';

export default function Layout() {
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <Link className="logo" to="/">CONNEXA<b>•</b>HUB</Link>
          <nav className="nav-links" aria-label="Products">
            {products.slice(0, 4).map((p) => (
              <NavLink key={p.slug} to={`/${p.slug}`}>{p.name}</NavLink>
            ))}
            <NavLink to="/store">Store</NavLink>
            <NavLink to="/founder">Founder</NavLink>
            <NavLink to="/join">Join</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="wrap">
          <p className="eyebrow">One identity · many worlds</p>
          <div className="footer-links">
            <Link to="/store">Connexa Store</Link>
            {products.map((p) => (
              <Link key={p.slug} to={`/${p.slug}`}>{p.name}</Link>
            ))}
          </div>
          <div className="footer-links" style={{ marginTop: 14 }}>
            {socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            Connexa builds in public. Products marked “coming soon” or “reviving soon”
            are not live for public use yet.
          </p>
        </div>
      </footer>
    </>
  );
}
