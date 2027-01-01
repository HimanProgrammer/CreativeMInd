'use client';
import React, { useEffect, useState } from 'react';
import { PACKAGES, PAGES_MAX, pagesLabel, planFor, getGroup, getPlan, planHref, planWhatsApp, priceText } from '@/lib/plans';

// Class names start with "pk-" and avoid words like "card" or "btn", which the
// site-wide GlobalScrollReveal looks for and hides until scrolled to.
const Price = ({ plan }) => (plan.price
  ? (
    <>
      {plan.from && <small className="pk-from">from</small>}
      <span className="pk-cur">₹</span>{plan.price}<small>{plan.unit || '/project'}</small>
      {plan.monthly && <small className="pk-month">+ ₹{plan.monthly} a month</small>}
    </>
  )
  : <>Let&apos;s Talk</>);

const firstPick = (g) => (g.plans.find((p) => p.popular || p.tag) || g.plans[0]).id;

// Without `service` every service gets a tab. With it (on a service page) only
// that service's packages show.
export default function Pricing({ as: Heading = 'h2', service }) {
  const [groupId, setGroupId] = useState(service || 'website');
  const group = getGroup(groupId);
  const isWebsite = groupId === 'website';
  const [pages, setPages] = useState(8);
  const [features, setFeatures] = useState(false);
  const [picked, setPicked] = useState(firstPick(group));
  const plan = getPlan(picked);

  const openGroup = (id) => { setGroupId(id); setPicked(firstPick(getGroup(id))); };

  // /pricing/?service=ai-agents opens that tab
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('service');
    if (!service && getGroup(id)) openGroup(id);
  }, [service]);

  const update = (n, f) => { setPages(n); setFeatures(f); setPicked(planFor(n, f).id); };

  // Tapping a plan moves the slider to fit it, so the two never disagree.
  const choose = (p) => {
    setPicked(p.id);
    if (!isWebsite) return;
    if (p.id === 'custom') { if (!features) setPages(PAGES_MAX); return; }
    setFeatures(false);
    if (planFor(pages, false).id !== p.id) setPages(p.maxPages);
  };

  const href = (p) => (isWebsite ? planHref(p, pages, features) : planHref(p));
  const whatsapp = (p) => (isWebsite && p.id === picked ? planWhatsApp(p, pages, features) : planWhatsApp(p));

  return (
    <section id="pricing" className="rd-section rd-pricing">
      <div className="container">
        <p className="rd-section-tag">PACKAGES</p>
        <Heading className="rd-section-title">
          {service ? <>{group.tab} <span>packages</span></> : <>Find your <span>package</span></>}
        </Heading>

        {!service && (
          <div className="pk-tabs" role="tablist" aria-label="Choose a service">
            {PACKAGES.map((g) => (
              <button
                key={g.id} type="button" role="tab" aria-selected={g.id === groupId}
                className={`pk-tab no-anim${g.id === groupId ? ' on' : ''}`} onClick={() => openGroup(g.id)}
              >
                <i className={g.icon} aria-hidden="true"></i>{g.tab}
              </button>
            ))}
          </div>
        )}
        <p className="rd-pricing-sub no-anim">{group.sub}</p>

        {isWebsite && (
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
        )}

        <div className="pk-wrap">
        <div className="pk-plans" role="radiogroup" aria-label="Packages">
          {group.plans.map((p) => {
            const on = p.id === picked;
            return (
              <div key={p.id} className={`pk-plan${on ? ' on' : ''}`} onClick={() => choose(p)}>
                <label className="pk-top">
                  <input type="radio" name="pk-plan" checked={on} onChange={() => choose(p)} />
                  <span className="pk-tick" aria-hidden="true" />
                  <span className="pk-name">{p.name}{(p.popular || p.tag) && <em>{p.tag || 'Most popular'}</em>}</span>
                  <span className="pk-desc">{p.desc}</span>
                  <span className="pk-price"><Price plan={p} /></span>
                </label>
                <ul className="pk-list">
                  {p.features.map((f) => <li key={f}><i className="fas fa-check-circle" aria-hidden="true"></i>{f}</li>)}
                </ul>
                <div className="pk-go">
                  {on
                    ? <a className="pk-main" href={href(p)}>Continue with {p.name}</a>
                    : <button type="button" className="pk-main no-anim">Select {p.name}</button>}
                  <a className="pk-wa" href={whatsapp(p)} target="_blank" rel="noreferrer">
                    <i className="fab fa-whatsapp" aria-hidden="true"></i> Ask on WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {group.note && <p className="pk-note">{group.note}</p>}

        {/* Phones and tablets: the choice stays in reach while scrolling the packages. */}
        <div className="pk-bar">
          <span><b>{plan.name}</b>{priceText(plan)}</span>
          <a className="pk-wa" href={whatsapp(plan)} target="_blank" rel="noreferrer" aria-label={`Ask about ${plan.name} on WhatsApp`}>
            <i className="fab fa-whatsapp" aria-hidden="true"></i>
          </a>
          <a className="pk-main" href={href(plan)}>Continue</a>
        </div>
        </div>
      </div>
    </section>
  );
}
