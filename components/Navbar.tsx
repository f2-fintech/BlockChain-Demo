'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV_ITEMS = [
  { href: '/blockchain/hash', label: 'Hash' },
  { href: '/blockchain/block', label: 'Block' },
  { href: '/blockchain/blockchain', label: 'Blockchain' },
  { href: '/blockchain/distributed', label: 'Distributed' },
  { href: '/blockchain/tokens', label: 'Tokens' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar navbar-fixed-top fintech-navbar">
      <div className="container">
        <div className="navbar-header">
          <button
            className={`navbar-toggle ${open ? '' : 'collapsed'}`}
            type="button"
            aria-expanded={open}
            aria-controls="navbar"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar" />
            <span className="icon-bar" />
            <span className="icon-bar" />
          </button>
          <Link className="navbar-brand" href="/" onClick={() => setOpen(false)}>
            <img className="fintech-logo-img" src="/images/fintech-logo.png" alt="FINTECH Logo" />
          </Link>
        </div>
        <div id="navbar" className={`navbar-collapse collapse ${open ? 'in' : ''}`}>
          <ul className="nav navbar-nav navbar-right">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} className={active ? 'active' : undefined}>
                  <Link href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
