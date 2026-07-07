import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

/**
 * Application metadata for SEO and social sharing.
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: 'Niti - Smart Bharat Civic Companion',
  description: 'AI-Powered Civic Companion for Government Services, empowering citizens of India with instant access to schemes, services, and issue reporting.',
  keywords: 'India, government services, civic companion, AI assistant, Aadhaar, DigiLocker, schemes',
  openGraph: {
    title: 'Niti - Smart Bharat Civic Companion',
    description: 'AI-Powered Civic Companion for Government Services, empowering citizens of India.',
    type: 'website',
  },
};

/**
 * Root layout component for the Niti application.
 * Provides the application shell with header, main content area, and footer.
 * Implements skip navigation and semantic landmark roles for full accessibility.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Page content rendered within the layout.
 * @returns {JSX.Element} The root HTML layout.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="layout-wrapper">
          <header className="header" role="banner">
            <div className="header-container">
              <h1 aria-label="Niti - Smart Bharat Civic Companion">
                <span aria-hidden="true">🇮🇳</span> Niti
              </h1>
              <button
                className="lang-switch"
                aria-label="Switch language between English and Hindi"
                type="button"
              >
                English / हिन्दी
              </button>
            </div>
          </header>
          <main id="main-content" className="main-content" role="main">
            {children}
          </main>
          <footer className="footer" role="contentinfo">
            <p>&copy; 2026 Smart Bharat Challenge. Designed for Citizens.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
