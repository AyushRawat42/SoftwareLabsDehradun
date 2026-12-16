import AuditCtaBand from '@/components/ui/AuditCtaBand';
import InnerPageHero from '@/components/ui/InnerPageHero';

type MarketingPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: Array<{
    title: string;
    description: string;
    points?: string[];
  }>;
};

export default function MarketingPage({
  title,
  description,
  sections,
}: MarketingPageProps) {
  return (
    <main className="overflow-x-clip bg-white text-[#0F172A]">
      <InnerPageHero
        title={title}
        description={description}
        primaryCta={{ label: 'Free SEO Audit', href: '/#audit-form' }}
        secondaryCta={{ label: 'Discuss Your Project', href: '/contact' }}
      />

      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {sections.map((section) => (
            <section
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
              key={section.title}
            >
              <h2 className="font-display text-xl font-bold text-[#0F172A]">{section.title}</h2>
              <p className="mt-3 leading-7 text-[#475569]">{section.description}</p>
              {section.points ? (
                <ul className="mt-4 space-y-2 text-sm leading-6 text-[#475569]">
                  {section.points.map((point) => (
                    <li className="flex gap-2" key={point}>
                      <span aria-hidden="true" className="font-bold text-[#2563EB]">
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </section>

      <AuditCtaBand />
    </main>
  );
}
