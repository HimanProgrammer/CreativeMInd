import React from 'react';

// `href` points at the dedicated service page where one exists,
// otherwise at the all-services listing.
const services = [
  { icon: 'fas fa-laptop-code', title: 'Web Development', desc: 'High-performance websites built with modern technologies.', href: '/service-web-development' },
  { icon: 'fas fa-mobile-alt', title: 'Mobile App Development', desc: 'Native & cross-platform apps for iOS & Android.', href: '/service-app-development' },
  { icon: 'fas fa-search', title: 'SEO Services', desc: 'Rank higher on Google and grow organic traffic that converts.', href: '/service-seo' },
  { icon: 'fas fa-bullhorn', title: 'Social Media Marketing', desc: 'Content and campaigns that turn followers into customers.', href: '/service-social-media' },
  { icon: 'fas fa-pencil-ruler', title: 'UI/UX Design', desc: 'Beautiful, intuitive and user-centered designs.', href: '/service-ui-ux-design' },
  { icon: 'fas fa-palette', title: 'Branding & Identity', desc: 'Build a brand that stands out and connects with people.', href: '/service-branding' },
  { icon: 'fas fa-robot', title: 'AI Agents', desc: 'An assistant that replies to customers on WhatsApp, day and night.', href: '/service-ai-agents', isNew: true },
  { icon: 'fas fa-microchip', title: 'AI Software', desc: 'AI features inside your website, app or business software.', href: '/service-ai-software', isNew: true },
  { icon: 'fas fa-building', title: 'Office Management', desc: 'Attendance, tasks, clients and bills in one system.', href: '/service-office-management', isNew: true },
  { icon: 'fas fa-cube', title: '3D Models & Printing', desc: 'Your idea as a 3D model, and as a real printed object.', href: '/service-3d-printing', isNew: true },
];

// The rest of the site, so every page can be reached from here.
const pages = [
  { label: 'Packages & Prices', href: '/pricing' },
  { label: 'All Services', href: '/page-services' },
  { label: 'How We Work', href: '/page-services-details' },
  { label: 'Portfolio', href: '/portfolio-masonry' },
  { label: 'About Us', href: '/page-about' },
  { label: 'Our Team', href: '/page-team' },
  { label: 'Blog', href: '/blog-grid-3column' },
  { label: 'FAQs', href: '/page-FAQ' },
  { label: 'Contact', href: '/page-contact' },
];

// New services fill one row of four, the rest follow in rows of three.
const ordered = [...services.filter((s) => s.isNew), ...services.filter((s) => !s.isNew)];

const delays = ['rd-delay-1','rd-delay-2','rd-delay-3','rd-delay-4','rd-delay-5','rd-delay-6'];

export default function Services() {
  return (
    <section className="rd-section rd-services">
      <div className="container">
        <div className="row align-items-end mb-50">
          <div className="col-lg-6 rd-reveal-left">
            <p className="rd-section-tag">WHAT WE DO</p>
            <h2 className="rd-section-title">Our <span>Services</span></h2>
          </div>
          <div className="col-lg-6 text-lg-end rd-reveal-right">
            <a href="/page-services" className="rd-more-btn">
              View All Services <span>→</span>
            </a>
          </div>
        </div>

        <div className="row g-4">
          {ordered.map((s, i) => (
            <div key={i} className={`${s.isNew ? 'col-lg-3' : 'col-lg-4'} col-md-6 rd-reveal ${delays[i % delays.length]}`}>
              <div className="rd-service-card">
                {s.isNew && <span className="rd-new">New</span>}
                <div className="rd-service-icon">
                  <i className={s.icon}></i>
                </div>
                <h5>{s.title}</h5>
                <p>{s.desc}</p>
                <a href={s.href} className="rd-service-explore" aria-label={`Explore ${s.title}`}>
                  EXPLORE <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <nav className="rd-explore-all" aria-label="Explore all pages">
          <b>Explore more</b>
          {pages.map((p) => <a key={p.href} href={p.href}>{p.label}</a>)}
        </nav>
      </div>
    </section>
  );
}
