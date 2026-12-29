import { Link } from 'react-router-dom';
import { connexaChannel, contacts } from '../data/products';

export default function Founder() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <p className="eyebrow">Founder</p>
        <h1>Built by Israel Akinade</h1>
        <p>
          Connexa Hub is the home of a family of products built in Nigeria for the
          world: a marketplace, a launcher, construction and estimating tools,
          a contacts archive, a video player, and more — each one its own world,
          each one built to be judged on a real phone, not on promises.
        </p>
        <p>
          The rule across every product is the same: show it as it really is.
          Nothing here claims to be live before it is, and every world on this
          site carries its honest status.
        </p>
        <p style={{ marginTop: 28 }}>
          {connexaChannel.url && (
            <a className="btn btn-gold" href={connexaChannel.url} target="_blank" rel="noreferrer">
              Join the {connexaChannel.label}
            </a>
          )}{' '}
          <Link className="btn" to="/join">All channels</Link>{' '}
          <a className="btn" href={`mailto:${contacts.founder}`}>Founder: {contacts.founder}</a>
        </p>
      </div>
    </section>
  );
}
