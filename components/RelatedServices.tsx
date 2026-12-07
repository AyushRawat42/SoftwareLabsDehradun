import Link from 'next/link';

type RelatedServicesProps = {
  links: ReadonlyArray<{ href: string; label: string }>;
};

export default function RelatedServices({ links }: RelatedServicesProps) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            className="block rounded-lg border border-slate-200 bg-white p-4 text-sm font-semibold text-[#0F2D54] transition-colors hover:border-[#10A5B5] hover:text-[#0d8592]"
          >
            {label} <span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
