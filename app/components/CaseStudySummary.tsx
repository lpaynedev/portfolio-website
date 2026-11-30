import type { ReactNode } from 'react';

type CaseStudySummaryProps = {
  id?: string;
  title?: string;
  built: ReactNode;
  verified: ReactNode;
  inspect: ReactNode;
};

export default function CaseStudySummary({
  id,
  title = 'At a glance',
  built,
  verified,
  inspect,
}: CaseStudySummaryProps) {
  const headingId = (id ?? 'case-study-summary') + '-title';
  return (
    <section id={id} aria-labelledby={headingId} className="mb-8 rounded-md border border-[var(--line)] bg-[var(--white)] p-5 sm:p-6">
      <h2 id={headingId} className="mb-4 text-lg font-semibold text-[var(--ink)]">{title}</h2>
      <dl className="grid gap-4 text-sm leading-6 md:grid-cols-3 md:gap-6">
        <div>
          <dt className="font-semibold text-[var(--ink)]">What I built</dt>
          <dd className="mt-1 text-[var(--muted)]">{built}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--ink)]">What I verified</dt>
          <dd className="mt-1 text-[var(--muted)]">{verified}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--ink)]">What you can inspect</dt>
          <dd className="mt-1 text-[var(--muted)]">{inspect}</dd>
        </div>
      </dl>
    </section>
  );
}
