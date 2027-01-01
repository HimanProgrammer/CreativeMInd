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

// Packages for the other services. `price` is the starting price (null shows
// "Let's Talk"), `unit` follows it, `monthly` is a running fee on top.
export const PACKAGES = [
  {
    id: 'website', tab: 'Website', icon: 'fas fa-laptop-code', subject: 'Website Development', plans: PLANS,
    sub: 'Slide to the number of pages you need. The right package lights up.',
  },
  {
    id: 'ai-agents', tab: 'AI Agents', icon: 'fas fa-robot', subject: 'AI Agent',
    note: 'WhatsApp message charges and AI usage above normal use are billed at actual cost.',
    sub: 'An assistant that answers your customers day and night, and passes real enquiries to you.',
    plans: [
      {
        id: 'ai-whatsapp', name: 'WhatsApp Agent', desc: 'For shops, clinics and banquets',
        price: '12,000', unit: ' setup', monthly: '2,000', tag: 'Start here',
        features: ['Answers common questions 24×7', 'Collects name, need and time', 'Hindi and English replies', 'Hands difficult questions to you'],
      },
      {
        id: 'ai-website', name: 'Website + Agent', desc: 'New website with the agent inside',
        price: '24,999', unit: ' setup', monthly: '2,000', tag: 'Save ₹2,000',
        features: ['5-page website included', 'Agent on website and WhatsApp', 'Trained on your services and prices', 'Enquiries saved in one place'],
      },
      {
        id: 'ai-custom', name: 'Custom Agent', desc: 'For your own workflow', price: null,
        features: ['Sales, support or office tasks', 'Connects to your sheets and software', 'You approve important actions', 'Built around how your team works'],
      },
    ],
  },
  {
    id: 'ai-software', tab: 'AI Software', icon: 'fas fa-microchip', subject: 'AI Software',
    note: 'The final quote depends on features. AI usage is paid to the AI provider at actual cost.',
    sub: 'Add AI to the software you already use, or build a new product around it.',
    plans: [
      {
        id: 'ais-addon', name: 'AI Add-on', desc: 'One AI feature in your website or software',
        price: '24,999', from: true, unit: '/feature', tag: 'Start here',
        features: ['Smart search, summary or chatbot', 'Works inside your current system', 'Your API keys stay private', 'Testing with your own data'],
      },
      {
        id: 'ais-app', name: 'AI App', desc: 'A complete AI-connected product',
        price: '59,999', from: true, unit: '/project',
        features: ['Web app with login and dashboard', 'AI connected to your data', 'Usage limits to control AI cost', 'Launch and handover support'],
      },
      {
        id: 'ais-custom', name: 'Custom', desc: 'Large or multi-team software', price: null,
        features: ['Several AI models and tools', 'Mobile app and API', 'User roles and permissions', 'Ongoing improvements'],
      },
    ],
  },
  {
    id: 'office', tab: 'Office Software', icon: 'fas fa-building', subject: 'Office Management System',
    note: 'The final quote depends on your modules. Hosting after the first year is extra.',
    sub: 'Attendance, tasks, clients and bills in one system made for your office.',
    plans: [
      {
        id: 'office-basic', name: 'Office Basic', desc: 'Small teams, up to 10 people',
        price: '29,999', from: true, unit: ' one time', tag: 'Start here',
        features: ['Attendance and leave', 'Tasks and deadlines', 'Notices and documents', 'Works on phone and computer'],
      },
      {
        id: 'office-pro', name: 'Office Pro', desc: 'Growing offices, up to 50 people',
        price: '49,999', from: true, unit: ' one time',
        features: ['Everything in Office Basic', 'Salary and expenses', 'Clients, quotations and invoices', 'Reports for the owner'],
      },
      {
        id: 'office-custom', name: 'Custom', desc: 'Built for your process', price: null,
        features: ['Many branches or departments', 'Stock, purchase or field staff', 'AI reports and reminders', 'Data moved from Excel'],
      },
    ],
  },
  {
    id: '3d', tab: '3D Model & Print', icon: 'fas fa-cube', subject: '3D Model / 3D Printing',
    note: 'The final price depends on size, detail and material. Delivery is extra.',
    sub: 'From an idea, photo or sketch to a 3D model, and to a real object in your hand.',
    plans: [
      {
        id: '3d-model', name: '3D Model', desc: 'Digital model for print, video or web',
        price: '1,499', from: true, unit: '/model',
        features: ['Made from photo, sketch or size', 'Preview images before final', 'STL, OBJ or GLB file', 'Changes before delivery'],
      },
      {
        id: '3d-both', name: 'Model + Print', desc: 'We design it and print it',
        price: '1,999', from: true, unit: '/piece', tag: 'Idea to object',
        features: ['3D model included', 'One printed piece', 'Choice of colour', 'Model file is yours to keep'],
      },
      {
        id: '3d-print', name: '3D Print', desc: 'You already have the file',
        price: '15', from: true, unit: '/gram',
        features: ['Send your STL or OBJ file', 'Price by weight and finish', 'Single piece or small batch', 'File checked before printing'],
      },
    ],
  },
];

// Every package, with the service it belongs to.
const ALL = PACKAGES.flatMap((g) => g.plans.map((p) => ({ ...p, group: g })));
export const getGroup = (id) => PACKAGES.find((g) => g.id === id) || null;
export const getPlan = (id) => ALL.find((p) => p.id === id) || null;

export const priceText = (p) => (p.price
  ? `${p.from ? 'from ' : ''}₹${p.price}${p.unit || ''}${p.monthly ? ` + ₹${p.monthly}/month` : ''}`
  : "Let's Talk");

// "Starter plan (₹14,999)" / "AI Agents: WhatsApp Agent (₹12,000 setup + ₹2,000/month)"
export const planLabel = (p) => {
  const group = p.group || ALL.find((x) => x.id === p.id)?.group;
  const name = !group || group.id === 'website' ? `${p.name} plan` : `${group.tab}: ${p.name}`;
  return `${name}${p.price ? ` (${priceText(p)})` : ''}`;
};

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
    `Hi Creative Mind, I am interested in the ${planLabel(p)}.${pages ? ` I need ${pagesLabel(pages)}.` : ''}${features ? ' I also need a shop, booking or app.' : ''}`,
  )}`;
