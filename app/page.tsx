import { profileMetadata } from "./profileMetadata";
import DraftArticleLink from "./components/DraftArticleLink";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";
import SiteLink from "./components/SiteLink";
import SelectedWork from "./components/SelectedWork";
import { StudioIntro, ProfessionalWork, FlagshipWork } from "./components/StudioSections";
import { getHomepageLabPublications } from "../lib/lab/publications";

export const metadata = profileMetadata(
  "Luke Payne | Backend Software Engineer | Python & TypeScript",
  "Python APIs at ADNET Systems and customer-facing software at Verint. Explore my professional experience, independent projects and LLM evaluations.",
  "/",
);

export default function Home() {
  const writing = getHomepageLabPublications(1);

  return (
    <div className="portfolio-shell">
      <Navigation />
      <main id="main-content" className="portfolio-content container">
        <StudioIntro />
        <ProfessionalWork />
        <FlagshipWork />
        <SelectedWork />
        <section className="writing-preview" aria-labelledby="writing-title">
          <h2 id="writing-title">Engineering notes</h2>
          <SiteLink href="/lab/evolutionary-coding-part-1/">Can a local model fix its own code? →</SiteLink>
          {writing.map((post) => (
            <SiteLink key={post.slug} href={`/lab/${post.slug}/`}>{post.title} →</SiteLink>
          ))}
          <DraftArticleLink />
          <SiteLink href="/lab/">All writing →</SiteLink>
        </section>
      </main>
      <Footer />
    </div>
  );
}
