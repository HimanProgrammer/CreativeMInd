import { PLANS } from '@/lib/plans';

const priced = PLANS.filter((p) => p.price)
  .map((p) => `${p.name} is ₹${p.price} per project (${p.features[0].toLowerCase()})`).join('. ');

export const PACKAGE_FAQS = [
  {
    q: 'How much does a website cost?',
    a: `${priced}. For online shops, booking systems and apps, choose Custom and we will send you a quote.`,
  },
  {
    q: 'How do I select a package?',
    a: 'Open the Pricing page, slide to the number of pages you need and tap Continue. Your package is filled in on the form, so you only add your contact details.',
  },
];

export const FAQS = [
  {
    q: 'How long does a typical project take?',
    a: 'A branding project takes 2–3 weeks. A website 4–6 weeks. A mobile app 8–16 weeks depending on features. We\'ll give you an accurate timeline after the discovery call.',
  },
  {
    q: 'Do you work with startups or only established businesses?',
    a: 'Both. We love helping startups find their identity and launch fast. We also help established businesses modernise their tech stack and digital presence.',
  },
  {
    q: 'What technologies do you use?',
    a: 'Next.js, React, Flutter, Firebase, Supabase, Node.js, and Tailwind CSS are our core stack. We choose the right tool for each project — not just our favourites.',
  },
  {
    q: 'Can you handle both design and development?',
    a: 'Yes — that\'s our biggest strength. One team owns strategy, design, and development end-to-end. No miscommunication between agency and dev shop.',
  },
];
