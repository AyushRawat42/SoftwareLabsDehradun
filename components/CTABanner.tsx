import Link from 'next/link';

type CTABannerProps = {
  title: string;
  description?: string;
  actionLabel: string;
  href?: string;
};

export default function CTABanner({
  title,
  description,
  actionLabel,
  href = '/contact',
}: CTABannerProps) {
  return (
    <section className="flex flex-col items-start justify-between gap-5 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:p-7">
      <div>
        <h2 className="font-display text-lg font-bold text-[#0F2D54] sm:text-xl">{title}</h2>
        {description ? <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p> : null}
      </div>
      <Link
        href={href}
        className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#0F2D54] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143e74]"
      >
        {actionLabel}
      </Link>
    </section>
  );
}
