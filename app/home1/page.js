import generateStylesheetObject from '@/common/generateStylesheetsObject';

import '@/components/home1/home1.css';
import Home1Nav from '@/components/home1/Home1Nav';
import Home1Hero from '@/components/home1/Home1Hero';
import Home1Work from '@/components/home1/Home1Work';

import ScrollReveal from '@/components/home-redesign/ScrollReveal';
import Brands from '@/components/home-redesign/Brands';
import Services from '@/components/home-redesign/Services';
import BestWork from '@/components/home-redesign/BestWork';
import Reels from '@/components/home-redesign/Reels';
import WhyUs from '@/components/home-redesign/WhyUs';
import HowWeWork from '@/components/home-redesign/HowWeWork';
import Stats from '@/components/home-redesign/Stats';
import Testimonials from '@/components/home-redesign/Testimonials';
import CTABanner from '@/components/home-redesign/CTABanner';
import Footer from '@/components/home-redesign/Footer';

export const metadata = {
  title: 'CreativeMind IT Solutions — Ideas into impact',
  description: 'Websites, mobile apps, branding and digital marketing — built to grow. Creative Mind IT Solutions.',
  alternates: { canonical: '/home1' },
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/assets/css/redesign.css',
      'https://fonts.googleapis.com/css?family=Poppins:300,400,500,600,700,800&display=swap',
      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap',
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap',
    ]),
  },
};

export default function Home1() {
  return (
    <div className="h1-root redesign" style={{ margin: 0, padding: 0 }}>
      <ScrollReveal />
      <Home1Nav />
      <main>
        <Home1Hero />
        <Home1Work />
        <div id="h1-next" className="h1-after">
          <Brands />
          <Services />
          <BestWork />
          <Reels />
          <WhyUs />
          <HowWeWork />
          <Stats />
          <Testimonials />
          <CTABanner />
        </div>
      </main>
      <div className="h1-after">
        <Footer />
      </div>
    </div>
  );
}
