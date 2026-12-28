import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';

/**
 * See inside = the real app logic running in the phone, browse freely.
 * View-only: navigate, search, calculate, filter, preview.
 * Gated (prompt to get the app): create, post, save, message, buy,
 * transact, call, apply. Nothing here fakes a saved/posted result.
 */
function Gate({ p, action, close }: { p: Product; action: string; close: () => void }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,10,16,.72)', display: 'flex', alignItems: 'flex-end', zIndex: 5 }}>
      <div style={{ background: '#fff', color: '#14213d', borderRadius: '24px 24px 0 0', padding: 20, width: '100%' }}>
        <strong style={{ fontSize: '1.05rem' }}>Get {p.name} for full use</strong>
        <p style={{ fontSize: '.88rem', color: '#555' }}>
          Browsing here is free. To {action}, install the app — your work
          saves on your phone, not in this preview.
        </p>
        {p.download
          ? <a className="btn btn-gold" href={p.download.url}>Install {p.download.version}</a>
          : <Link className="btn btn-gold" to="/join">Join the waitlist</Link>}
        {' '}<button className="btn" onClick={close}>Keep browsing</button>
      </div>
    </div>
  );
}

const shell: React.CSSProperties = { position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontSize: 14 };
const scroll: React.CSSProperties = { flex: 1, overflowY: 'auto', padding: '10px 14px' };
const btn: React.CSSProperties = { border: 0, borderRadius: 999, padding: '7px 13px', fontWeight: 700, cursor: 'pointer' };

