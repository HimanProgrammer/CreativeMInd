'use client';
import React, { useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/siteConfig';

// Scroll stages (progress 0 → 1 through the pinned hero)
const STAGES = [
  { from: -1, to: 0.27 },
  { from: 0.37, to: 0.62 },
  { from: 0.74, to: 2 },
];
const FADE = 0.06;

function stageAlpha(p, { from, to }) {
  if (p < from - FADE || p > to + FADE) return 0;
  if (p < from) return (p - (from - FADE)) / FADE;
  if (p > to) return 1 - (p - to) / FADE;
  return 1;
}

const WHATSAPP = `https://wa.me/${SITE.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
  'Hi Creative Mind, I would like to start a project.'
)}`;

export default function Home1Hero() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [p, setP] = useState(0);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    let scene = null;
    let disposed = false;
    const mobile = window.matchMedia('(max-width: 768px)').matches;

    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const v = Math.min(1, Math.max(0, -r.top / total));
      setP(v);
      scene?.setProgress(v);
      // stop rendering once the hero is fully scrolled past
      if (scene) (r.bottom < 0 ? scene.pause() : scene.resume());
    };
    const onResize = () => { scene?.resize(); onScroll(); };
    const onMove = (e) => scene?.setPointer((e.clientX / window.innerWidth - 0.5) * 2, -(e.clientY / window.innerHeight - 0.5) * 2);

    import('./IceScene')
      .then(({ createIceScene }) => {
        if (disposed) return;
        try {
          scene = createIceScene(canvasRef.current, { mobile });
          onScroll();
        } catch (err) {
          console.error('Ice scene failed', err);
          setFallback(true);
        }
      })
      .catch(() => setFallback(true));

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

  const a = STAGES.map((s) => stageAlpha(p, s));
  const style = (i, extra = {}) => ({
    opacity: a[i],
    filter: `blur(${(1 - a[i]) * 14}px)`,
    transform: `translateY(${(1 - a[i]) * 24}px)`,
    pointerEvents: a[i] > 0.6 ? 'auto' : 'none',
    ...extra,
  });

  return (
    <section ref={wrapRef} className="h1-hero" data-no-reveal aria-label="Creative Mind IT Solutions">
      <div className="h1-sticky">
        <canvas ref={canvasRef} className={`h1-canvas${fallback ? ' is-hidden' : ''}`} />
        {fallback && <div className="h1-fallback" />}
        <div className="h1-vignette" />

        {/* Stage 1 */}
        <div className="h1-stage" style={style(0)}>
          <h1 className="h1-title">
            Ideas into impact.<br />
            <em>Built to grow.</em>
          </h1>
          <div className="h1-side">
            <p>We design websites, mobile apps and brand identities that turn ideas into clear, scalable, revenue-ready products.</p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="h1-btn">Start a project</a>
          </div>
        </div>

        {/* Stage 2 */}
        <div className="h1-stage" style={style(1)}>
          <h2 className="h1-title">
            Complex problems.<br />
            <em>Clear direction.</em>
          </h2>
          <div className="h1-side">
            <p>From strategy to launch, Creative Mind brings design, development and marketing into one focus.</p>
          </div>
        </div>

        {/* Stage 3 */}
        <div className="h1-card h1-card-left" style={style(2, { transitionDelay: '0s' })}>
          <h3>Design</h3>
          <p>Logos, branding and visuals people remember — built around your story.</p>
        </div>
        <div className="h1-card h1-card-right" style={style(2)}>
          <h3>Development</h3>
          <p>Websites and mobile apps engineered to perform, convert and scale.</p>
        </div>
        <div className="h1-stage" style={style(2)}>
          <h2 className="h1-title">
            Built around<br />
            <em>what matters.</em>
          </h2>
          <div className="h1-side">
            <p>One team. 9+ years. Designed from the core outward.</p>
            <a href="#h1-work" className="h1-btn">Explore our work</a>
          </div>
        </div>

        {/* scroll hint */}
        <div className="h1-scroll" style={{ opacity: Math.max(0, 1 - p * 8) }}>
          <span />Scroll
        </div>
      </div>
    </section>
  );
}
