import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import PrivacyPolicy from '@/components/page-privacy-policy/PrivacyPolicy';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Creative Mind IT Solutions collects, uses and protects your information.',
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/assets/css/redesign.css',
    ]),
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="redesign">
      <CustomCursor />
      <Navbar />
      <main className="rd-legal">
        <PrivacyPolicy />
      </main>
      <Footer />
    </div>
  );
}
