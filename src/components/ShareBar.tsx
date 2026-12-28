import { useState } from 'react';

export default function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const text = `${title} — enter this Connexa world and try the live preview:`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  };
  return (
    <div className="share-row" aria-label="Share this world">
      <a className="btn" target="_blank" rel="noreferrer"
         href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}>Share on WhatsApp</a>
      <a className="btn" target="_blank" rel="noreferrer"
         href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}>Facebook</a>
      <a className="btn" target="_blank" rel="noreferrer"
         href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}>X</a>
      <button className="btn" onClick={copy}>{copied ? 'Copied ✓' : 'Copy invite'}</button>
    </div>
  );
}
