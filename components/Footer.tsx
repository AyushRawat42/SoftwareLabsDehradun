import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { companyLinks, industryLinks, serviceLinks, solutionLinks } from '@/lib/site-navigation';

export default function Footer() {
  return (
    <footer className="bg-slate-900 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="The Software Lab home">
              <BrandLogo />
            </Link>
            <p className="max-w-sm text-sm leading-6 text-slate-300">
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
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Industries</h2>
            <ul className="space-y-3">
              {industryLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Solutions</h2>
            <ul className="space-y-3">
              {solutionLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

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
            <address className="space-y-4 text-sm not-italic text-slate-300">
              <Link href="/dehradun" className="flex items-start gap-2 transition-colors hover:text-white">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-300" />
                Dehradun, Uttarakhand, India
              </Link>
              <a className="flex items-center gap-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href="tel:+919870871386">
                <Phone aria-hidden="true" className="size-4 shrink-0 text-blue-300" />
                +91 9870871386
              </a>
              <a className="flex items-center gap-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" href="mailto:softwarelabdehradun@gmail.com">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-blue-300" />
                softwarelabdehradun@gmail.com
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-700 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} The Software Lab. All rights reserved.</p>
          <p>Custom websites, software and digital marketing from Dehradun, India.</p>
        </div>
      </div>
    </footer>
  );
}
