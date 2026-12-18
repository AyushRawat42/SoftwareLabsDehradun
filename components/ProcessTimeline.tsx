type ProcessTimelineProps = {
  steps: ReadonlyArray<{ title: string; description: string }>;
};

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, description }, index) => (
        <li
          key={title}
          className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300"
        >
          <h3 className="font-display text-lg font-bold text-[#0F172A]">{title}</h3>
          <span className="mt-2.5 inline-flex size-8 items-center justify-center rounded-full border border-blue-200 bg-blue-50 font-mono text-xs font-bold text-[#2563EB]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className="mt-1.5 text-sm leading-6 text-[#475569]">{description}</p>
        </li>
      ))}
    </ol>
  );
}
