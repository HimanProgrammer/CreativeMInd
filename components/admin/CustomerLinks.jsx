import { SITE } from '@/lib/siteConfig';

// What a customer wants from the app. These open the live website pages, so
// services and prices are edited in one place and always match.
const links = [
  { label: 'Services', icon: '🛠️', href: '/page-services/' },
  { label: 'Packages', icon: '🏷️', href: '/pricing/' },
  { label: 'Our Work', icon: '🖼️', href: '/portfolio-masonry/' },
  { label: 'WhatsApp', icon: '💬', href: `https://wa.me/${SITE.phoneTel.replace(/\D/g, '')}` },
];

export default function CustomerLinks({ title }) {
  return (
    <nav className="adm-customer" aria-label={title}>
      <h3>{title}</h3>
      <div>
        {links.map((l) => (
          <a key={l.href} href={l.href}><span aria-hidden="true">{l.icon}</span>{l.label}</a>
        ))}
      </div>
    </nav>
  );
}
