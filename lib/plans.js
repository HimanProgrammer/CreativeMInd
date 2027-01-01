// ─────────────────────────────────────────────────────────────
//  PRICING PLANS — edit prices / features here only.
//  Used by the homepage, the /pricing page and the contact form.
// ─────────────────────────────────────────────────────────────
import { SITE } from '@/lib/siteConfig';

export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    desc: 'Perfect for small businesses',
    price: '14,999',
    maxPages: 5,
    features: ['5 Pages Website', 'Responsive Design', 'Basic SEO', 'Support'],
  },
  {
    id: 'business',
    name: 'Business',
    desc: 'Best for growing businesses',
    price: '24,999',
    maxPages: 15,
    features: ['Up to 15 Pages', 'Responsive Design', 'Advanced SEO', 'Priority Support'],
    popular: true,
  },
  {
    id: 'custom',
    name: 'Custom',
    desc: 'For complex & custom solutions',
    price: null, // null = "Let's Talk"
    maxPages: Infinity,
    features: ['Unlimited Pages', 'Custom Features', 'Dedicated Support', 'Scalable Solution'],
  },
];

export const getPlan = (id) => PLANS.find((p) => p.id === id) || null;

// "Starter plan (₹14,999)" / "Custom plan"
export const planLabel = (p) => `${p.name} plan${p.price ? ` (₹${p.price})` : ''}`;

// The page slider stops here; the last step means "20 or more".
export const PAGES_MAX = 20;
export const pagesLabel = (n) => `${n >= PAGES_MAX ? `${PAGES_MAX}+` : n} ${n === 1 ? 'page' : 'pages'}`;

// The plan that fits what the visitor asked for.
export const planFor = (pages, features) =>
  features ? getPlan('custom') : PLANS.find((p) => pages <= p.maxPages);

export const planHref = (p, pages, features) =>
  `/page-contact/?plan=${p.id}${pages ? `&pages=${pages}` : ''}${features ? '&features=1' : ''}#enquiry`;

export const planWhatsApp = (p, pages, features) =>
  `https://wa.me/${SITE.phoneTel.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hi Creative Mind, I want the ${planLabel(p)} for my business.${pages ? ` I need ${pagesLabel(pages)}.` : ''}${features ? ' I also need a shop, booking or app.' : ''}`,
  )}`;
