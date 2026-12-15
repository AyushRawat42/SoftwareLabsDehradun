import Link from 'next/link';

const whatsappMessage = encodeURIComponent(
  'Hello Software Lab, I would like my free 3-minute AI Visibility & Local SEO audit.',
);

export default function FloatingAuditCta() {
  return (
    <>
      {/* Mobile: clean docked bottom action bar that never covers right-column body copy */}
      <aside
        aria-label="Quick audit and WhatsApp actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-6px_20px_rgba(15,23,42,0.08)] backdrop-blur-md sm:hidden"
      >
        <Link
          href="/#audit-form"
          className="inline-flex items-center justify-center rounded-md bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0d8592]"
        >
          Free AI Audit
        </Link>
        <a
          href={`https://wa.me/919870871386?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-md bg-[#25D366] px-3 py-2 text-xs font-semibold text-[#082c19] transition-colors hover:bg-[#1ebe5a]"
        >
          WhatsApp Us
        </a>
      </aside>

      {/* Tablet/Desktop: compact side-by-side floating pills */}
      <aside
        aria-label="Contact The Software Lab"
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2.5 sm:flex"
      >
        <Link
          href="/#audit-form"
          className="rounded-full bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#0d8592]"
        >
          Get Free AI Audit
        </Link>
        <a
          href={`https://wa.me/919870871386?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#082c19] shadow-lg transition-colors hover:bg-[#1ebe5a]"
        >
          WhatsApp Us
        </a>
      </aside>
    </>
  );
}
