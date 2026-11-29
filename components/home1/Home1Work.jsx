'use client';
import React, { useEffect, useRef, useState } from 'react';

// Projects that lift off the wall, in order. All are Creative Mind work.
const FEATURED = [
  { img: '/assets/imgs/branding/positive-pot-identity.webp', aspect: 1200 / 900, title: 'Positive Pot', category: 'Brand Identity', href: '/service-branding' },
  { img: '/assets/imgs/branding/teemaa-packaging.webp', aspect: 1200 / 810, title: 'Teemaa', category: 'Packaging Design', href: '/service-branding' },
  { img: '/assets/imgs/branding/lope-bottle.webp', aspect: 1, title: 'Lope', category: 'Product Branding', href: '/service-branding' },
  { img: '/assets/imgs/branding/beyond-aesthetics.webp', aspect: 1200 / 901, title: 'Beyond Aesthetics', category: 'Web Design', href: '/service-web-development' },
  { img: '/assets/imgs/branding/yumi-poster.webp', aspect: 1200 / 800, title: 'Yumi', category: 'Poster Design', href: '/service-branding' },
  { img: '/assets/imgs/roll/cm-01.webp', aspect: 960 / 544, title: 'Festival Campaign', category: 'Social Media', href: '/service-social-media' },
  { img: '/assets/imgs/branding/pragmatica-type.webp', aspect: 1, title: 'Pragmatica', category: 'Typography', href: '/service-ui-ux-design' },
  { img: '/assets/imgs/branding/notreal-stationery.webp', aspect: 1200 / 675, title: 'Notreal', category: 'Stationery', href: '/service-branding' },
];

const INTRO = [
  { from: -1, to: 0.13, n: '01', title: ['Our work,', 'all in one place.'], sub: 'Hundreds of real projects — branding, social, web and print.' },
  { from: 0.2, to: 0.32, n: '02', title: ['Every card is', 'real work.'], sub: 'Designed for real brands, campaigns and launches.' },
  { from: 0.38, to: 0.47, n: '03', title: ['Pull one', 'off the wall.'], sub: 'Keep scrolling — each project lifts out so you can look closer.' },
];
const FEAT_START = 0.52; // keep in sync with WorkScene.js
const FADE = 0.05;
const alphaIn = (p, from, to) => {
  if (p < from - FADE || p > to + FADE) return 0;
  if (p < from) return (p - (from - FADE)) / FADE;
  if (p > to) return 1 - (p - to) / FADE;
  return 1;
};

export default function Home1Work() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [p, setP] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let scene = null, disposed = false, started = false;
    const mobile = window.matchMedia('(max-width: 768px)').matches;

    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const v = Math.min(1, Math.max(0, -r.top / total));
      setP(v);
      scene?.setProgress(v);
      const near = r.top < window.innerHeight * 1.5 && r.bottom > -window.innerHeight * 0.5;
      if (near && !started) start();
      if (scene) (near ? scene.resume() : scene.pause());
    };
    // Build the scene only when the section gets close — keeps the hero fast.
    function start() {
      started = true;
      import('./WorkScene')
        .then(({ createWorkScene }) => {
          if (disposed) return;
          try {
            scene = createWorkScene(canvasRef.current, { mobile, featured: FEATURED });
            onScroll();
          } catch (e) { console.error(e); setFailed(true); }
        })
        .catch(() => setFailed(true));
    }
    const onResize = () => { scene?.resize(); onScroll(); };
    const onMove = (e) => scene?.setPointer((e.clientX / window.innerWidth - 0.5) * 2, -(e.clientY / window.innerHeight - 0.5) * 2);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    if (!mobile) window.addEventListener('pointermove', onMove);
    onScroll();
    return () => {
      disposed = true;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      scene?.dispose();
    };
  }, []);

  const fp = (p - FEAT_START) / (1 - FEAT_START);
  const active = fp < 0 ? -1 : Math.min(FEATURED.length - 1, Math.floor(fp * FEATURED.length));
  const local = fp * FEATURED.length - active;
  const featAlpha = active < 0 ? 0 : Math.max(0, Math.min(1, active === 0 ? local / 0.12 : (local + 0.04) / 0.14, active === FEATURED.length - 1 ? 1 : (1.02 - local) / 0.12));
  const listAlpha = Math.max(0, Math.min(1, (p - FEAT_START + 0.02) / 0.04));
  const cur = FEATURED[Math.max(0, active)];

  return (
    <section ref={wrapRef} id="h1-work" className="wk" data-no-reveal aria-label="Our work">
      <div className="wk-sticky">
        <canvas ref={canvasRef} className="wk-canvas" />
        {failed && (
          <div className="wk-fallback">
            {FEATURED.map((f) => <img key={f.img} src={f.img} alt={f.title} />)}
          </div>
        )}
        <div className="wk-shade" />

        {INTRO.map((s) => {
          const a = alphaIn(p, s.from, s.to);
          return (
            <div key={s.n} className="wk-intro" style={{ opacity: a, filter: `blur(${(1 - a) * 10}px)`, transform: `translateY(${(1 - a) * 18}px)` }}>
              <div className="wk-count"><span />{s.n} / 03</div>
              <h2>{s.title[0]}<br /><em>{s.title[1]}</em></h2>
              <p>{s.sub}</p>
            </div>
          );
        })}

        {/* Project list (right) */}
        <ol className="wk-list" style={{ opacity: listAlpha }}>
          {FEATURED.map((f, i) => (
            <li key={f.title} className={i === active ? 'is-active' : ''}>{f.title}</li>
          ))}
        </ol>

        {/* Current project */}
        <div className="wk-feat" style={{ opacity: featAlpha, transform: `translateY(${(1 - featAlpha) * 16}px)`, pointerEvents: featAlpha > 0.5 ? 'auto' : 'none' }}>
          <div className="wk-count"><span />{String(Math.max(0, active) + 1).padStart(2, '0')} / {String(FEATURED.length).padStart(2, '0')}</div>
          <h3>{cur.title}</h3>
          <div className="wk-cat">{cur.category}</div>
          <p className="wk-quote">“Real work for real brands, by Creative Mind.”</p>
          <div className="wk-links">
            <a href={cur.href}>View service →</a>
            <a href="/portfolio-masonry">Full portfolio ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
