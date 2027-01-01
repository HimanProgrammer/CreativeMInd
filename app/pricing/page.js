import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import ScrollReveal from '@/components/home-redesign/ScrollReveal';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import Pricing from '@/components/home-redesign/Pricing';
import CTABanner from '@/components/home-redesign/CTABanner';

export const metadata = {
  title: 'Website Packages and Prices in Pune',
  description: 'Website packages from ₹14,999 per project. Slide to the number of pages you need, pick a package and send your enquiry in a minute.',
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/assets/css/style.css',
      '/assets/css/redesign.css',
    ]),
  },
};

export default function PricingPage() {
  return (
    <div className="redesign">
      <CustomCursor />
      <ScrollReveal />
      <Navbar />
      <main>
        <div className="rd-pricing-page"><Pricing as="h1" /></div>
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
