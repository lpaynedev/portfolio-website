import ArticleChrome, { ArticleSection } from './ArticleChrome';
import CaseStudySummary from './CaseStudySummary';
import Footer from './Footer';
import Navigation from './Navigation';
import SiteLink from './SiteLink';

const series = '/lab/openclaw-engine-progress/';
const recovery = '/lab/openclaw-cancellation-and-recovery/';
const releases = '/lab/openclaw-reproducible-releases/';
const startup = '/lab/openclaw-measured-service-startup/';
const transport = '/lab/openclaw-worker-communication/';
const publicRecord = 'https://github.com/lpaynedev/portfolio-website/blob/aac361bb540d581a523f06d48e5ffa0c1a11008d/content/lab/openclaw-engine-progress.json';

export default function OpenClawResearch() {
  return <div className="portfolio-shell">
    <Navigation />
    <ArticleChrome backHref="/projects/" backLabel="Back to work"
      eyebrow="Engineering case study / OpenClaw Evolutionary Coding Lab"
      title="What happens to a coding task when the caller disappears?"
      subtitle="I designed an experimental local coding workflow around a requirement that a chat transcript cannot meet: the system should be able to tell you what actually happened to the work after a timeout, cancellation, or restart."
      details={[{label:'Author',value:'Luke Payne'},{label:'Evidence',value:'Historical offline package and disposable runtime fixtures'},{label:'Status',value:'Components demonstrated; full workflow unfinished',accent:true}]}
      contents={[{href:'#problem',label:'Why this matters'},{href:'#design',label:'Workflow and boundaries'},{href:'#case',label:'The lost-request experiment'},{href:'#evidence',label:'What the evidence supports'},{href:'#evolution',label:'What “evolutionary” means here'},{href:'#next',label:'Next test and application'},{href:'#code',label:'Follow the code and evidence'}]}>
      <div className="bic-research">
        <CaseStudySummary
          built="I designed an experimental local coding workflow with scoped tasks, separate project copies, and outcomes reviewers can reopen."
          verified="In one controlled disconnect test, the known child and grandchild stopped and a second process reopened the saved failure record. Full-service recovery remains unverified."
          inspect={<>Read the <SiteLink className="accent-link" href={recovery}>interruption experiment</SiteLink> or the <SiteLink className="accent-link" href={series}>engineering series</SiteLink>. There’s no runnable public engine release.</>}
        />
        <ArticleSection id="problem" label="01 / Problem" title="A patch is only half the result">
          <p>On a good day, a coding agent makes a change, runs tests, and shows a diff. The problem appears when the requester disconnects during a test, or a reply disappears after the work finishes. A person needs to know whether the processes stopped, which changes exist, and whether asking again would start a second run. Seeing the same “task ended” message in all three situations would make the tool hard to trust.</p>
          <p>My design goal was bounded delegation: give the worker a specific task and explicit permissions, keep its edits in a project copy, and leave enough evidence for someone else to review the result. I’ve directed the acceptance rules and system boundaries; development and implementation are AI-assisted.</p>
        </ArticleSection>
        <ArticleSection id="design" label="02 / Design" title="Make each boundary inspectable">
          <figure className="bic-figure">
            <ol className="bic-flow" aria-label="Four stages of a proposed bounded coding task">
              <li><strong>Scope the work</strong><span>Define the checkout, allowed actions, deadline, and acceptance checks.</span></li>
              <li><strong>Work in a copy</strong><span>Prepare a proposed patch without treating the source checkout as the workspace.</span></li>
              <li><strong>Record the outcome</strong><span>Save the test result, execution error, or cancellation with the attempt it belongs to.</span></li>
              <li><strong>Return for review</strong><span>Show the patch and the evidence; reopening a record should not start the work again.</span></li>
            </ol>
            <figcaption>The intended end-to-end workflow. Planning, execution, and recovery pieces exist; the public engineering notes report component tests rather than a complete operational service.</figcaption>
          </figure>
          <p>The crucial split is between a requester’s connection and the task record. A disconnect is a reason to stop the attempt, not a reason to throw away its history. A retry should be able to see an existing result. If the evidence is missing or invalid, the system should preserve that distinction instead of guessing that the run passed.</p>
        </ArticleSection>
        <ArticleSection id="case" label="03 / Experiment" title="Kill the requester. Then ask what happened.">
          <p>I used a disposable Windows-to-Linux workload with a child and grandchild process. In an earlier force-termination experiment the known Linux processes disappeared, but no completion report survived. That left the most important question unanswered: could another process tell how the attempt ended?</p>
          <figure className="bic-figure">
            <div className="bic-traces">
              <div className="bic-trace"><h3>Earlier fixture</h3><p>The requester was forcibly terminated. The known Linux processes disappeared.</p><p className="bic-miss">No terminal report to reopen.</p></div>
              <div className="bic-trace"><h3>Separate backend fixture</h3><p>The backend detected the lost connection, requested cancellation, verified cleanup for the known child and grandchild, and saved a terminal execution-failure result.</p><p className="bic-hit">Another process reopened and read that result.</p></div>
            </div>
            <figcaption>Two recorded component experiments from the <SiteLink href={recovery}>cancellation and recovery write-up</SiteLink>. Neither establishes containment for every possible descendant or recovery across all crash points.</figcaption>
          </figure>
          <p>The second fixture shows why failure is a legitimate deliverable: someone can distinguish a cancelled attempt from a missing reply instead of blindly retrying it. In separate storage tests, conflicting terminal outcomes had one winner, and repeating an identical outcome did not record a second transition. Connecting these behaviors to the installed service is still work.</p>
        </ArticleSection>
        <ArticleSection id="evidence" label="04 / Results" title="A repeatable package is not an operating service">
          <figure className="bic-figure">
            <div className="bic-result-grid" aria-label="Three evidence records with different scopes">
              <div><strong>1,612 tests</strong><span>Historical source-v10 offline package; one expected failure and 17 host-dependent checks excluded.</span></div>
              <div><strong>1,692 tests</strong><span>Later offline checkout; a separate snapshot, not an addition to the earlier total.</span></div>
              <div><strong>5 outputs</strong><span>Matching files from two native builds on the same host, not cross-machine reproduction.</span></div>
            </div>
            <figcaption>Historical results from the <SiteLink href={releases}>releases evidence note</SiteLink>. The offline package demonstration enrolled a synthetic project; it did not execute a coding task.</figcaption>
          </figure>
          <p>Later notes also report startup measurements and authenticated local process observations in development fixtures. Those are useful checks on whether a service is running the code it says it is. They do not show that the complete deployed service can admit a worker and handle a real task all the way through. The linked series documents the experiments; the underlying engine materials are not a public reproduction package.</p>
        </ArticleSection>
        <ArticleSection id="evolution" label="05 / Research boundary" title="Evaluate before carrying a candidate forward">
          <p>The longer-term research question is whether a system can propose changes to a tool or workflow and carry forward the ones that meet predefined tests. The useful part is being able to compare a candidate with what came before and explain why it was accepted or rejected. The current convergence policy has a population of one. This case study does not demonstrate population-based search, autonomous improvement, or superior coding performance.</p>
        </ArticleSection>
        <ArticleSection id="next" label="06 / Next test" title="Prove one useful task, including the bad days">
          <p>I would start with one small maintenance patch in a disposable repository. Run it once to success, once with a failing test, once with an execution error, and once with cancellation. Each run should leave one reviewable outcome. Then interrupt and restart the requester and prove that reopening the record does not create another execution. This is a proposed acceptance test, not a completed demonstration.</p>
          <p>The payoff would be a tool I could trust with routine maintenance: ask for a change, inspect the patch and test evidence, and keep working without wondering whether a vanished session is still touching a project. I’d compare the time it takes to review and recover a task against a plain local script or normal code review before claiming it saves time.</p>
        </ArticleSection>
        <ArticleSection id="code" label="07 / Code &amp; evidence" title="Follow one interrupted attempt">
          <p>Start with the behavior you want to verify: an interrupted task stops, leaves a result you can reopen, and does not run twice. The public material lets you trace those checks through the engineering record. It does not include a runnable engine release.</p>
          <figure className="bic-figure"><ol className="bic-flow" aria-label="Read the evidence for one attempt">
            <li><strong>See the boundary</strong><span><SiteLink href={series}>Start with the system overview</SiteLink> to see what the isolated worker may do.</span></li>
            <li><strong>Follow the interruption</strong><span><SiteLink href={recovery}>Read the stopped-task experiment</SiteLink> and what the next process could recover.</span></li>
            <li><strong>Inspect the source record</strong><span><SiteLink href={publicRecord}>Open the pinned GitHub record</SiteLink> behind the public write-up.</span></li>
            <li><strong>Check what was tested</strong><span><SiteLink href={releases}>Compare the package and test scopes</SiteLink>, including the host checks that did not run offline.</span></li>
          </ol><figcaption>The GitHub link is the portfolio’s historical research record, not the engine source. No placeholder repository is presented as the code.</figcaption></figure>
          <h3 className="text-lg font-bold text-[var(--ink)]">The offline loop in two calls</h3>
          <p>There is a separate, later walkthrough of the evolutionary core. It creates a saved experiment and advances it one generation:</p>
          <pre className="receipt-code" aria-label="Two calls from the verified offline walkthrough"><code>{'linear_core.create(root, "walkthrough")\nlinear_core.advance(root, "walkthrough")'}</code></pre>
          <p>The wrapper then opens the saved state from a fresh Python process and resumes the experiment. In that recorded run, it resumed at generation 1, finished 20 generations, and selected <code>3*x-2</code>. The selected candidate and a least-squares baseline both had zero error on the six held-out points. No model calls were made. This shows a deterministic search and resume path, not a model winning against the baseline or an integrated coding workflow.</p>
          <p>The snippet is from <code>tools/demo_evolution_core.py</code>, checked against the saved October walkthrough. The underlying engine module is not yet available at a public source link; the links above cover the historical engineering evidence.</p>
          <p>The first engine release should be the smallest offline demonstration that someone can run from a clean checkout: one fixed coding task, one baseline and one candidate, explicit accept or reject, and saved outcomes for failed tests and interruption. A short README should link the entry point, acceptance tests, example output, and the exact release version. Native deployment, machine-specific setup, and the private work history belong outside that release.</p>
        </ArticleSection>
        <ArticleSection id="sources" label="08 / Sources" title="Follow the engineering record">
          <ul><li><SiteLink href={series}>Eight-part series and reading guide</SiteLink></li><li><SiteLink href={recovery}>Cancellation, durable outcomes, and reopening without replay</SiteLink></li><li><SiteLink href={releases}>Reproducible releases and offline validation scope</SiteLink></li><li><SiteLink href={startup}>What measured service startup establishes</SiteLink></li><li><SiteLink href={transport}>Worker communication and durable task records</SiteLink></li></ul>
        </ArticleSection>
      </div>
    </ArticleChrome>
    <Footer />
  </div>;
}
