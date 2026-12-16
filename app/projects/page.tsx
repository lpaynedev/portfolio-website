import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import SelectedWork from "../components/SelectedWork";
import { FlagshipWork } from "../components/StudioSections";
import { profileMetadata } from "../profileMetadata";

export const metadata = profileMetadata(
  "Python, Product & Applied AI Projects | Luke Payne",
  "Independent engineering case studies on a Python search API, music lesson scheduling and LLM evaluation, with source code, tests and recorded results.",
  "/projects/",
);

export default function Projects() {
  return <div className="portfolio-shell">
    <Navigation />
    <main id="main-content" className="portfolio-content container">
      <header className="engineering-heading">
        <p className="eyebrow">Luke Payne / Project index</p>
        <h1>Engineering case studies</h1>
        <p>Follow a failed API request, a canceled music lesson or a model’s incorrect answer. Each study shows what I built and how I checked it.</p>
        <div className="case-links"><a href="#selected-work">Browse by date and focus ↓</a><a href="/resume/#experience">Professional experience →</a></div>
      </header>
      <FlagshipWork />
      <SelectedWork full />
    </main>
    <Footer />
  </div>;
}
