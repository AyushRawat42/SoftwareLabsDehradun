'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { trackEvent } from '@/lib/analytics';
import { capabilityDropdownLinks, seoAeoNavLinks } from '@/lib/site-navigation';

function isActive(pathname: string, href: string) {
  if (href.startsWith('/#')) return false;
  return href === '/' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  const servicesActive =
    pathname.startsWith('/services') ||
    pathname.startsWith('/industries/') ||
    pathname.startsWith('/solutions/');

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1B34]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="Software Lab home"
          onClick={closeMenus}
        >
          <BrandLogo />
        </Link>

        {/* Mobile compact header CTA + menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/#audit-form"
            onClick={() => {
              trackEvent('cta_click', { location: 'navbar', page_path: pathname });
              closeMenus();
            }}
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1D4ED8]"
          >
            <span>Free SEO Audit</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Link>

          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10"
            aria-expanded={mobileOpen}
            aria-controls="primary-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>

        {/* Desktop & mobile drawer navigation */}
        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${
            mobileOpen
              ? 'absolute inset-x-0 top-full block max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-white/10 bg-[#0B1B34] px-4 pb-6 pt-3 shadow-2xl'
              : 'hidden'
          } lg:static lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-4 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <ul className="flex flex-col gap-1 lg:mx-auto lg:flex-row lg:items-center lg:gap-0.5 xl:gap-1.5">
            {seoAeoNavLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenus}
                  aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                  className={`block whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                    isActive(pathname, link.href)
                      ? 'bg-white/10 text-[#38BDF8]'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li className="group relative">
              <details ref={detailsRef}>
                <summary
                  className={`flex cursor-pointer list-none items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors marker:hidden [&::-webkit-details-marker]:hidden ${
                    servicesActive
                      ? 'bg-white/10 text-[#38BDF8]'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>All Services</span>
                  <ChevronDown aria-hidden="true" className="size-3.5 opacity-80" />
                </summary>
                <ul className="mt-1 space-y-1 pl-3 lg:invisible lg:absolute lg:left-0 lg:top-full lg:mt-1 lg:min-w-72 lg:rounded-xl lg:border lg:border-white/15 lg:bg-[#0F172A] lg:p-2 lg:pl-2 lg:opacity-0 lg:shadow-2xl lg:transition lg:group-hover:visible lg:group-hover:opacity-100 lg:group-focus-within:visible lg:group-focus-within:opacity-100">
                  {capabilityDropdownLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeMenus}
                        aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                        className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                          isActive(pathname, link.href)
                            ? 'bg-[#2563EB]/20 font-semibold text-[#38BDF8]'
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>

            <li>
              <Link
                href="/work"
                onClick={closeMenus}
                aria-current={isActive(pathname, '/work') ? 'page' : undefined}
                className={`block whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                  isActive(pathname, '/work')
                    ? 'bg-white/10 text-[#38BDF8]'
                    : 'text-slate-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                Work
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                onClick={closeMenus}
                aria-current={isActive(pathname, '/contact') ? 'page' : undefined}
                className={`block whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                  isActive(pathname, '/contact')
                    ? 'bg-white/10 text-[#38BDF8]'
                    : 'text-slate-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="mt-3 pt-3 border-t border-white/10 lg:mt-0 lg:border-0 lg:pt-0 lg:shrink-0">
            <Link
              href="/#audit-form"
              onClick={() => {
                trackEvent('cta_click', { location: 'navbar', page_path: pathname });
                closeMenus();
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-950/30 transition-colors hover:bg-[#1D4ED8] lg:w-auto"
            >
              <span>Free SEO Audit</span>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
