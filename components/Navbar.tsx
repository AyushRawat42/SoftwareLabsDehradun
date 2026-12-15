'use client';

import Link from 'next/link';
<<<<<<< HEAD
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import BrandLogo from '@/components/BrandLogo';
import { capabilityDropdownLinks, seoAeoNavLinks } from '@/lib/site-navigation';

function isActive(pathname: string, href: string) {
  if (href.startsWith('/#')) return false;
  return href === '/' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}
=======
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navigationLinks = [
  { href: '/#seo-aeo', label: 'SEO & AEO' },
  { href: '/#paid-ads', label: 'Paid Ads & Tracking' },
  { href: '/#web-engineering', label: 'Web Engineering' },
  { href: '/#work', label: 'Case Studies' },
] as const;
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
<<<<<<< HEAD
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="The Software Lab home"
          onClick={closeMenus}
=======
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 rounded-sm text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label="Software Lab home"
          onClick={closeMenu}
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
        >
          Software Lab
        </Link>

        <button
          type="button"
<<<<<<< HEAD
          className="inline-flex size-10 items-center justify-center rounded-md border border-slate-200 text-[#0F172A] lg:hidden"
=======
          className="inline-flex size-10 items-center justify-center rounded-md border border-slate-200 text-slate-900 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:hidden"
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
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
<<<<<<< HEAD
          className={`${mobileOpen ? 'absolute inset-x-0 top-full block border-b border-slate-200 bg-white px-4 pb-5 pt-2 shadow-lg' : 'hidden'} lg:static lg:block lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-0.5 xl:gap-1">
            {seoAeoNavLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenus}
                  aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                  className={`block whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                    isActive(pathname, link.href)
                      ? 'text-[#0F172A] font-semibold'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
=======
          className={`${mobileOpen ? 'absolute inset-x-0 top-full block border-b border-slate-200 bg-white px-4 pb-5 pt-2 shadow-lg' : 'hidden'} lg:static lg:block lg:flex-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-center lg:gap-1">
            {navigationLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
                >
                  {label}
                </Link>
              </li>
            ))}
<<<<<<< HEAD

            <li className="group relative">
              <details ref={detailsRef}>
                <summary
                  className={`list-none cursor-pointer whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors marker:hidden [&::-webkit-details-marker]:hidden ${
                    pathname.startsWith('/services') ||
                    pathname.startsWith('/industries/') ||
                    pathname.startsWith('/solutions/')
                      ? 'text-[#0F172A] font-semibold'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  All Capabilities <span aria-hidden="true" className="ml-0.5 text-xs">▾</span>
                </summary>
                <ul className="mt-1 space-y-1 pl-3 lg:invisible lg:absolute lg:left-0 lg:top-full lg:mt-0 lg:min-w-68 lg:rounded-lg lg:border lg:border-slate-200 lg:bg-white lg:p-2 lg:pl-2 lg:opacity-0 lg:shadow-xl lg:transition lg:group-hover:visible lg:group-hover:opacity-100 lg:group-focus-within:visible lg:group-focus-within:opacity-100">
                  {capabilityDropdownLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeMenus}
                        aria-current={isActive(pathname, link.href) ? 'page' : undefined}
                        className="block rounded-md px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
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
                className={`block whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                  isActive(pathname, '/work')
                    ? 'text-[#0F172A] font-semibold'
                    : 'text-slate-600 hover:text-[#0F172A]'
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
                className={`block whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                  isActive(pathname, '/contact')
                    ? 'text-[#0F172A] font-semibold'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
=======
            <li className="pt-2 lg:hidden">
              <Link
                href="/contact"
                onClick={closeMenu}
                className="block rounded-md bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
              >
                Get Free Search Audit
              </Link>
            </li>

            <li className="pt-2 lg:pl-2 lg:pt-0">
              <Link
                href="/#audit-form"
                onClick={closeMenus}
                className="block whitespace-nowrap rounded-md bg-[#0F172A] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0d8592]"
              >
                Get Free AI Audit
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
