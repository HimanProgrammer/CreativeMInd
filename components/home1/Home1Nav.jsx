'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/siteConfig';

const PILLS = [
  { href: '/page-about', label: 'About' },
  { href: '/page-services', label: 'Services' },
  { href: '/portfolio-masonry', label: 'Work' },
];

const MENU = [
  { href: '/', label: 'Home' },
  { href: '/page-about', label: 'About' },
  { href: '/page-services', label: 'Services' },
  { href: '/service-branding', label: 'Branding' },
  { href: '/service-web-development', label: 'Websites' },
  { href: '/service-app-development', label: 'Mobile Apps' },
  { href: '/service-social-media', label: 'Digital Marketing' },
  { href: '/portfolio-masonry', label: 'Portfolio' },
  { href: '/page-contact', label: 'Contact' },
];

// Full logo lockup: real CM mark + CREATIVE MIND + — IT SOLUTIONS — + tagline
export function Lockup({ small = false }) {
  return (
    <span className={`h1-lockup${small ? ' is-small' : ''}`}>
      <img src="/assets/imgs/logo-light-03.png" alt="Creative Mind" />
      <span className="h1-lockup-sub">— IT SOLUTIONS —</span>
      <span className="h1-lockup-tag">Innovate | Implement | Inspire</span>
    </span>
  );
}

export default function Home1Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.h1-hero');
    const onScroll = () => {
      const end = hero ? hero.offsetTop + hero.offsetHeight - 80 : 400;
      setSolid(window.scrollY > end);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`h1-nav${solid ? ' is-solid' : ''}`}>
        <Link href="/home1" className="h1-brand" aria-label="Creative Mind IT Solutions home">
          <Lockup small />
        </Link>
        <div className="h1-nav-right">
          <nav className="h1-pills" aria-label="Primary">
            {PILLS.map((l, i) => (
              <Link key={l.href} href={l.href} className={`h1-pill${i === 0 ? ' is-active' : ''}`}>{l.label}</Link>
            ))}
          </nav>
          <button className="h1-menu" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="h1-overlay">
            Menu
          </button>
          <button className="h1-dots" onClick={() => setOpen(true)} aria-label="Open menu">
            <span /><span /><span /><span />
          </button>
        </div>
      </header>

      <div id="h1-overlay" className={`h1-overlay${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <button className="h1-close" onClick={() => setOpen(false)} aria-label="Close menu">Close</button>
        <div className="h1-overlay-inner">
          <ul>
            {MENU.map((l, i) => (
              <li key={l.href} style={{ transitionDelay: open ? `${0.05 + i * 0.04}s` : '0s' }}>
                <Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="h1-overlay-foot">
            <Lockup />
            <a href={SITE.phoneTel}>{SITE.phone}</a>
            <a href={SITE.emailHref}>{SITE.email}</a>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>
    </>
  );
}
