'use client';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/siteConfig';

const WA = `https://wa.me/${SITE.phoneTel.replace(/\D/g, '')}?text=${encodeURIComponent(
  'Hi Creative Mind, I saw your website and want to talk about my business.',
)}`;

// Lets Google Analytics and the Meta pixel count calls and WhatsApp chats as leads.
const lead = (method) => () => {
  window.gtag?.('event', 'generate_lead', { method });
  window.fbq?.('track', 'Contact', { method });
};

// Call / WhatsApp / Packages, always one tap away: a bottom bar on phones,
// two round buttons on larger screens. Styles are in app/globals.css.
export default function TalkBar() {
  const path = usePathname() || '';
  if (path.startsWith('/admin')) return null;
  return (
    <nav className="talkbar" aria-label="Talk to Creative Mind">
      <a href={SITE.phoneTel} onClick={lead('call')} className="talk-call">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
        <span>Call</span>
      </a>
      <a href={WA} target="_blank" rel="noreferrer" onClick={lead('whatsapp')} className="talk-wa">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.13-1.47-.72-1.7-.8-.22-.08-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.43.06-.65.3-.23.25-.86.85-.86 2.07s.88 2.4 1 2.56c.13.17 1.75 2.67 4.23 3.74 1.57.68 2.19.74 2.98.62.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z" /></svg>
        <span>WhatsApp</span>
      </a>
      <a href="/pricing/" className="talk-plans">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.4 11.6 12.4 2.6A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .6 1.4l9 9a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8zM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8z" /></svg>
        <span>Packages</span>
      </a>
    </nav>
  );
}
