import { profileMetadata } from "../profileMetadata";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { profile } from "../data/portfolio";

export const metadata = profileMetadata(
  "Contact Luke Payne | Remote Software Engineer in Virginia",
  "Contact Luke Payne about fully remote U.S. roles in Python backend development, general software engineering or applied AI and evaluation.",
  "/contact/",
);

export default function Contact() {
  return <div className="portfolio-shell"><Navigation />
    <main id="main-content" className="portfolio-content container py-8 md:py-12">
      <h1 className="border-t-2 border-[var(--ink)] pt-5 text-4xl font-bold uppercase">Get in touch</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8">I’m looking for a fully remote U.S. role in Python backend or general software engineering. I’m also interested in applied AI and LLM evaluation.</p>
      <p className="mt-3 text-sm text-[var(--muted)]">Based in Virginia · Individual contributor · Direct employment · No required travel</p>
      <div className="my-8 flex flex-wrap gap-3"><a href={`mailto:${profile.email}`} className="mono-button primary">Email {profile.email}</a><a href={profile.linkedin} className="mono-button">LinkedIn -&gt;</a><Link href="/resume/" className="mono-button">View résumé</Link></div>
      <p className="mb-8 text-sm leading-7 text-[var(--muted)]">For a role, please include the job description and whether your team hires in Virginia.</p>
    </main><Footer /></div>;
}
