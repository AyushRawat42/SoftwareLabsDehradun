import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import {
  companyLinks,
  industryLinks,
  seoAeoFooterLinks,
  serviceLinks,
  solutionLinks,
} from '@/lib/site-navigation';

export default function Footer() {
  return (
<<<<<<< HEAD
    <footer className="bg-[#0F172A] pb-24 pt-14 text-white sm:pb-14">
=======
    <footer className="bg-slate-900 py-14 text-white">
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="The Software Lab home">
              <BrandLogo />
            </Link>
            <p className="max-w-sm text-sm leading-6 text-slate-300">
<<<<<<< HEAD
              Dehradun’s dedicated SEO &amp; AI Search (AEO) specialist agency helping colleges, clinics, and academies turn local searches into daily inquiries.
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#10A5B5]">
              Dehradun, Uttarakhand · SEO &amp; AEO Specialists
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-200">
              SEO &amp; AI Search
            </h2>
            <ul className="space-y-2.5">
              {seoAeoFooterLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-200">
              Additional Engineering &amp; Marketing Capabilities
            </h2>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white" href={link.href}>
=======
              Engineering-led SEO, AEO, paid media, and high-speed Next.js rebuilds for ambitious businesses.
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
              Dehradun, Uttarakhand · Serving India and beyond
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Services</h2>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href={link.href}>
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

<<<<<<< HEAD
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-200">
              Industries &amp; Solutions
            </h2>
            <ul className="space-y-2.5">
              {[...industryLinks, ...solutionLinks].map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white" href={link.href}>
=======
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Industries</h2>
            <ul className="space-y-3">
              {industryLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href={link.href}>
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
<<<<<<< HEAD
            <h2 className="mb-3 mt-6 text-xs font-bold uppercase tracking-wider text-slate-200">
              Company
            </h2>
            <ul className="space-y-2.5">
              {[...companyLinks, { href: '/services', label: 'All Capabilities' }, { href: '/contact', label: 'Contact' }].map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white" href={link.href}>
=======
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Solutions</h2>
            <ul className="space-y-3">
              {solutionLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href={link.href}>
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

<<<<<<< HEAD
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-200">
              Talk to our team
            </h2>
=======
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Company</h2>
            <ul className="space-y-3">
              {[...companyLinks, { href: '/contact', label: 'Contact' }].map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Talk to our team</h2>
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
            <address className="space-y-4 text-sm not-italic text-slate-300">
              <Link href="/dehradun" className="flex items-start gap-2 transition-colors hover:text-white">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-300" />
                Dehradun, Uttarakhand, India
              </Link>
              <a className="flex items-center gap-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href="tel:+919870871386">
                <Phone aria-hidden="true" className="size-4 shrink-0 text-blue-300" />
                +91 9870871386
              </a>
<<<<<<< HEAD
              <a className="flex items-center gap-2 break-all hover:text-white" href="mailto:softwarelabdehradun@gmail.com">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-[#10A5B5]" />
=======
              <a className="flex items-center gap-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href="mailto:softwarelabdehradun@gmail.com">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-blue-300" />
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
                softwarelabdehradun@gmail.com
              </a>
            </address>
          </div>
        </div>

<<<<<<< HEAD
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
=======
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-700 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
>>>>>>> 780c6c4088c6a536933deb9baaa77b03e505fdbe
          <p>© {new Date().getFullYear()} The Software Lab. All rights reserved.</p>
          <p>SEO, Answer Engine Optimization (AEO) &amp; software engineering from Dehradun, India.</p>
        </div>
      </div>
    </footer>
  );
}
