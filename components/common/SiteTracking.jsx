'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track, rememberSource } from '@/lib/track';

// Service page -> name shown in Meta and Google reports.
const nameFor = (path) => {
  if (path.startsWith('/pricing')) return 'Pricing';
  const m = path.match(/^\/service-([a-z0-9-]+)/);
  return m ? m[1].replace(/-/g, ' ') : null;
};

export default function SiteTracking() {
  const path = usePathname() || '';

  useEffect(() => {
    rememberSource();
    // Every call, WhatsApp and email link on the site, wherever it is.
    const onClick = (e) => {
      const href = e.target.closest?.('a[href]')?.getAttribute('href') || '';
      const method = href.startsWith('tel:') ? 'call' : href.includes('wa.me/') ? 'whatsapp' : href.startsWith('mailto:') ? 'email' : null;
      if (method && !window.location.pathname.startsWith('/admin')) track('contact', { method });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    const name = nameFor(path);
    if (name) track('view', { content_name: name, content_category: name === 'Pricing' ? 'Packages' : 'Service' });
  }, [path]);

  return null;
}
