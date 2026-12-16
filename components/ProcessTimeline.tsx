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
          <span className="inline-flex size-9 items-center justify-center rounded-full border border-blue-200 bg-blue-50 font-mono text-sm font-bold text-[#2563EB]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="mt-3.5 font-display text-lg font-bold text-[#0F172A]">{title}</h3>
          <p className="mt-1.5 text-sm leading-6 text-[#475569]">{description}</p>
        </li>
      ))}
    </ol>
  );
}
