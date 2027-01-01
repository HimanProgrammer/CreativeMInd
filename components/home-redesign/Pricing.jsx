'use client';
import React, { useState } from 'react';
import { PLANS, PAGES_MAX, pagesLabel, planFor, getPlan, planHref, planWhatsApp } from '@/lib/plans';

// Class names start with "pk-" and avoid words like "card" or "btn", which the
// site-wide GlobalScrollReveal looks for and hides until scrolled to.
const Price = ({ plan }) => (plan.price
  ? <><span className="pk-cur">₹</span>{plan.price}<small>/project</small></>
  : <>Let&apos;s Talk</>);

export default function Pricing({ as: Heading = 'h2' }) {
  const [pages, setPages] = useState(8);
  const [features, setFeatures] = useState(false);
  const [picked, setPicked] = useState('business');
  const plan = getPlan(picked);

  const update = (n, f) => { setPages(n); setFeatures(f); setPicked(planFor(n, f).id); };

  // Tapping a plan moves the slider to fit it, so the two never disagree.
  const choose = (p) => {
    setPicked(p.id);
    if (p.id === 'custom') { if (!features) setPages(PAGES_MAX); return; }
    setFeatures(false);
    if (planFor(pages, false).id !== p.id) setPages(p.maxPages);
  };

  return (
    <section id="pricing" className="rd-section rd-pricing">
      <div className="container">
        <p className="rd-section-tag">PACKAGES</p>
        <Heading className="rd-section-title">Find your <span>package</span></Heading>
        <p className="rd-pricing-sub">Slide to the number of pages you need. The right package lights up.</p>

        <div className="pk-tool">
          <div className="pk-ask">
            <label htmlFor="pk-pages">How many pages does your website need?</label>
            <output htmlFor="pk-pages" className="pk-count">{pagesLabel(pages)}</output>
            <input
              id="pk-pages" type="range" min="1" max={PAGES_MAX} value={pages}
              aria-valuetext={`${pagesLabel(pages)}, ${plan.name} package`}
              style={{ '--fill': `${((pages - 1) / (PAGES_MAX - 1)) * 100}%` }}
              onChange={(e) => update(Number(e.target.value), features)}
            />
            <label className="pk-extra">
              <input type="checkbox" checked={features} onChange={(e) => update(pages, e.target.checked)} />
              I also need an online shop, booking or an app
            </label>
          </div>
          <div className="pk-site" aria-hidden="true">
            {Array.from({ length: PAGES_MAX }, (_, i) => (
              <i key={i} className={i < pages ? 'on' : ''} style={{ '--i': i % 5 }}><b /><b /><b /></i>
            ))}
          </div>
        </div>

        <div className="pk-wrap">
        <div className="pk-plans" role="radiogroup" aria-label="Packages">
          {PLANS.map((p) => {
            const on = p.id === picked;
            return (
              <div key={p.id} className={`pk-plan${on ? ' on' : ''}`} onClick={() => choose(p)}>
                <label className="pk-top">
                  <input type="radio" name="pk-plan" checked={on} onChange={() => choose(p)} />
                  <span className="pk-tick" aria-hidden="true" />
                  <span className="pk-name">{p.name}{p.popular && <em>Most popular</em>}</span>
                  <span className="pk-desc">{p.desc}</span>
                  <span className="pk-price"><Price plan={p} /></span>
                </label>
                <ul className="pk-list">
                  {p.features.map((f) => <li key={f}><i className="fas fa-check-circle" aria-hidden="true"></i>{f}</li>)}
                </ul>
                <div className="pk-go">
                  {on
                    ? <a className="pk-main" href={planHref(p, pages, features)}>Continue with {p.name}</a>
                    : <button type="button" className="pk-main no-anim">Select {p.name}</button>}
                  <a className="pk-wa" href={planWhatsApp(p, on ? pages : 0, on && features)} target="_blank" rel="noreferrer">
                    <i className="fab fa-whatsapp" aria-hidden="true"></i> Ask on WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Phones and tablets: the choice stays in reach while scrolling the packages. */}
        <div className="pk-bar">
          <span><b>{plan.name}</b>{plan.price ? `₹${plan.price}` : 'Let\'s Talk'}</span>
          <a className="pk-wa" href={planWhatsApp(plan, pages, features)} target="_blank" rel="noreferrer" aria-label={`Ask about ${plan.name} on WhatsApp`}>
            <i className="fab fa-whatsapp" aria-hidden="true"></i>
          </a>
          <a className="pk-main" href={planHref(plan, pages, features)}>Continue</a>
        </div>
        </div>
      </div>
    </section>
  );
}
