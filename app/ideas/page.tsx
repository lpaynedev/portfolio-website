import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { ideas } from "../data/portfolio";

export const metadata: Metadata = {
  title: "Research & Ideas Archive | Luke Payne",
  description: "Earlier engineering notes on evaluation, observability, and responsible autonomy, with speculative essays archived separately.",
  alternates: {
    canonical: "/ideas/",
  },
};

const practicalSummary: Record<string, { label: string; description: string }> = {
  "OBS-001": {
    label: "Observability",
    description: "What to record so a person can reconstruct an agent run and tell where it went wrong.",
  },
  "EVAL-001": {
    label: "Evaluation",
    description: "Five checks for judging model output consistently, including what to look for beyond fluency.",
  },
  "SEC-001": {
    label: "Defensive systems design",
    description: "How to separate retrieved context from instructions and keep its origin visible during review.",
  },
};

export default function Ideas() {
  const practical = ideas.filter((idea) => practicalSummary[idea.id]);
  const archived = ideas.filter((idea) => !practicalSummary[idea.id]);
  return (
    <div className="portfolio-shell">
      <Navigation />
      <main id="main-content" className="portfolio-content container">
        <section data-screen-label="Ideas Archive" className="py-12 md:py-16">
          <header className="border-t-2 border-[var(--ink)] pt-5">
            <Link href="/lab/" className="accent-link inline-block py-2 text-sm font-semibold">Back to Writing &amp; Experiments</Link>
            <h1 className="mt-4 text-4xl font-bold uppercase md:text-5xl">Research &amp; Ideas Archive</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)]">
              Earlier notes on building systems people can inspect and evaluate. These are design arguments and working principles, not reports of completed experiments.
            </p>
          </header>

          <section className="mt-10 border-t-2 border-[var(--ink)] pt-5" aria-labelledby="practical-ideas">
            <h2 id="practical-ideas" className="text-xl font-bold uppercase">Engineering notes</h2>
            <ul className="mt-5 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {practical.map((idea) => (
                <li key={idea.id} className="grid gap-2 py-5 md:grid-cols-[150px_1fr] md:gap-6">
                  <span className="pt-1 text-xs font-semibold uppercase text-[var(--muted)]">{practicalSummary[idea.id].label}</span>
                  <div>
                    <h3><Link href={idea.href} className="accent-link inline-block py-1 text-lg font-semibold">{idea.title}</Link></h3>
                    <p className="mt-1 max-w-2xl text-sm leading-7 text-[var(--muted)]">{practicalSummary[idea.id].description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {archived.length ? <details className="mt-7 border-y border-[var(--rule)] py-3">
            <summary className="cursor-pointer py-2 text-sm font-semibold">Earlier speculative essays</summary>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Retained as historical thought experiments, not evidence or engineering guidance.</p>
            <ul className="mt-3 space-y-2">
              {archived.map((idea) => <li key={idea.id}><Link href={idea.href} className="accent-link inline-block py-1 text-sm">{idea.title}</Link></li>)}
            </ul>
          </details> : null}
        </section>
      </main>
      <Footer />
    </div>
  );
}
