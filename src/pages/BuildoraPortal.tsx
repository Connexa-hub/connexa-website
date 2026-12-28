import { Link } from 'react-router-dom';
import { productBySlug } from '../data/products';

/** Buildora web portal inside Connexa Hub. Existing users sign in in the
    app today; web sign-in opens when the Buildora backend goes live.
    New users join the waitlist immediately — nothing here fakes a login. */
export default function BuildoraPortal() {
  const p = productBySlug('buildora');
  return (
    <section className="section"><div className="wrap" style={{ maxWidth: 720 }}>
      <p className="eyebrow">Connexa Hub · Buildora portal</p>
      <h1>Buildora web portal</h1>
      <p>Already using Buildora? Your account, projects and approvals live in
        the app today — web sign-in opens here when the Buildora backend
        goes live. We will not ask for your password before then.</p>
      {p?.download && <p><a className="btn btn-gold" href={p.download.url}>
        Install Buildora {p.download.version}</a></p>}
      <p>New to Buildora? <Link to="/join">Join the waitlist</Link> and we
        will tell you the moment web sign-in opens.</p>
      <p><Link to="/buildora">← See inside Buildora</Link></p>
    </div></section>
  );
}
