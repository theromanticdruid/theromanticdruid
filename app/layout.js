import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'The Romantic Druid',
  description: 'Exploring biblical history, archaeology, and the ancient world through a romantic lens.',
  keywords: ['biblical history', 'archaeology', 'ancient world', 'YouTube', 'The Romantic Druid'],
  openGraph: {
    title: 'The Romantic Druid',
    description: 'Exploring biblical history, archaeology, and the ancient world.',
    url: 'https://theromanticdruid.com',
    siteName: 'The Romantic Druid',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
