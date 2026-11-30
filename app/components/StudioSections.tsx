/* Curated project stories. Evidence snapshots are illustrative, never live model inference. */
import Image from "next/image";
import SiteLink from './SiteLink';
import BiCDemo from './BiCDemo';
import { projects } from '../data/portfolio';
export function StudioIntro() {
    return <>
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <div className="eyebrow">Software Engineer | Local AI Systems</div>
          <h1 id="hero-title">Local AI-first development</h1>
          <p className="intro"><strong>I&apos;m Luke.</strong> I build AI software designed to run on your own hardware. I connect models to the tools and data you already use, automate repetitive work, and test where the system is reliable before putting it to work.</p>
          <p className="intro mt-4">At ADNET, I built and tested Python backend services and APIs supporting NASA Goddard Space Flight Center. <SiteLink href="/resume/" className="accent-link">See my résumé</SiteLink></p>
          <div className="actions"><SiteLink className="button" href="#work">See what I’ve built</SiteLink><SiteLink className="text-link" href="/contact/">Get in touch</SiteLink></div>
          <div className="portrait-row"><Image src="/images/headshot2026.webp" alt="Luke Payne" width={43} height={43}/><div><span>Python · TypeScript · Local model evaluation</span><span>Remote, Virginia</span></div></div>
        </div>
        <figure className="hero-proof">
          <div className="hero-proof-frame">
            <div className="hero-proof-header">
              <span className="eyebrow">A tool I built</span>
              <span className="hero-proof-label">Local run · Synthetic data</span>
            </div>
            <h2>LLM Tool Calling Lab</h2>
            <div className="hero-proof-image">
              <Image
                src="/images/lab/llm-tool-calling-lab/01-question-and-evidence.png"
                alt="Actual Tool Calling Lab screenshot: a question about a dataset, the model’s answer and an evidence table with validation error."
                width={1440}
                height={1050}
                priority
                sizes="(max-width: 700px) 90vw, 480px"
              />
            </div>
          </div>
          <figcaption>
            <p>Ask a question about a spreadsheet and see the numbers behind the answer. This is a screenshot of my local app using its included demo data.</p>
            <SiteLink className="text-link" href="/lab/llm-tool-calling-lab-first-release/">See the original run and what I found</SiteLink>
          </figcaption>
        </figure>
      </section>

      </>;
}
const homeProof = [
  {
    label: "Tool use and evaluation",
    title: "LLM Tool Calling Lab",
    description: "A local assistant that runs specialized ML tools and shows the results. I tested tool execution and answer accuracy separately, so a successful run could not hide a wrong answer.",
    href: "/projects/llm-tool-calling-lab/",
  },
  {
    label: "APIs and data integration",
    title: "Earth Science Metadata Agent",
    description: "A plain-language interface to NASA’s public metadata API. It shows which search ran and separates collection matches from individual data records the catalog returned.",
    href: "/projects/nasa-cmr-agent/",
  },
  {
    label: "Local developer tools",
    title: "AutoAgent",
    description: "A local code-review prototype that turns model output into structured findings, stores feedback, and shows when the model or retrieval service fails.",
    href: "/projects/autoagent/",
  },
];

