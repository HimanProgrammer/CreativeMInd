import './admin.css';
import AdminProviders from './AdminProviders';

export const metadata = {
  title: 'Creative Mind Admin',
  // Makes the panel installable on phones ("Add to Home screen").
  manifest: '/admin.webmanifest',
  icons: { apple: '/admin-app/icon-192.png' },
  appleWebApp: { capable: true, title: 'CM Admin', statusBarStyle: 'black' },
  robots: { index: false, follow: false },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0d0d1a',
};

export default function AdminLayout({ children }) {
  return (
    <div className="adm-root">
      <AdminProviders>{children}</AdminProviders>
    </div>
  );
}
