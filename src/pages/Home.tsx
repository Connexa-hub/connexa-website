import { Link } from 'react-router-dom';
import UniverseOrbit from '../components/UniverseOrbit';
import { products } from '../data/products';

export default function Home() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 56, textAlign: 'center' }}>
        <p className="eyebrow">Connexa Hub</p>
        <h1>One identity. Many worlds.</h1>
        <p style={{ maxWidth: 640, margin: '0 auto' }}>
          Every Connexa product is its own world, shown exactly as it really looks,
          feels and works. Enter a world to see the real screens, the honest status,
          and the current test build where one exists.
        </p>
      </section>

      <UniverseOrbit />

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">The worlds</p>
          <h2>Choose a product</h2>
          <div className="card-grid">
            {products.map((p) => (
              <Link key={p.slug} className="card" to={`/${p.slug}`}>
                <span className="mark" style={{ background: p.color }}>{p.glyph}</span>
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <p style={{ marginTop: 10 }}>
                  <span className={`badge ${p.status === 'active' ? 'badge-active' : 'badge-reviving'}`}>
                    {p.live ? 'Live' : p.status === 'active' ? 'Building now · coming soon' : 'Reviving soon'}
                  </span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
