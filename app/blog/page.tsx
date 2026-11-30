import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";

export const metadata: Metadata = {
  title: "Writing Archive | Luke Payne",
  description: "Find current experiments, earlier engineering notes, and the Ideas archive.",
  alternates: {
    canonical: "/lab/",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function BlogArchive() {
  return (
    <div className="portfolio-shell">
      <Navigation />

      <main id="main-content" className="portfolio-content container">
        <section data-screen-label="Blog Archive" className="py-12 md:py-16">
          <div className="flex flex-col gap-3 border-t-2 border-[var(--ink)] pt-5 md:flex-row md:items-baseline md:justify-between">
            <h1 className="text-4xl font-bold uppercase md:text-5xl">Writing has moved</h1>
          </div>

          <div className="mt-8 grid gap-6 border-y-2 border-[var(--ink)] py-6 md:grid-cols-[1fr_auto] md:items-center">
            <p className="max-w-3xl text-sm leading-7 text-[var(--muted)]">
              Writing &amp; Experiments brings together current project articles, earlier engineering notes, and the Ideas archive.
            </p>
            <Link href="/lab" className="mono-button primary">
              Go to Writing &amp; Experiments
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
