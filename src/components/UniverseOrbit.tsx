import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

/**
 * 3D-feel orbiting planets: canvas starfield + orbit rings behind
 * CSS planets positioned with perspective scaling (near = bigger/brighter).
 * Pointer move tilts the whole system. Tap a planet to fly into its world.
 */
export default function UniverseOrbit() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      setAngle(((t - start) / 1000) * 0.045); // slow orbit, rad/s
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const draw = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * devicePixelRatio;
      canvas.height = h * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
      ctx.clearRect(0, 0, w, h);
      // stars (deterministic pseudo-random)
      for (let i = 0; i < 140; i++) {
        const x = ((i * 137.5) % w + w) % w;
        const y = ((i * 89.3) % h + h) % h;
        ctx.fillStyle = `rgba(244,234,213,${0.25 + ((i * 7) % 10) / 18})`;
        ctx.beginPath();
        ctx.arc(x, y, (i % 3) * 0.6 + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      // orbit rings
      ctx.strokeStyle = 'rgba(212,169,78,0.35)';
      [0.30, 0.42].forEach((r) => {
        ctx.beginPath();
        ctx.ellipse(w / 2, h / 2, w * r, h * r * 0.82, -0.18, 0, Math.PI * 2);
        ctx.stroke();
      });
    };
    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientX - r.left) / r.width - 0.5) * 14,
      y: ((e.clientY - r.top) / r.height - 0.5) * -10,
    });
  };

  return (
    <div
      className="orbit-stage"
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ perspective: 900 }}
      aria-label="Connexa product universe — choose a world"
    >
      <canvas ref={canvasRef} className="orbit-canvas" aria-hidden="true" />
      <div
        style={{
          position: 'absolute', inset: 0,
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transformStyle: 'preserve-3d', transition: 'transform 0.25s ease-out',
        }}
      >
        <div className="core">CONNEXA<br />UNIVERSE</div>
        {products.map((p, i) => {
          const ring = i % 2 === 0 ? 0.30 : 0.42;
          const a = angle * (i % 2 === 0 ? 1 : -0.7) + (i / products.length) * Math.PI * 2;
          const x = 50 + Math.cos(a) * ring * 100;
          const y = 50 + Math.sin(a) * ring * 82;
          const depth = (Math.sin(a) + 1) / 2; // 0 far, 1 near
          const scale = 0.72 + depth * 0.5;
          return (
            <Link
              key={p.slug}
              to={`/${p.slug}`}
              className="planet"
              style={{
                left: `${x}%`, top: `${y}%`,
                background: `radial-gradient(circle at 32% 28%, ${p.color}, #04150f 130%)`,
                transform: `translate(-50%,-50%) scale(${scale})`,
                opacity: 0.75 + depth * 0.25,
                zIndex: Math.round(depth * 10),
              }}
              aria-label={`Enter ${p.name} — ${p.tagline}`}
            >
              <span><span className="glyph">{p.glyph}</span>{p.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
