// Reports visitor actions to the Meta pixel and Google, and remembers which ad
// or link brought the visitor, so enquiries show where they came from.
// No name, phone, email or message text is ever passed to these functions.

const KEY = 'cm_source';
const KEEP_DAYS = 30;
const TAGS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

const META = { lead: 'Lead', contact: 'Contact', view: 'ViewContent' };
const GOOGLE = { lead: 'generate_lead', contact: 'contact', view: 'view_item' };

export function track(type, data = {}, eventID) {
  if (typeof window === 'undefined') return;
  window.fbq?.('track', META[type], data, eventID ? { eventID } : undefined);
  window.gtag?.('event', GOOGLE[type], data);
}

// Runs on landing. A new ad click replaces the old one; a plain visit does not.
export function rememberSource() {
  try {
    const q = new URLSearchParams(window.location.search);
    const found = Object.fromEntries(TAGS.map((t) => [t, (q.get(t) || '').slice(0, 120)]).filter(([, v]) => v));
    if (q.get('fbclid')) found.utm_source = found.utm_source || 'facebook / instagram';
    if (q.get('gclid')) found.utm_source = found.utm_source || 'google ads';
    if (!Object.keys(found).length) return;
    localStorage.setItem(KEY, JSON.stringify({ ...found, page: window.location.pathname, at: Date.now() }));
  } catch { /* storage blocked: enquiries still work, just without the source */ }
}

// "facebook / instagram · paid · Clinic offer", or "Direct / not known"
export function sourceText() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!s || Date.now() - s.at > KEEP_DAYS * 864e5) return 'Direct / not known';
    return `${TAGS.map((t) => s[t]).filter(Boolean).join(' · ')} (landed on ${s.page})`;
  } catch { return 'Direct / not known'; }
}
