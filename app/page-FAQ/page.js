import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import ScrollReveal from '@/components/home-redesign/ScrollReveal';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import CTABanner from '@/components/home-redesign/CTABanner';
import { FAQS, PACKAGE_FAQS } from '@/common/faqs';

export const metadata = {
  title: 'FAQs: Website Cost, Time and Packages',
  description: 'How much a website costs, how long it takes and how to select a package. Answers from Creative Mind IT Solutions, Pune.',
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/assets/css/redesign.css',
    ]),
  },
};

export default function FAQPage() {
  return (
    <div className="redesign">
      <CustomCursor />
      <ScrollReveal />
      <Navbar />
      <main>
        <section className="rd-section rd-faq">
          <div className="container">
            <h1 className="rd-section-title">Questions, <span>answered</span></h1>
            {[...PACKAGE_FAQS, ...FAQS].map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p className="no-anim">{f.a}</p>
              </details>
            ))}
            <a href="/pricing/" className="pk-main rd-faq-cta">See packages</a>
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
