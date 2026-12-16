import Image from "next/image";
import Link from "next/link";
import { experience, resumeDownloads } from "../data/portfolio";

const search = "https://github.com/lpaynedev/NASA_CMR_AGENT";
const cacheCheck = search + "/blob/d1ee72fcb48b214a039807dd9596d7433b7b07c8/tests/test_collection_cache.py";
const scores = "https://github.com/lpaynedev/llm-tool-calling-lab/blob/v0.1.0/RESULTS.md";

export function StudioIntro() {
  return (
    <section className="engineer-intro" aria-labelledby="hero-title">
      <div>
        <div className="engineer-id">
          <Image src="/images/headshot2026.webp" alt="" width={54} height={54} priority />
          <div><strong>Luke Payne</strong><span>Virginia, US · Open to fully remote roles</span></div>
        </div>
        <h1 id="hero-title">Backend software <em>engineer.</em></h1>
        <p className="engineer-lead">
          I built and tested <strong>Python APIs</strong> at ADNET Systems. At Verint, I shipped
          customer-facing features in <strong>TypeScript and Node.js</strong> and made a B2B SaaS product easier to maintain.
        </p>
        <div className="engineer-actions">
          <a className="primary-download" download href={resumeDownloads.backend}>Backend résumé <span>PDF ↓</span></a>
          <Link href="/resume/">Experience &amp; skills →</Link>
        </div>
        <p className="engineer-alt"><a download href={resumeDownloads.ai}>Applied AI résumé ↓</a><span aria-hidden="true">·</span><Link href="/projects/llm-tool-calling-lab/">LLM evaluation →</Link></p>
      </div>
      <aside className="engineer-sample" aria-labelledby="cache-check">
        <div className="sample-heading"><span>Independent project</span><span>Python / FastAPI</span></div>
        <h2 id="cache-check">One lookup for two searches.</h2>
        <p>My Earth science search API caches collection records. Here’s the test I use to check that it reuses them.</p>
        <figure>
          <div className="sample-trace" aria-hidden="true">
            <div><span>01</span><code>rain</code><span>→</span><strong>Look up C1</strong></div>
            <div><span>02</span><code>rain</code><span>→</span><strong>Reuse C1</strong></div>
          </div>
          <figcaption>Two runs with a test client make one collection ID lookup.</figcaption>
        </figure>
        <div className="sample-links"><a href={cacheCheck}>Read the test ↗</a><Link href="/projects/nasa-cmr-agent/">Case study →</Link></div>
      </aside>
    </section>
  );
}

export function ProfessionalWork() {
  return <section aria-labelledby="professional" className="work-block">
    <header className="work-heading">
      <h2 id="professional">Professional experience</h2>
      <Link href="/resume/#experience">Full résumé →</Link>
    </header>
    <div className="career-rows">
      {experience.map((job, index) => (
        <article key={job.title}>
          <p className="career-dates">{job.dates.replace(" - ", " – ")}</p>
          <div><h3>{job.title}</h3><p>{job.detail}</p></div>
          <p>{index === 0 ? "I built and tested Python backend services and APIs." : job.bullets.join(" ")}</p>
        </article>
      ))}
    </div>
  </section>;
}

const studies = [
  {
    id: "nasa-cmr-agent", title: "Earth Science Dataset Search", kind: "Backend · Prototype",
    stack: "Python / FastAPI / pytest",
    question: "What happens when a catalog stops responding?",
    detail: "I added retries for brief failures and a circuit breaker for longer outages. In a local test, the client stopped sending requests after it reached the failure threshold.",
    evidence: search + "/blob/main/tests/test_circuit_breaker.py", evidenceName: "Failure test ↗",
  },
  {
    id: "fuguely", title: "Fuguely", kind: "Product · Prototype",
    stack: "TypeScript / Next.js / Firestore",
    question: "A student cancels Tuesday. What happens next week?",
    detail: "I separated a single cancellation from the weekly booking. A teacher can offer that opening once while keeping future lessons on the calendar. The source is private.",
    evidence: "/projects/fuguely/#example", evidenceName: "Calendar example →",
  },
  {
    id: "llm-tool-calling-lab", title: "LLM Tool Calling Lab", kind: "Applied AI · Experiment",
    stack: "Python / Ollama / scikit-learn",
    question: "Can the right tool still produce a wrong answer?",
    detail: "I compared two prompts on 24 synthetic datasets. Both passed 40 of 48 structural checks. After unblinded AI review, 33 baseline and 31 planning conversations passed.",
    evidence: scores, evidenceName: "Frozen results ↗",
  },
];

export function FlagshipWork() {
  return <section id="work" className="work-block" aria-labelledby="studies">
    <header className="work-heading">
      <h2 id="studies">Independent projects</h2>
      <a href="https://github.com/lpaynedev/lpaynedev/blob/main/PROJECTS.md">GitHub index ↗</a>
    </header>
    <div className="case-grid">
      {studies.map((study) => (
        <article key={study.id}>
          <p className="case-overline">{study.kind}</p>
          <h3><Link href={"/projects/" + study.id + "/"}>{study.title}</Link></h3>
          <p className="case-tech">{study.stack}</p>
          <h4>{study.question}</h4>
          <p>{study.detail}</p>
          <div className="case-links"><Link href={"/projects/" + study.id + "/"}>Case study →</Link>
            <a href={study.evidence}>{study.evidenceName}</a></div>
        </article>
      ))}
    </div>
  </section>;
}