function Buildora({ gate }: { gate: (a: string) => void }) {
  const [tab, setTab] = useState('Home');
  const [len, setLen] = useState(10); const [hgt, setHgt] = useState(3);
  // 450x225 block + 10mm joint, 5% waste — same basis as the app (292 for 10x3)
  const blocks = Math.ceil((len * hgt) / (0.46 * 0.235) * 1.05);
  return (
    <div style={{ ...shell, background: '#fbf7f0', color: '#14213d' }}>
      <div style={{ padding: '12px 16px 4px' }}><strong style={{ fontSize: 20 }}>B<span style={{ color: '#ff8a1e' }}>●</span> buildora</strong>
        <div style={{ fontSize: 12, color: '#6b7280' }}>Watch it rise. Trust every stage.</div></div>
      <div style={scroll}>
        {tab === 'Home' && <>
          <div style={{ background: '#fff', borderRadius: 24, padding: 14, boxShadow: '0 8px 22px rgba(20,33,61,.1)' }}>
            <strong>Harbor Bay duplex</strong><span style={{ float: 'right', background: '#ffe7c2', borderRadius: 999, padding: '2px 9px', fontSize: 11, fontWeight: 800 }}>Blockwork</span>
            {[['Foundation', 'Approved'], ['Blockwork — course 9 of 16', 'On site'], ['Lintel & ring beam', 'Next']].map(([a, b]) =>
              <div key={a} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee3d2' }}><span>{a}</span><b style={{ color: b === 'Approved' ? '#15803d' : '#b45309' }}>{b}</b></div>)}
          </div>
          <button style={{ ...btn, background: '#ff8a1e', color: '#fff', marginTop: 12 }} onClick={() => gate('post a site report')}>+ Site report</button>
        </>}
        {tab === 'Plan' && <>
          <strong>Wall block calculator</strong>
          <p style={{ color: '#6b7280', fontSize: 12 }}>450×225 block, 10mm joint, 5% waste.</p>
          {[['Length (m)', len, setLen], ['Height (m)', hgt, setHgt]].map(([l, v, s]: any) =>
            <label key={l} style={{ display: 'block', margin: '10px 0' }}>{l}
              <input type="range" min={1} max={30} step={0.5} value={v} onChange={e => s(+e.target.value)} style={{ width: '100%' }} /><b>{v} m</b></label>)}
          <div style={{ background: '#14213d', color: '#fbf7f0', borderRadius: 20, padding: 14 }}>Blocks needed<div style={{ fontSize: 28, fontWeight: 900 }}>{blocks.toLocaleString()}</div></div>
          <button style={{ ...btn, background: '#ff8a1e', color: '#fff', marginTop: 12 }} onClick={() => gate('save this to a project BOQ')}>Add to BOQ</button>
        </>}
        {tab === 'Messages' && <>{['Architect Ogijo — parapet course confirmed', 'Mason lead — blocks delivered, 400'].map(m =>
          <div key={m} style={{ background: '#fff', borderRadius: 18, padding: 12, marginBottom: 8 }}>{m}</div>)}
          <button style={{ ...btn, background: '#ff8a1e', color: '#fff' }} onClick={() => gate('message your team')}>Reply</button></>}
        {tab === 'Alerts' && <div style={{ background: '#fff', borderRadius: 18, padding: 12 }}>Stage approval waiting: Blockwork. Only the named client can approve.</div>}
        {tab === 'Profile' && <><div style={{ background: '#fff', borderRadius: 18, padding: 12 }}>Engineer · Akinsoft Homes<br /><Link to="/buildora/portal">Open Buildora web portal →</Link></div></>}
      </div>
      <nav style={{ display: 'flex', justifyContent: 'space-around', background: '#fff', padding: '10px 4px', fontSize: 12, fontWeight: 700 }}>
        {['Plan', 'Messages', 'Home', 'Alerts', 'Profile'].map(t =>
          <button key={t} onClick={() => setTab(t)} style={{ border: 0, background: t === 'Home' ? '#ffe7c2' : 'none', borderRadius: 999, padding: '5px 9px', color: tab === t ? '#ff8a1e' : '#14213d', cursor: 'pointer' }}>{t}</button>)}
      </nav>
    </div>
  );
}

function BoqQuote({ gate }: { gate: (a: string) => void }) {
  const scopes = ['Builder', 'Trader', 'Market', 'Student', 'Family'];
  const [scope, setScope] = useState('Builder');
  const [qty, setQty] = useState(292); const [rate, setRate] = useState(850);
  const total = qty * rate;
  return (
    <div style={{ ...shell, background: '#0b1020', color: '#eef2ff' }}>
      <div style={{ padding: '14px 16px', background: 'linear-gradient(180deg,#16224d,#0b1020)' }}>
        <div style={{ fontSize: 22 }}>☀️</div><strong>Good day</strong>
        <div style={{ color: '#b7c2e8', fontSize: 12 }}>{scope} world — only {scope} things live here.</div>
      </div>
      <div style={{ display: 'flex', gap: 6, padding: '0 12px', flexWrap: 'wrap' }}>
        {scopes.map(s => <button key={s} onClick={() => setScope(s)} style={{ ...btn, background: scope === s ? '#b6f09c' : '#1c2747', color: scope === s ? '#0b1020' : '#eef2ff' }}>{s}</button>)}
      </div>
      <div style={scroll}>
        {scope === 'Builder' ? <>
          <strong>Quote — blockwork</strong>
          {[['Blocks (qty)', qty, setQty, 2000], ['Rate ₦ each', rate, setRate, 3000]].map(([l, v, s, m]: any) =>
            <label key={l} style={{ display: 'block', margin: '12px 0' }}>{l}
              <input type="range" min={1} max={m} value={v} onChange={e => s(+e.target.value)} style={{ width: '100%' }} /><b>{v.toLocaleString()}</b></label>)}
          <div style={{ background: '#16224d', borderRadius: 20, padding: 14 }}>Total<div style={{ fontSize: 28, fontWeight: 900, color: '#b6f09c' }}>₦{total.toLocaleString()}</div></div>
        </> : <div style={{ background: '#16224d', borderRadius: 20, padding: 14 }}>{scope}: tasks, reminders and money for this scope only — switch scopes above, nothing mixes.</div>}
        <button style={{ ...btn, background: '#b6f09c', color: '#0b1020', marginTop: 14 }} onClick={() => gate('save and share this quote')}>Save & share quote</button>
      </div>
    </div>
  );
}

function Ungrid({ gate }: { gate: (a: string) => void }) {
  const apps = ['Buildora', 'BOQQuote', 'Cairn', 'Lucent', 'Camera', 'Chrome', 'Clock', 'Contacts', 'Files', 'Gallery', 'Gmail', 'Maps', 'Messages', 'Phone', 'Settings', 'WhatsApp'];
  const [q, setQ] = useState(''); const [letter, setLetter] = useState('');
  const shown = apps.filter(a => (!q || a.toLowerCase().includes(q.toLowerCase())) && (!letter || a[0] === letter));
  return (
    <div style={{ ...shell, background: '#f4f1ea', color: '#123c40' }}>
      <div style={{ padding: '14px 16px 6px' }}><strong style={{ fontSize: 20 }}>Ungrid</strong><div style={{ fontSize: 12, color: '#5b7a7d' }}>Swipe up drawer · knob alphabet</div></div>
      <div style={{ padding: '0 14px' }}><input value={q} onChange={e => { setQ(e.target.value); setLetter(''); }} placeholder="Search apps…" style={{ width: '100%', borderRadius: 999, border: '1px solid #d8d2c4', padding: '10px 14px', boxSizing: 'border-box' }} /></div>
      <div style={{ display: 'flex', gap: 4, padding: '10px 14px 0', flexWrap: 'wrap' }}>
        {[...new Set(apps.map(a => a[0]))].map(l => <button key={l} onClick={() => { setLetter(letter === l ? '' : l); setQ(''); }} style={{ ...btn, padding: '4px 10px', background: letter === l ? '#ff7a45' : '#e7e1d3', color: letter === l ? '#fff' : '#123c40' }}>{l}</button>)}
      </div>
      <div style={{ ...scroll, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, alignContent: 'start' }}>
        {shown.map(a => <button key={a} onClick={() => gate(`open ${a} from your home screen`)} style={{ border: 0, background: 'none', cursor: 'pointer', color: '#123c40' }}>
          <span style={{ display: 'flex', width: 48, height: 48, margin: '0 auto', borderRadius: 16, background: '#123c40', color: '#f4f1ea', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>{a[0]}</span>
          <span style={{ fontSize: 11 }}>{a}</span></button>)}
        {!shown.length && <span>No apps match.</span>}
      </div>
      <button style={{ ...btn, background: '#ff7a45', color: '#fff', margin: 14 }} onClick={() => gate('set Ungrid as your launcher and save your layout')}>Make it my home screen</button>
    </div>
  );
}

function Cairn({ gate }: { gate: (a: string) => void }) {
  const calls = [
    { n: 'Architect Ogijo', d: 'incoming', c: 3 }, { n: 'Mason lead', d: 'outgoing', c: 2 },
    { n: 'Unknown number', d: 'missed', c: 1 }, { n: 'Site supplier', d: 'incoming', c: 1 },
  ];
  const [f, setF] = useState('All');
  const shown = calls.filter(x => f === 'All' || x.d === f.toLowerCase());
  return (
    <div style={{ ...shell, background: '#101613', color: '#eef5ef' }}>
      <div style={{ padding: '14px 16px 6px' }}><strong style={{ fontSize: 22, color: '#37d67a' }}>C</strong> <strong>Cairn</strong>
        <div style={{ fontSize: 12, color: '#9db3a4' }}>Recents grouped by direction and day — never mixed.</div></div>
      <div style={{ display: 'flex', gap: 6, padding: '6px 14px' }}>
        {['All', 'Incoming', 'Outgoing', 'Missed'].map(x => <button key={x} onClick={() => setF(x)} style={{ ...btn, background: f === x ? '#37d67a' : '#1d2a21', color: f === x ? '#101613' : '#eef5ef' }}>{x}</button>)}
      </div>
      <div style={scroll}>{shown.map(x =>
        <div key={x.n + x.d} style={{ display: 'flex', justifyContent: 'space-between', background: '#1d2a21', borderRadius: 18, padding: 12, marginBottom: 8 }}>
          <span>{x.n}{x.c > 1 ? ` ×${x.c}` : ''}<br /><small style={{ color: '#9db3a4' }}>{x.d}</small></span>
          <button style={{ ...btn, background: '#37d67a', color: '#101613' }} onClick={() => gate(`call ${x.n}`)}>Call</button>
        </div>)}
        <button style={{ ...btn, background: '#eef5ef', color: '#101613' }} onClick={() => gate('save a contact to your archive')}>Save unknown number</button>
      </div>
    </div>
  );
}

function Lucent({ gate }: { gate: (a: string) => void }) {
  const [playing, setPlaying] = useState(false); const [pos, setPos] = useState(754);
  const dur = 5420; const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  return (
    <div style={{ ...shell, background: '#07080c', color: '#f2f3f7' }}>
      <div style={{ padding: '14px 16px 6px' }}><strong style={{ fontSize: 20 }}>Lucent</strong><div style={{ fontSize: 12, color: '#9aa0b4' }}>Library · phone & TV</div></div>
      <div style={{ margin: 14, borderRadius: 20, background: 'linear-gradient(135deg,#1b2340,#3a1650)', height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <button aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)} style={{ width: 64, height: 64, borderRadius: '50%', border: 0, background: '#fff', fontSize: 24, cursor: 'pointer' }}>{playing ? '❚❚' : '▶'}</button>
      </div>
      <div style={{ padding: '0 16px' }}>
        <strong>Site walkthrough.mp4</strong>
        <input type="range" min={0} max={dur} value={pos} onChange={e => setPos(+e.target.value)} style={{ width: '100%' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#9aa0b4' }}><span>{fmt(pos)}</span><span>{fmt(dur)}</span></div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button style={{ ...btn, background: '#1d2233', color: '#f2f3f7' }} onClick={() => gate('download for offline viewing')}>Download</button>
          <button style={{ ...btn, background: '#1d2233', color: '#f2f3f7' }} onClick={() => gate('open your private vault')}>Vault</button>
          <button style={{ ...btn, background: '#1d2233', color: '#f2f3f7' }} onClick={() => gate('use picture-in-picture over other apps')}>PiP</button>
        </div>
      </div>
    </div>
  );
}

export default function LivePreview({ p }: { p: Product }) {
  const [action, setAction] = useState('');
  const body = useMemo(() => {
    const gate = (a: string) => setAction(a);
    switch (p.slug) {
      case 'buildora': return <Buildora gate={gate} />;
      case 'boqquote': return <BoqQuote gate={gate} />;
      case 'ungrid': return <Ungrid gate={gate} />;
      case 'cairn': return <Cairn gate={gate} />;
      case 'player': return <Lucent gate={gate} />;
      default: return null;
    }
  }, [p.slug]);
  if (!body) return null;
  return (
    <div>
      <div className="phone"><div className="phone-screen" style={{ position: 'relative', padding: 0 }}>
        {body}{action && <Gate p={p} action={action} close={() => setAction('')} />}
      </div></div>
      <p className="honesty-note">Running in this phone: browse, search and calculate freely.
        Creating, saving, posting or transacting asks you to get the app.</p>
    </div>
  );
}
