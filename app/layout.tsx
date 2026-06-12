import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Kampungplus',
  description: 'Companionship platform for seniors',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <header className="site-header">
            <div>
              <Link href="/" className="site-brand">
                Kampungplus
              </Link>
              <p className="site-tagline">Senior companionship pilot</p>
            </div>
            <nav className="site-nav" aria-label="Primary">
              <Link href="/senior">Senior</Link>
              <Link href="/companion">Companion</Link>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/corporate">Corporate</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
