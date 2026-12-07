import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'FINTECH | Blockchain Technology Showcase',
  description: 'Interactive enterprise blockchain, cryptographic hashing, consensus, and ledger suite by FINTECH.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/fintech-logo.png" />
        <link rel="stylesheet" href="/blockchain/stylesheets/lib/bootstrap.min.css" />
        <link rel="stylesheet" href="/blockchain/stylesheets/lib/bootstrap-theme.min.css" />
        <link rel="stylesheet" href="/blockchain/stylesheets/lib/bootstrap-horizon.css" />
        <link rel="stylesheet" href="/blockchain/stylesheets/lib/ladda-themeless.min.css" />
        <link rel="stylesheet" href="/blockchain/stylesheets/lib/ie10-viewport-bug-workaround.css" />
        <link rel="stylesheet" href="/blockchain/stylesheets/blockchain.css" />
        <link rel="stylesheet" href="/blockchain/stylesheets/fintech.css" />
      </head>
      <body>
        <Navbar />
        <main className="fintech-main">{children}</main>
        <footer className="fintech-footer">
          <div className="container fintech-footer-inner">
            <span>
              <strong>FINTECH</strong> — Interactive Blockchain &amp; Ledger Architecture Showcase
            </span>
            {/* <span>Powered by NestJS + Next.js</span> */}
          </div>
        </footer>
      </body>
    </html>
  );
}
