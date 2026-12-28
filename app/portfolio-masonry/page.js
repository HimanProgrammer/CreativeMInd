import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import ScrollReveal from '@/components/home-redesign/ScrollReveal';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import Portfolio from '@/components/p-masonry/Portfolio';
import { getPortfolioItems } from '@/lib/portfolioItems';

export const revalidate = 300;

export const metadata = {
  title: 'Portfolio: Reels, Websites, Logos & Social Media Design',
  description:
    'Reels, client videos, websites, logos and social media designs made by Creative Mind IT Solutions, Pune.',
  alternates: { canonical: '/portfolio-masonry/' },
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/assets/css/redesign.css',
    ]),
  },
};

export default async function PortfolioMasonryPage() {
  const items = await getPortfolioItems();
  return (
    <div className="redesign">
      <CustomCursor />
      <ScrollReveal />
      <Navbar />
      <main>
        <Portfolio initialItems={items} />
      </main>
      <Footer />
    </div>
  );
}
