import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { TrackedAnchor, TrackedLink } from '@/components/analytics/TrackedLink';
import {
  companyLinks,
  industryLinks,
  seoAeoFooterLinks,
  serviceLinks,
  solutionLinks,
} from '@/lib/site-navigation';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1B34] pb-20 pt-14 text-white sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Software Lab home">
              <BrandLogo />
            </Link>
            <p className="max-w-sm text-sm leading-6 text-slate-300">
              Dehradun’s dedicated SEO &amp; AI Search (AEO) specialist agency helping colleges, clinics, and academies turn local searches into daily inquiries.
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
              Dehradun, Uttarakhand · SEO &amp; AEO Specialists
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-200">
              SEO &amp; AI Search
            </p>
            <ul className="space-y-2.5">
              {seoAeoFooterLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  {link.href === '/#audit-form' ? (
                    <TrackedLink
                      className="text-sm text-slate-300 transition-colors hover:text-[#38BDF8]"
                      href={link.href}
                      eventName="cta_click"
                      eventParams={{ location: 'footer' }}
                    >
                      {link.label}
                    </TrackedLink>
                  ) : (
                    <Link className="text-sm text-slate-300 transition-colors hover:text-[#38BDF8]" href={link.href}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-200">
              Additional Engineering &amp; Marketing Capabilities
            </p>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-[#38BDF8]" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-200">
              Industries &amp; Solutions
            </p>
            <ul className="space-y-2.5">
              {[...industryLinks, ...solutionLinks].map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-[#38BDF8]" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mb-3 mt-6 text-xs font-bold uppercase tracking-wider text-slate-200">
              Company
            </p>
            <ul className="space-y-2.5">
              {[...companyLinks, { href: '/services', label: 'All Capabilities' }, { href: '/contact', label: 'Contact' }].map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-[#38BDF8]" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-200">
              Talk to our team
            </p>
            <address className="space-y-4 text-sm not-italic text-slate-300">
              <Link href="/dehradun" className="flex items-start gap-2 transition-colors hover:text-[#38BDF8]">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#38BDF8]" />
                Dehradun, Uttarakhand, India
              </Link>
              <TrackedAnchor
                className="flex items-center gap-2 transition-colors hover:text-[#38BDF8]"
                href="tel:+919870871386"
                eventName="phone_click"
                eventParams={{ location: 'footer' }}
              >
                <Phone aria-hidden="true" className="size-4 shrink-0 text-[#38BDF8]" />
                +91 98708 71386
              </TrackedAnchor>
              <a className="flex items-center gap-2 break-all transition-colors hover:text-[#38BDF8]" href="mailto:softwarelabdehradun@gmail.com">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-[#38BDF8]" />
                softwarelabdehradun@gmail.com
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} The Software Lab. All rights reserved.</p>
          <p>SEO, Answer Engine Optimization (AEO) &amp; software engineering from Dehradun, India.</p>
        </div>
      </div>
    </footer>
  );
}
