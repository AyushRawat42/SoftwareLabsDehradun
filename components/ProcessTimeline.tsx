type ProcessTimelineProps = {
  steps: ReadonlyArray<{ title: string; description: string }>;
};

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, description }, index) => (
        <li key={title} className="rounded-xl border border-slate-200 bg-white p-4">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#10A5B5]/10 text-sm font-bold text-[#0d8592]">
            {index + 1}
          </span>
          <h3 className="mt-3 font-display font-bold text-[#0F2D54]">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
        </li>
      ))}
    </ol>
  );
}
