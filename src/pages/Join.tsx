import { connexaChannel, contacts, products } from '../data/products';

export default function Join() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="eyebrow">Join</p>
        <h1>One channel per audience</h1>
        <p style={{ maxWidth: 680 }}>
          Connexa is the mother brand. Each product keeps its own channel for its
          own people — sellers and shoppers, launcher users, builders — never one
          link for everything.
        </p>
        <p style={{ maxWidth: 680 }}>
          Connexa Hub general: <a href={`mailto:${contacts.general}`}>{contacts.general}</a>
          {' · '}Partners: <a href={`mailto:${contacts.partners}`}>{contacts.partners}</a>
          {' · '}Founder: <a href={`mailto:${contacts.founder}`}>{contacts.founder}</a>
        </p>
        <div className="card-grid">
          <div className="card">
            <span className="mark" style={{ background: '#d4a94e' }}>C</span>
            <h3>{connexaChannel.label}</h3>
            <p>{connexaChannel.audience}</p>
            {connexaChannel.url && (
              <p style={{ marginTop: 14 }}>
                <a className="btn btn-gold" href={connexaChannel.url} target="_blank" rel="noreferrer">
                  Join channel
                </a>
              </p>
            )}
          </div>
          {products.map((p) => (
            <div key={p.slug} className="card">
              <span className="mark" style={{ background: p.color }}>{p.glyph}</span>
              <h3>{p.channel.label}</h3>
              <p>{p.channel.audience}</p>
              <p style={{ marginTop: 14 }}>
                {p.channel.url ? (
                  <a className="btn" href={p.channel.url} target="_blank" rel="noreferrer">
                    Join channel
                  </a>
                ) : (
                  <span className="btn" aria-disabled="true">Opening soon</span>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
