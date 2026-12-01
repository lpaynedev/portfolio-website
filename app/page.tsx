import type { Metadata } from "next";
import DraftArticleLink from "./components/DraftArticleLink";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";
import SiteLink from "./components/SiteLink";
import { HomeSelectedWork, StudioIntro, SupportingWork } from "./components/StudioSections";
import { getHomepageLabPublications } from "../lib/lab/publications";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const writing = getHomepageLabPublications(2).filter(
    (post) => post.slug !== "llm-tool-calling-lab-first-release" && !post.slug.startsWith("openclaw-"),
  );

  return (
    <div className="portfolio-shell">
      <Navigation />
      <main id="main-content" className="portfolio-content container">
        <StudioIntro />
        <HomeSelectedWork />
        <SupportingWork exclude={["/projects/nasa-cmr-agent/", "/projects/autoagent/", "/projects/openclaw-evolutionary-lab/"]} />
        <section className="writing-preview" aria-labelledby="writing-title">
          <h2 id="writing-title">Notes from the work.</h2>
          <SiteLink href="/lab/evolutionary-coding-part-1/">Part One: Can a local model fix its own code? →</SiteLink>
          <DraftArticleLink />
          {writing.map((post) => (
            <SiteLink key={post.slug} href={`/lab/${post.slug}/`}>{post.title} →</SiteLink>
          ))}
          <SiteLink href="/lab/">All writing →</SiteLink>
        </section>
      </main>
      <Footer />
    </div>
  );
}