export function HomeSelectedWork() {
  return (
    <section className="work selected-work" id="work" aria-labelledby="work-title">
      <div className="section-top"><h2 id="work-title">Selected work</h2></div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {homeProof.map(({ label, title, description, href }) => (
          <article className="selected-card flex flex-col" key={href}>
            <p className="eyebrow text-[var(--blue)]">{label}</p>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="project-actions mt-auto pt-4">
              <SiteLink className="text-link" href={href} aria-label={`Read the ${title} case study`}>Read the case study ↗</SiteLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FlagshipWork() {
  const lab = projects.find(project => project.id === "llm-tool-calling-lab")!;
  return <section className="work selected-work" id="work" aria-labelledby="work-title">
    <div className="section-top"><h2 id="work-title">Independent Research in Local AI</h2><span className="eyebrow">Featured experiment / v0.1.0</span></div>
    <article className="selected-card local-research-card" aria-labelledby="local-lab-title">
      <div>
        <p className="eyebrow">Tool use / Evaluation</p>
        <h3 id="local-lab-title">{lab.title}</h3>
        <p>Can a local language model use a specialized ML model, then explain the result correctly? I built a test bed that scores tool execution separately from the answer so a valid model fit doesn’t hide a bad explanation.</p>
        <div className="project-actions"><SiteLink href={lab.caseStudyUrl}>Read the case study ↗</SiteLink><SiteLink href="/lab/llm-tool-calling-lab-first-release/">Read the evaluation ↗</SiteLink></div>
      </div>
      <aside className="local-research-evidence" aria-label="Published evaluation result">
        <p className="eyebrow">What the published experiment showed</p>
        <dl><div><dt>Generic instructions</dt><dd>33/48</dd></div><div><dt>Added planning instructions</dt><dd>31/48</dd></div></dl>
        <p>Added planning didn’t improve pass rates in this synthetic benchmark. These results are from one backend, not a test of general reasoning or production reliability.</p>
      </aside>
    </article>
  </section>;
}

export function ExperimentalWork() {
    return <><section className="work" id="experiments" aria-labelledby="experiments-title">
        <div className="section-top"><h2 id="experiments-title">Further experiments.</h2><span className="eyebrow">Three deeper stories / architecture, experiments &amp; evidence</span></div>
        <nav className="work-index" aria-label="Featured projects"><SiteLink href="#openclaw"><span>01</span>OpenClaw Evolutionary Lab</SiteLink><SiteLink href="#bic"><span>02</span>Brain in Computer</SiteLink><SiteLink href="#llm-lab"><span>03</span>LLM Tool Calling Lab</SiteLink></nav>

        <article className="flagship" id="openclaw" aria-labelledby="openclaw-title">
          <div className="flagship-head"><span className="eyebrow">01 / OpenClaw Evolutionary Coding Lab</span><span className="status-label">Active engineering / historical offline candidate</span></div>
          <div className="flagship-grid">
            <div><h3 id="openclaw-title">What happens when<br />a coding agent<br />gets interrupted?</h3><p className="lead">The interesting part starts when a task fails, a caller disappears, or a process survives its deadline.</p><p className="story">OpenClaw is my experiment in bounded coding work: explicit permissions, changes in an isolated project copy, and a result a person can inspect. Planning, task scheduling, durable records and execution components exist. Connecting them into a complete coding workflow is still the hard part.</p><div className="focus-note"><strong>My focus</strong>I’m directing the system boundaries and acceptance criteria: which actions a task may perform, what survives a restart, and what evidence is needed before a run counts as complete. Development and implementation are AI-assisted.</div><div className="project-actions"><SiteLink href="/projects/openclaw-evolutionary-lab/">Read the project &amp; eight-part series ↗</SiteLink><SiteLink href="/lab/openclaw-cancellation-and-recovery/">Follow the interruption story ↗</SiteLink></div></div>
            <figure className="artifact"><div className="artifact-top"><span>ACTUAL VALIDATION RECORD</span><span>HISTORICAL SOURCE-v10 / SEP 22</span></div><div className="receipt-number">1,612</div><div className="receipt-title">offline tests recorded for the extracted candidate</div><pre className="receipt-code">{"{\n  \"profile\": \"offline\",\n  \"testsRun\": 1612,\n  \"passed\": true,\n  \"failures\": [],\n  \"errors\": [],\n  \"nativeQualificationClaim\": \"NONE\"\n}"}</pre><div className="receipt-bound">1 expected historical failure · 17 host checks excluded</div><figcaption>Exact field excerpt from the source-v10 validation receipt. The offline wheel demo enrolled one synthetic registry candidate, with execution and other capabilities disabled. These are saved historical results, not a live rerun.</figcaption></figure>
          </div>
          <div className="feature-bottom"><div><h4>What the evidence establishes</h4><p>A reproducible historical source archive and installed offline package, plus focused evidence for deadlines, stopping work and preserving outcomes. The public series explains the findings; it does not independently reproduce the local engine results.</p><div className="loop" aria-label="Intended workflow"><span>Scope a task</span><i aria-hidden="true">→</i><span>Work in a copy</span><i aria-hidden="true">→</i><span>Review a patch</span></div></div><div className="boundary"><h4>Still unfinished</h4><p>Observer and service acceptance, native startup, durable request integration, and the complete success/failure/cancellation/restart demonstration. The current convergence policy has population one; multi-population evolutionary search is not established.</p></div></div>
        </article>

        <article className="flagship bic-head" id="bic" aria-labelledby="bic-title">
          <div className="flagship-head"><span className="eyebrow">02 / Brain in Computer (BiC)</span><span className="status-label">Research prototype / public CPU inference demo</span></div>
          <div className="flagship-grid">
            <div><h3 id="bic-title">Learning a lesson<br />isn’t the same as<br />reusing its meaning.</h3><p className="lead">A small neural learner, an external local tutor, and English worlds whose answers can be checked.</p><p className="story">BiC teaches and tests temporary meanings, colors, counts and switches. The tutor proposes bounded lesson choices; the learner answers on its own during evaluation. A saved learning loop supports practice, retention checks and full-state continuation.</p><div className="focus-note"><strong>My focus</strong>I’m shaping the research questions and evidence standards: keep the tutor outside the learner’s answers, verify lesson meanings, and assess acquisition, retention and unfamiliar composition separately. AI-assisted experiments preserve failed candidates as well as promising results.</div><div className="project-actions"><SiteLink href="/projects/bic/">Read the case study ↗</SiteLink><SiteLink href="https://github.com/lpaynedev/BiC/blob/main/docs/PUBLIC_DEMO.md">Run the CPU demo ↗</SiteLink><SiteLink href="https://github.com/lpaynedev/BiC/blob/main/docs/SHARED_RATE_RESULTS.md">Read the controlled comparison ↗</SiteLink></div></div>
            <figure className="artifact"><div className="artifact-top"><span>RECORDED CPU DEMO</span><span>REPLAY / NOT LIVE INFERENCE</span></div><BiCDemo /><figcaption>Actual observation bytes and generated replies from the published <SiteLink href="https://github.com/lpaynedev/BiC/blob/main/assets/demo-observations.json">27-turn demo record</SiteLink>. Four hand-written scenarios, not a benchmark. The 2,264,725-parameter research candidate runs without the tutor; it failed the full promotion gate.</figcaption></figure>
          </div>
          <div className="study-strip" aria-label="Bounded learning-rate comparison results"><div className="study-stat"><strong>+24.375 pp</strong><span>Lower-rate acquisition advantage<br />across 12 equally weighted cells</span></div><div className="study-stat"><strong>479 / 480</strong><span>Retention checks passed<br />one failure still blocks promotion</span></div><div className="study-stat negative"><strong>0 / 96</strong><span>Unfamiliar composition pairs<br />sequence: 1 / 96</span></div></div><p className="study-context">One inherited learning lineage; identical lesson exposure; restricted English grammar and repeatedly observed evaluation banks. Improved acquisition did not meet the complete capability and retention requirements.</p>
          <div className="feature-bottom"><div><h4>A working artifact, with a boundary</h4><p>The public release includes source, a CPU inference asset and compact evidence. The demo shows successes and errors without an LLM answering for the learner. It is distinct from the retained home learner and the older simulated-desktop labs.</p></div><div className="boundary"><h4>The open research question</h4><p>Reliable unfamiliar composition, useful tutor advantage and learned curriculum selection remain unproven. The small English worlds do not establish arbitrary language understanding, general reasoning or control of real desktop applications.</p></div></div>
        </article>

        <article className="flagship lab-feature" id="llm-lab" aria-labelledby="llm-title">
          <div className="flagship-head"><span className="eyebrow">03 / LLM Tool Calling Lab</span><span className="status-label">Released experiment / v0.1.0</span></div><div className="flagship-grid"><div><h3 id="llm-title">A useful model fit.<br />An unreliable answer.</h3><p className="story">A local chatbot can run a valid ML tool and still miss what the follow-up asks. This released test bed makes the method, data and artifacts inspectable, then scores the conversation separately from the fit.</p><div className="focus-note"><strong>My focus</strong>I define the tool interfaces and evaluation controls: keep test labels outside the conversation, separate execution from answer quality, and count failed episodes. The implementation and review process are AI-assisted.</div><div className="lab-outcome"><strong>33/48 generic · 31/48 structured</strong><br />Added planning showed no observed completion benefit.<br />Only 5/24 anomaly conversations passed.</div><p className="story">24 synthetic held-out datasets, two fixed-seed repeats per arm, one backend and unblinded AI reviews by implementation agents. No general superiority or production reliability is established.</p><div className="project-actions"><SiteLink href="/projects/llm-tool-calling-lab/">Read the case study ↗</SiteLink><SiteLink href="https://github.com/lpaynedev/llm-tool-calling-lab/releases/tag/v0.1.0">Inspect source &amp; frozen evidence ↗</SiteLink></div></div><figure className="artifact"><Image loading="eager" width={1440} height={1050} className="lab-screenshot" src="/images/lab/llm-tool-calling-lab/01-question-and-evidence.png" alt="Actual LLM Tool Calling Lab interface showing a synthetic prediction question and an expandable evidence table"/><figcaption>Actual application screenshot from the existing release article. This separate post-release synthetic demonstration is excluded from the frozen benchmark. Model-generated wording in the screenshot is not a statistical significance claim.</figcaption></figure></div>
        </article>
      </section>

      </>;
}
export function SupportingWork({ exclude = [] }: { exclude?: string[] } = {}) {
  return <section className="supporting" aria-labelledby="supporting-title">
    <div className="eyebrow">More software and experiments</div><h2 id="supporting-title">Other work to explore.</h2>
    <p className="supporting-intro">Additional product prototypes and research experiments, with their current limits documented.</p>
    {[
      { title: "Earth Science Metadata Agent", status: "Independent prototype / public NASA APIs", description: "Turns plain-language questions into public metadata searches. Not an official NASA product or an operational service.", href: "/projects/nasa-cmr-agent/" },
      { title: "AutoAgent", status: "Experimental local application", description: "Local code critiques, structured findings, SQLite feedback and retrieval of earlier examples. Model and retrieval errors remain visible.", href: "/projects/autoagent/" },
      { title: "Brain in Computer (BiC)", status: "Research prototype", description: "Controlled experiments with a small neural learner, verified curricula and explicit learning and retention limits.", href: "/projects/bic/" },
      { title: "OpenClaw Evolutionary Coding Lab", status: "Active engineering / incomplete integration", description: "Bounded coding work, interruption recovery and inspectable outcomes. A complete integrated coding workflow remains unfinished.", href: "/projects/openclaw-evolutionary-lab/" },
    ].filter(project => !exclude.includes(project.href)).map(project => <article className="support-row" key={project.title}><div><h3>{project.title}</h3><span className="small-status">{project.status}</span></div><p>{project.description}</p><SiteLink href={project.href} aria-label={'Read case study: ' + project.title}>Read case study ↗</SiteLink></article>)}
  </section>;
}
export function WorkingNotes() {
    return <><section className="next" id="next" aria-labelledby="next-title">
        <div><span className="plan-badge">On the drawing board · not built</span><h2 id="next-title">An alert is a starting point.<br />What comes next?</h2><p>The next Lab direction is automatic composition of different ML tools. The product hypothesis: a local telemetry workbench where metrics and an alert lead to evidence, uncertainty, and useful next checks.</p><p>Changing-condition anomaly detection comes first, with regime prediction as a transfer task. The planned 40–60-hour first milestone still needs an implementation and evaluation.</p><SiteLink className="text-link" href="/lab/llm-tool-calling-lab-first-release/">Start with what v0.1 actually tested ↗</SiteLink></div>
        <div className="flow"><div className="flow-head"><span>PROPOSED EXPERIENCE</span><span>NO LIVE RESULTS</span></div><div className="flow-box"><span>01</span>Bring metrics + an alert</div><div className="flow-arrow" aria-hidden="true">↓</div><div className="flow-box"><span>02</span>Investigate with bounded ML tools</div><div className="flow-arrow" aria-hidden="true">↓</div><div className="flow-box"><span>03</span>Inspect evidence, uncertainty &amp; next checks</div><small>v0.1 compared estimator selection.<br />Automatic model composition is future work.</small></div>
      </section>
      <section className="about" id="about" aria-labelledby="about-title"><div><div className="eyebrow">A note on how I work</div><h2 id="about-title">Curiosity needs<br />something to push against.</h2></div><div><p>I build software around models: APIs, retrieval workflows, useful interfaces and results that can be inspected.</p><p><strong>My research focus is local AI systems.</strong> Clear interfaces, testing and honest limits help turn an interesting prototype into something that can be evaluated and improved.</p><p>I use AI-assisted development to explore implementations. I want the decisions, trade-offs, and limits to be as inspectable as the code.</p></div></section>
    </>;
}
