import type { Metadata } from "next";
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SiteLink from '../components/SiteLink';
import { FlagshipWork, SupportingWork } from '../components/StudioSections';
import { projects } from '../data/portfolio';
export const metadata: Metadata = {
  title: "Projects | Luke Payne",
  description: "Selected software engineering work, local AI experiments, and project case studies.",
  alternates: { canonical: "/projects/" },
};

export default function Projects() { return <div className="portfolio-shell"><Navigation /><main id="main-content" className="portfolio-content container"><div className="py-10"><p className="eyebrow">Python / TypeScript / Local AI</p><h1 className="text-5xl mt-5">Software, models and useful interfaces.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">Start with the local AI research, browse illustrated case studies, or expand earlier work for smaller prototypes and their original scope.</p></div><FlagshipWork /><SupportingWork /><details className="archive-list"><summary>Earlier projects and background</summary>{projects.filter(p => ["autopycode", "document-qa-chatbot", "smart-image-insights", "fuguely"].includes(p.id)).map(p => <article key={p.id}><p className="eyebrow">{p.category} / {p.status}</p><h2 className="text-2xl mt-3">{p.title}</h2><p className="max-w-3xl my-4 leading-7 text-[var(--muted)]">{p.description}</p>{p.disclaimer && <p className="max-w-3xl text-sm leading-7 text-[var(--muted)]">{p.disclaimer}</p>}<SiteLink className="text-link" href={p.caseStudyUrl}>Read the case study →</SiteLink></article>)}</details></main><Footer /></div>; }
