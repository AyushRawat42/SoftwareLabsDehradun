import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type RelatedServicesProps = {
  links: ReadonlyArray<{ href: string; label: string }>;
};

export default function RelatedServices({ links }: RelatedServicesProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-blue-300 hover:text-[#2563EB]"
          >
            <span>{label}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 text-[#2563EB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
