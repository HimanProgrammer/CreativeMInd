import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import Legal from '@/components/page-privacy-policy/Legal';

export const metadata = {
  title: 'Terms and Conditions',
  description: 'Terms for websites, apps, AI agents, office software, design and 3D printing by Creative Mind IT Solutions, Pune.',
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/assets/css/redesign.css',
    ]),
  },
};

const SECTIONS = [
  { h: 'Prices and quotes', p: ['Prices on this website are starting prices in Indian rupees for the work listed in each package. Your final price is confirmed in a written quote, which can be on email or WhatsApp. Taxes, if they apply, are shown in the quote.', 'Selecting a package on the website sends us an enquiry. It is not a payment or a confirmed order.'] },
  { h: 'Starting the work', p: ['Work starts after you approve the quote, make the first payment stated in it, and share the content we need, such as text, photos, logo and login access.', 'Delivery dates depend on receiving your content and feedback on time.'] },
  { h: 'Payments', p: ['The quote states the amount and time of each payment. Final files, source code or the live launch are handed over after full payment, unless we agree otherwise in writing.'] },
  { h: 'Changes', p: ['The quote states what is included and how many changes you get. New features or extra changes are quoted separately before we do them.'] },
  { h: 'Costs paid to others', p: ['Domain, hosting, paid plugins, stock images, SMS and WhatsApp message charges, AI usage, advertising budget, app store fees, courier and printing are not included unless the quote says so.'] },
  { h: 'Your content', p: ['You confirm that you have the right to use the text, photos, logos, designs and files you give us. You keep ownership of them.'] },
  { h: 'Ownership of the work', p: ['After full payment, you own the final design or website made for you. Ready-made tools, libraries, fonts and our reusable code stay with their owners, and you get the right to use them in your project.', 'We may show finished work in our portfolio. Tell us before the work starts if you want it kept private.'] },
  { h: 'AI agents and AI software', p: ['AI can make mistakes. Please test the answers and keep a person in charge of important decisions, payments, and medical, legal or financial advice. You are responsible for the information you give the agent and for following the rules of WhatsApp and other platforms.', 'The monthly fee covers the service in your quote. Either side can stop it with the notice stated there.'] },
  { h: 'Office management software', p: ['You are responsible for the correctness of the staff, salary and account data you enter, and for having permission to keep your staff details. Please check salary, tax and invoice figures with your accountant.'] },
  { h: '3D models and 3D printing', p: ['Small differences in colour, size and surface are normal in 3D printing. Printed pieces are made to order. Tell us within 3 days of receiving a piece if it is damaged or does not match what you approved, with photos, and we will repair or reprint it.', 'We do not print weapons or weapon parts, or copies of products or characters that you do not have the right to use. Printed parts are not certified for safety, medical or food use.'] },
  { h: 'Marketing and SEO', p: ['We work to improve your reach, ranking and leads, but results depend on Google, Meta, your market and your offer. We do not guarantee a fixed rank, number of followers, leads or sales.'] },
  { h: 'Cancellation and refunds', p: ['You can cancel at any time in writing. You pay for the work finished until then and for costs already paid to others. Any amount you paid above that is returned.', 'Approved prints, domains, licences and advertising spend cannot be refunded once ordered.'] },
  { h: 'Support', p: ['The support period is stated in your quote. It covers faults in our work. It does not cover new features, or problems caused by changes made by someone else or by a third-party service.'] },
  { h: 'Responsibility', p: ['We are not responsible for losses caused by third-party services, such as hosting, WhatsApp, Meta, Google or AI providers, being down or changing their rules. To the extent the law allows, our total responsibility for a project is limited to the amount you paid us for it.'] },
  { h: 'Using this website', p: ['Please do not misuse the website, try to enter private areas, or copy our designs and content without permission.'] },
  { h: 'Law', p: ['These terms follow the laws of India. If a dispute cannot be settled by talking to us, the courts in Pune, Maharashtra will handle it.'] },
  { h: 'Changes to these terms', p: ['We may update these terms. The terms in force on the day you approve your quote apply to that project.'] },
];

export default function TermsPage() {
  return (
    <div className="redesign">
      <CustomCursor />
      <Navbar />
      <main className="rd-legal">
        <Legal
          tag="Terms and Conditions" title="Terms of Our Work" updated="1 January 2027" sections={SECTIONS}
          intro="These terms apply when you use this website or order a service from Creative Mind IT Solutions. Your written quote or agreement gives the details of your project. If the two differ, the written quote or agreement applies."
        />
      </main>
      <Footer />
    </div>
  );
}
