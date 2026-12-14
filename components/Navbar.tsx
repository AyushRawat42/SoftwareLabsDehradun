'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navigationLinks = [
  { href: '/#seo-aeo', label: 'SEO & AEO' },
  { href: '/#paid-ads', label: 'Paid Ads & Tracking' },
  { href: '/#web-engineering', label: 'Web Engineering' },
  { href: '/#work', label: 'Case Studies' },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-sm text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label="Software Lab home"
          onClick={closeMenu}
        >
          Software Lab
        </Link>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md border border-slate-200 text-slate-900 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${mobileOpen ? 'absolute inset-x-0 top-full block border-b border-slate-200 bg-white px-4 pb-5 pt-2 shadow-lg' : 'hidden'} lg:static lg:block lg:flex-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-center lg:gap-1">
            {navigationLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-2 lg:hidden">
              <Link
                href="/contact"
                onClick={closeMenu}
                className="block rounded-md bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Get Free Search Audit
              </Link>
            </li>
          </ul>
        </nav>
        <Link
          href="/contact"
          onClick={closeMenu}
          className="hidden shrink-0 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:inline-flex"
        >
          Get Free Search Audit
        </Link>
      </div>
    </header>
  );
}
