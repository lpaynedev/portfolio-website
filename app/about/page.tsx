import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Link from "next/link";
import { profileMetadata } from "../profileMetadata";

export const metadata = profileMetadata(
  "About Luke Payne | Backend Software Engineer",
  "How I work on Python services and TypeScript products, teach computer science and test answers from local language models.",
  "/about/",
);

export default function About() {
  return <div className="portfolio-shell"><Navigation />
    <main id="main-content" className="portfolio-content container">
      <article className="engineering-heading engineering-prose">
        <p className="eyebrow">About / Luke Payne</p>
        <h1>I build software and teach people how it works.</h1>
        <p>I’m a backend software engineer in Virginia. At ADNET Systems I built and tested Python services and APIs. At Verint I shipped TypeScript and Node.js features for a B2B SaaS product. Modernizing the older code and fixing bugs made the product easier to maintain.</p>
        <p>I’ve tutored computer science since May 2022. When a program behaves unexpectedly, I ask the student to step through it and find the first place where the result differs from their prediction.</p>
        <p>I ask a similar question when I test software. In my <Link href="/projects/llm-tool-calling-lab/#benchmark">LLM Tool Calling Lab</Link>, a model ran two methods correctly, then repeated the first result when asked to compare them. Saving both outputs made the mistake visible.</p>
        <p>I also studied music. My <Link href="/projects/fuguely/">Fuguely prototype</Link> examines a familiar scheduling problem for teachers. When a student cancels one lesson, what happens to that time slot and to the rest of the term?</p>
        <div className="case-links"><Link href="/resume/">Professional experience →</Link><Link href="/projects/">Independent projects →</Link><Link href="/contact/">Get in touch →</Link></div>
      </article>
    </main><Footer /></div>;
}
