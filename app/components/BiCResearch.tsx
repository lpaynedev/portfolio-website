import ArticleChrome, { ArticleSection } from './ArticleChrome';
import CaseStudySummary from './CaseStudySummary';
import Footer from './Footer';
import Navigation from './Navigation';
import SiteLink from './SiteLink';
import record from '../data/bic-demo.json';

const repo = 'https://github.com/lpaynedev/BiC';
const report = repo + '/blob/main/docs/SHARED_RATE_RESULTS.md';
const evidence = repo + '/blob/main/docs/PUBLIC_EVIDENCE.md';
const demo = repo + '/blob/main/docs/PUBLIC_DEMO.md';

function LessonTrace({ composed }: { composed: boolean }) {
  const scenario = record.scenarios[composed ? 3 : 2];
  const instruction = scenario.turns[0];
  const query = scenario.turns[composed ? 6 : 4];
  return <div className="bic-trace">
    <h3>{composed ? 'Advance, then copy' : 'Copy the color'}</h3>
    <p className="bic-instruction">{instruction.text}</p>
    <div className="bic-state" aria-label="Rule-derived expected state, not model output">
      <span><i className="bic-red" aria-hidden="true"/>dax: red</span>
      <span aria-hidden="true">→</span>
      {composed ? <span><i className="bic-green" aria-hidden="true"/>wug should be green</span> : <span><i className="bic-red" aria-hidden="true"/>wug should be red</span>}
    </div>
    <p><strong>{query.text}</strong></p>
    <p className={composed ? 'bic-miss' : 'bic-hit'}>Expected: Yes. · Recorded reply: {query.reply}</p>
  </div>;
}

