import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Niti - Smart Bharat Civic Companion',
  description: 'AI-Powered Civic Companion for Government Services, empowering citizens of India.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="layout-wrapper">
          <header className="header">
            <div className="header-container">
              <h1>🇮🇳 Niti</h1>
              <div className="lang-switch">English / हिन्दी</div>
            </div>
          </header>
          <main className="main-content">
            {children}
          </main>
          <footer className="footer">
            <p>&copy; 2026 Smart Bharat Challenge. Designed for Citizens.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
