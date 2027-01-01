import React from 'react';
import { SITE } from '@/lib/siteConfig';

// Shared layout for the privacy policy and the terms.
// A section is { h, p?: [paragraphs], list?: [items] }.
export default function Legal({ tag, title, updated, intro, sections }) {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="sec-head text-center mb-80">
          <p className="sub-title main-color mb-15">{tag}</p>
          <h1 className="fz-60 fw-700">{title}</h1>
          <p className="mt-20">Last updated: {updated}</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <p className="mb-50">{intro}</p>
            {sections.map((s, i) => (
              <div className="mb-50" key={s.h}>
                <h2 className="mb-20" style={{ fontSize: 24, fontWeight: 700 }}>{i + 1}. {s.h}</h2>
                {s.p?.map((t) => <p key={t} className="mb-15">{t}</p>)}
                {s.list && <ul className="rest list-arrow">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              </div>
            ))}
            <div className="mb-50">
              <h2 className="mb-20" style={{ fontSize: 24, fontWeight: 700 }}>{sections.length + 1}. Contact us</h2>
              <p><strong>Creative Mind IT Solutions</strong></p>
              <p>Email: <a href={SITE.emailHref}>{SITE.email}</a></p>
              <p>Phone and WhatsApp: <a href={SITE.phoneTel}>{SITE.phone}</a></p>
              <p>Address: {SITE.address}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