export default function BiCResearch() {
  return <div className="portfolio-shell">
    <Navigation />
    <ArticleChrome backHref="/projects/" backLabel="Back to work"
      eyebrow="Research case study / Brain in Computer"
      title="Teaching a model a rule is easier than teaching it to reuse one"
      subtitle="BiC is a small neural learner for controlled experiments in learning from instructions, retaining earlier skills, and recombining them in new situations."
      details={[{label:'Author',value:'Luke Payne'},{label:'Evidence',value:'Matched continuation study + recorded CPU demo'},{label:'Status', value:'Research prototype · no candidate adopted',accent:true}]}
      contents={[
        {href:'#abstract',label:'Abstract'}, {href:'#learning-loop',label:'Why the learning loop is simple'},
        {href:'#recorded-example',label:'One rule, two outcomes'}, {href:'#method',label:'Controlled comparison'},
        {href:'#results',label:'Results and limits'}, {href:'#next',label:'What to expect next'}, {href:'#gpu-demo',label:'Proposed home GPU demo'}, {href:'#vision',label:'The most valuable application'}
      ]}>
      <div className="bic-research">
      <CaseStudySummary id="abstract" title="The experiment in brief"
        built="A small neural learner and controlled lessons for testing acquisition, retention, and reuse without a larger model answering for it."
        verified="A lower learning rate improved the average acquisition score by 24.375 percentage points. The retention gate still failed, and unfamiliar procedures did not transfer reliably."
        inspect={<>Read the <SiteLink className="accent-link" href={report}>matched study</SiteLink> or try the <SiteLink className="accent-link" href={demo}>fixed-weight CPU demo</SiteLink>.</>}
      />

      <aside className="my-8 border border-[var(--rule)] p-5" aria-label="Follow-up research">
        <p className="text-xs font-semibold uppercase text-[var(--muted)]">Follow-up experiment / December 2026</p>
        <SiteLink className="accent-link mt-2 inline-block text-lg font-semibold" href="/lab/bic-intent-scaling/">Does a wider BiC understand intent better? →</SiteLink>
        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Three model widths, a linear baseline, and a consumer GPU. The smallest model reached the familiar-pair ceiling; extra parameters did not fix transfer to unfamiliar wording.</p>
      </aside>

      <ArticleSection id="learning-loop" label="02 / Design" title="Why a basic learner is relatively easy to write">
        <p>In a small world with explicit rules, I can generate a lesson and know its correct outcome. “Set dax to red, then copy its color to wug” is straightforward for an interpreter to score. Once I have targets, the mechanics are ordinary supervised learning: predict a response, measure the error, update the weights, and repeat. I can test the whole loop without collecting a large corpus or paying a person to judge every answer.</p>
        <figure className="bic-figure">
          <ol className="bic-flow" aria-label="Four stages of BiC's learning loop">
            <li><strong>Propose a lesson</strong><span>A bounded local tutor can suggest what to practice.</span></li>
            <li><strong>Verify the target</strong><span>Independent rule interpreters check what the lesson means.</span></li>
            <li><strong>Update the learner</strong><span>Train the small network on the verified target.</span></li>
            <li><strong>Test it alone</strong><span>Give it the observation text, with no tutor or expected answer.</span></li>
          </ol>
          <figcaption>Training and evaluation serve different roles. A tutor can help choose practice; it does not supply the learner’s answer at test time.</figcaption>
        </figure>
        <p>The hard part is deciding what counts as learning. The same weights must absorb new examples without undoing old ones, and they can fit examples without acquiring a procedure that transfers. That tension is central to <SiteLink href="https://arxiv.org/abs/1810.11910">continual learning research</SiteLink>. BiC separates <strong>acquisition</strong> (can it do the taught tasks?), <strong>retention</strong> (can it still do earlier ones?), and <strong>transfer</strong> (can it use them in a new arrangement?).</p>
      </ArticleSection>

      <ArticleSection id="recorded-example" label="03 / Observation" title="A learner can get the copy right and miss the combination">
        <figure className="bic-figure">
          <div className="bic-traces"><LessonTrace composed={false}/><LessonTrace composed={true}/></div>
          <figcaption>Selected turns from the published CPU run. The colored chips show the states implied by the instructions, not the learner’s internal state. The replies are recorded outputs from two hand-written illustrations, not benchmark scores.</figcaption>
        </figure>
        <p>Both problems use familiar words and objects. In the second, the instructions say to advance red to green <em>before</em> copying it. The learner said “No” when asked whether wug was green. That is why I test the outcome of an unfamiliar procedure, not just whether the model acknowledges its definition.</p>
        <p><SiteLink href={demo}>Read the full observation record and run the CPU demo</SiteLink>. The demo processes text using fixed weights. It does not train on the live conversation or show that a viewer can teach the published artifact a lasting skill.</p>
      </ArticleSection>

      <ArticleSection id="method" label="04 / Method" title="Change one setting, then test three outcomes">
        <p>Both branches started from the same checkpoint with identical model weights and AdamW optimizer state. Each took 2,592 updates on the same ordered curriculum. The control kept a learning rate of <strong>0.0003</strong>; the comparison used <strong>0.0001</strong>. All twelve acquisition cells count equally: practiced and development examples, binding and revision tasks, across color, count, and switch worlds.</p>
        <p>For the stricter transfer test, both the native action and generated reply had to be right on every query in both episodes of a counterfactual pair. For retention, any loss of more than five percentage points against a fixed reference failed the gate. Preserving these rules before looking at results mattered: a higher average did not let a candidate bypass a failure.</p>
      </ArticleSection>

      <ArticleSection id="results" label="05 / Results" title="Tuning helped acquisition. Transfer remained nearly absent.">
        <figure className="bic-figure">
          <div className="bic-chart">
            <h3>Mean acquisition score across 12 cells</h3>
            <p>Final checkpoint · equal weight per cell · full 0–100% scale</p>
            {[{label:'Control · 0.0003',value:49.5833333333,style:'control'},{label:'Lower rate · 0.0001',value:73.9583333333,style:'lower'}].map(bar=>
              <div className="bic-bar-row" key={bar.style}><span>{bar.label}</span><div className="bic-bar-track" aria-hidden="true"><div className={bar.style} style={{width:bar.value+'%'}}/></div><strong>{bar.value.toFixed(2)}%</strong></div>
            )}
            <div className="bic-scale" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>
          </div>
          <figcaption>Recalculated from the published final cell counts. The lower rate improved the equal-weight mean by 24.375 percentage points; just 6 of 12 cells reached the absolute acquisition threshold.</figcaption>
        </figure>

        <div className="bic-result-grid" aria-label="Other results for the lower-rate candidate">
          <div><strong>479 / 480</strong><span>Retention checks passed. The one failure was a 6.25-point loss, beyond the 5-point limit.</span></div>
          <div><strong>0 / 96</strong><span>Unfamiliar composition pairs passed on the basis bank.</span></div>
          <div><strong>1 / 96</strong><span>Unfamiliar sequence pairs passed on the basis bank.</span></div>
        </div>
        <p>Neither branch passed the full adoption gate. This was one inherited training lineage, a restricted English grammar, and repeatedly observed evaluation banks. The result supports a better setting <em>for this continuation</em>, not a universal learning rate, a proven tutor advantage, or general language understanding.</p>
      </ArticleSection>

      <ArticleSection id="next" label="06 / Implications" title="What should better tuning buy?">
        <p>The near-term expectation is a learner that follows a <strong>bounded set of instructions</strong> more reliably and retains more of the skills it already had. Tuning the update size, ordering lessons, and mixing earlier examples back into practice are ways to test that. I would not expect those changes alone to make unfamiliar multi-step procedures work.</p>
        <p>The next experiment I’d run: lock fresh tests with new rule combinations <em>and reversed operation order</em>, compare against unchanged training and a simple rules baseline, then repeat across different starting seeds. Count a gain only if it survives the new tests without breaking retention. For lessons a rules engine can express exactly, that engine may still be the right product.</p>
      </ArticleSection>

      <ArticleSection id="gpu-demo" label="07 / Proposed demo" title="Can a small model learn a new rule faster?">
        <p>A home GPU makes shorter training runs practical. The research claim is about <em>which examples the learner needs</em>: can targeted practice get a small model to reliable performance using fewer examples than broad practice or a general model given the same lessons? That is a test of adaptation to a new task, not a comparison of the models’ lifetime training costs or overall intelligence.</p>
        <figure className="bic-figure">
          <ol className="bic-flow" aria-label="Proposed home GPU demo plan">
            <li><strong>Teach a new rule</strong><span>Use invented rule names and keep some rule combinations and operation orders hidden until evaluation.</span></li>
            <li><strong>Compare three arms</strong><span>Train two copies of BiC from the same checkpoint with targeted or broad practice. Give a local general-purpose model the same lesson stream with example retrieval.</span></li>
            <li><strong>Test without help</strong><span>Keep the tutor and expected answers out of evaluation. A deterministic rules engine provides reference answers, not a competing learner.</span></li>
            <li><strong>Count examples and time</strong><span>Show learning curves across multiple seeds and measure end-to-end time, including lesson selection, retrieval, and updates.</span></li>
          </ol>
          <figcaption>Proposed protocol only. No GPU run, head-to-head result, or performance claim yet.</figcaption>
        </figure>
        <p>Use one consumer GPU and report hardware, model sizes, and memory. Freeze the lesson pool, access rules, evaluation schedule, and passing criteria before running anything. Track acquisition, retention, and fresh composition separately. If targeted practice needs fewer lessons but takes longer, report both. If retrieval wins, say so. A useful demo is a single visible correction followed by a held-out case and a curve showing how many examples it took to get there.</p>
      </ArticleSection>

      <ArticleSection id="vision" label="08 / Direction" title="A local tool that learns how a team works">
        <p>The most valuable application I can imagine is an internal assistant that <strong>learns a team’s procedures from examples and corrections</strong> without sending the examples off the team’s hardware. Take support triage: teach it how to route a billing issue, when to escalate it, and when to ask for more information. Then see if it can handle an unfamiliar ticket that combines those conditions.</p>
        <p>The value would be keeping useful know-how as procedures change, rather than rewriting every rule or starting from scratch. Before I’d rely on it, I’d need it to beat a checklist or retrieval-based assistant on real held-out cases, show what changed after each correction, and let a person review or roll back any update. BiC is a small test of the learning behavior that idea would require, not a working support product.</p>
      </ArticleSection>

      <ArticleSection id="sources" label="09 / Sources" title="Inspect the evidence">
        <ul>
          <li><SiteLink href={report}>Matched learning-rate study: protocol, trajectories and failed adoption criteria</SiteLink></li>
          <li><SiteLink href={evidence}>Compact evidence: acquisition cells and retention checks</SiteLink></li>
          <li><SiteLink href={demo}>Published CPU demo: setup, model identity and all recorded scenarios</SiteLink></li>
          <li><SiteLink href={repo}>BiC source repository</SiteLink></li>
        </ul>
      </ArticleSection>
      </div>
    </ArticleChrome>
    <Footer/>
  </div>;
}
