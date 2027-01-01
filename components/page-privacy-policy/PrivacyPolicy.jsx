import React from 'react';
import Legal from './Legal';

const SECTIONS = [
  { h: 'Information you give us', p: ['When you fill in our form, call, email or message us on WhatsApp or Instagram, or answer a form in one of our ads, we receive what you share. This can include:'],
    list: ['Your name, phone number and email address', 'Your business name and the service or package you chose', 'Your message, files, photos, sketches or 3D files for a project'] },
  { h: 'Information collected automatically', p: ['When you visit this website, we and the tools listed below may collect your IP address, device and browser type, the pages you open, the buttons you tap, and the ad or link that brought you here. We keep that last detail in your browser for up to 30 days so we know which ads work.'] },
  { h: 'Meta, Google and other tools', p: ['We use these services to run the website and our advertising. Each one handles data under its own privacy policy.'],
    list: [
      'Meta Pixel (Facebook and Instagram): tells us when a visitor from an ad views a page, taps Call or WhatsApp, or sends an enquiry. Meta may use this to measure ads and show you relevant ads.',
      'Google Analytics and Google Ads: show us how visitors use the website and which ads bring enquiries.',
      'FormSubmit: delivers our contact form to our email inbox.',
      'Google Firebase and Supabase: store enquiries and website content.',
      'Vercel: hosts this website.',
      'WhatsApp, Instagram and YouTube: open when you message us or watch our videos.',
    ] },
  { h: 'How we use your information', list: ['To reply to you and prepare a quote', 'To deliver, support and bill the work you order', 'To measure and improve our website and ads', 'To send offers, only if you agreed to receive them', 'To prevent misuse and meet legal duties'] },
  { h: 'Cookies and your choices', p: ['Cookies and similar storage are used by this website, Meta and Google. You can block or delete them in your browser settings. The website will still work.', 'To control ads, open Ad preferences in your Facebook or Instagram settings, or visit myadcenter.google.com for Google.'] },
  { h: 'AI services', p: ['If you order an AI agent or AI software, the messages or documents it handles are sent to the AI provider chosen for your project so that it can answer. We agree on this with you before the work starts.'] },
  { h: 'Sharing', p: ['We do not sell your personal information. We share it only with the services above, with vendors who need it for your order (for example a printer or courier), or when the law requires it.'] },
  { h: 'Storage and security', p: ['We keep enquiries and project records for as long as they are needed for your project, accounts, support or legal duties, and then delete them. We take reasonable steps to protect your information, but no website or online service can be completely secure. Please do not send passwords or card details through our form.'] },
  { h: 'Your rights', p: ['You can ask us to show, correct or delete your personal information, or withdraw your consent, by contacting us below. We may need to confirm it is you. Some records, such as invoices, may have to be kept by law.'] },
  { h: 'Children', p: ['Our services are for businesses and adults. We do not knowingly collect information from anyone under 18. If you think a child has sent us information, please tell us and we will delete it.'] },
  { h: 'Changes', p: ['If we change this policy, the new version will be posted here with a new date.'] },
];

export default function PrivacyPolicy() {
  return (
    <Legal
      tag="Privacy Policy" title="Your Privacy Matters" updated="1 January 2027" sections={SECTIONS}
      intro="This policy explains what information Creative Mind IT Solutions collects when you visit our website, contact us or respond to our ads, and how we use it."
    />
  );
}
