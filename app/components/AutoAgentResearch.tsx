import ArticleChrome, { ArticleSection } from './ArticleChrome';
import CaseStudySummary from './CaseStudySummary';
import Footer from './Footer';
import Navigation from './Navigation';
import SiteLink from './SiteLink';

const source = 'https://github.com/lpaynedev/AutoAgent';
const tree = source + '/blob/main/';
const sections = [
  { href: '#question', label: 'The question' },
  { href: '#workflow', label: 'How a review works' },
  { href: '#example', label: 'One finding a developer can check' },
  { href: '#failure', label: 'When a dependency fails' },
  { href: '#evidence', label: 'What the tests establish' },
  { href: '#evaluation', label: 'The next experiment' },
  { href: '#direction', label: 'Where it could be useful' },
  { href: '#sources', label: 'Source and evidence' },
];

export default function AutoAgentResearch() {
  return (
    <div className="portfolio-shell">
      <Navigation />
      <ArticleChrome
        backHref="/projects/"
        backLabel="Back to work"
        eyebrow="Engineering case study / AutoAgent"
        title="Can a local code reviewer earn a developer’s trust?"
        subtitle="AutoAgent turns a local model’s review into findings a developer can inspect, brings back examples from earlier reviews, and distinguishes a failed request from a review that found nothing."
        details={[
          { label: 'Author', value: 'Luke Payne' },
          { label: 'Stack', value: 'Next.js · TypeScript · Ollama · SQLite' },
          { label: 'Status', value: 'Experimental local prototype', accent: true },
        ]}
        contents={sections}
      >
        <div className="bic-research">
          <CaseStudySummary
            built="A local Ollama code reviewer that presents structured findings and retrieves examples from earlier reviews."
            verified="Deterministic retrieval tests cover ranking, invalid input, and provider failure. They do not measure whether the model finds real bugs."
            inspect={<>Browse the <SiteLink className="accent-link" href={source}>source and setup notes</SiteLink> or read the <SiteLink className="accent-link" href="#evidence">retrieval test scope</SiteLink>.</>}
          />
          <ArticleSection id="question" label="01 / Question" title="A convincing review is easy to generate. A useful one is harder.">
            <p>When a model says it found a bug, I want to know which behavior it thinks is wrong and what I could check to prove it. I also want to know when the reviewer couldn’t run at all. Those are different problems from writing a fluent explanation. AutoAgent explores what the software around a local model can do to make a review easier to judge.</p>
            <p>The project follows <SiteLink href="/lab/autocritic/">AutoCritic</SiteLink>, my earlier local review prototype. AutoAgent is the separate Next.js application described here. Its main critique flow connects to a local model and stores review history; the ticket, patch, and orchestration features remain experimental. I evaluate those claims separately from anything shown by the earlier project.</p>
          </ArticleSection>

          <ArticleSection id="workflow" label="02 / Design" title="From code to a finding someone can inspect">
            <figure className="bic-figure">
              <ol className="bic-flow" aria-label="Four stages of AutoAgent's main code-review workflow">
                <li><strong>Submit code</strong><span>Enter or load code and provide its language.</span></li>
                <li><strong>Find earlier examples</strong><span>Encode the code as numbers and rank stored fragments by cosine similarity.</span></li>
                <li><strong>Ask the local model</strong><span>Give Ollama the code and examples, then parse and normalize the response.</span></li>
                <li><strong>Review the findings</strong><span>Show issue cards. Store critiques, feedback, and prompt versions in SQLite.</span></li>
              </ol>
              <figcaption>The main review path. The critique-example index performs exact cosine search in memory and persists to JSON. SQLite records review history; it is not the vector index.</figcaption>
            </figure>
            <p>Retrieval supplies context, not proof. A similar code fragment may come from a different calling convention or a project with different expectations. The index includes earlier critiques, so a retrieved example is not necessarily a finding a developer verified. I want the reviewer to use that history as a starting point and still explain why a finding matters for the current code.</p>
            <p>The application normalizes the model’s reply into a summary and fields for an issue’s title, description, suggested fix, and severity. That contract makes findings easier to scan and compare. It doesn’t tell me whether the model got the code right or whether the suggested fix is safe to apply.</p>
          </ArticleSection>

          <ArticleSection id="example" label="03 / Example" title="A finding should lead to a concrete check">
            <p>The repository’s default review example is a function that adds up item prices. It assumes each item has a numeric price. The suggested review flags that assumption; the question for a developer is whether the caller already enforces it and, if not, what should happen when a price is missing.</p>
            <figure className="bic-figure">
              <div className="bic-traces">
                <div className="bic-trace"><h3>What the reviewer sees</h3><p>A loop adds each item’s price to a running total. The function itself doesn’t validate the incoming values.</p><p><strong>Claim to check:</strong> a missing price can turn the total into an invalid number.</p></div>
                <div className="bic-trace"><h3>What the developer checks</h3><p>Trace the caller. If invalid items can get through, write a test for the intended behavior before changing the function.</p><p><strong>Still a decision:</strong> should the function reject the input or skip the item?</p></div>
              </div>
              <figcaption>Based on the <SiteLink href={tree + 'src/lib/llm/critic.ts'}>example bundled in the review prompt</SiteLink>. This is a teaching example, not a recorded AutoAgent run or benchmark result.</figcaption>
            </figure>
            <p>A neat card that proposes skipping the item can still be wrong for billing code. The product decision belongs with the person who knows what the total means. The review earns its place by getting that person to the right question faster.</p>
          </ArticleSection>

          <ArticleSection id="failure" label="04 / Reliability" title="No prior match and no working model are not the same outcome">
            <figure className="bic-figure">
              <div className="bic-traces">
                <div className="bic-trace"><h3>Empty index</h3><p>There are no stored examples to rank. The review can continue without retrieved examples.</p></div>
                <div className="bic-trace"><h3>Embedding service unavailable</h3><p>The search fails. The main critique endpoint reports that the review is unavailable instead of inventing matches or returning a sample critique.</p></div>
              </div>
              <figcaption>The distinction is in the <SiteLink href={tree + 'src/lib/db/simple-vector-store.ts'}>index implementation</SiteLink> and the <SiteLink href={tree + 'src/app/api/critique/route.ts'}>main endpoint</SiteLink>. Some separate experimental modification paths have their own fallbacks.</figcaption>
            </figure>
            <p>The index validates an entire batch before adding it, so a malformed vector doesn’t leave half of the batch in memory. At startup it rebuilds embeddings from saved text. Those checks protect the history used for retrieval, not the accuracy of the final review. A separate write failure can also leave a completed review visible without saving it to history.</p>
          </ArticleSection>

          <ArticleSection id="evidence" label="05 / Evidence" title="The retrieval checks pass. Review quality is still an open question.">
            <div className="bic-result-grid" aria-label="Evidence and limitations">
              <div><strong>8 of 8</strong><span>Focused index tests passed in an isolated recheck with fake embeddings.</span></div>
              <div><strong>Local model</strong><span>The source connects the main critique path to Ollama. The focused test does not run Ollama.</span></div>
              <div><strong>Not measured</strong><span>No established gain in review correctness from retrieval or prompt adaptation.</span></div>
            </div>
            <p>The <SiteLink href={tree + 'tests/vector-store.test.cjs'}>deterministic tests</SiteLink> cover ranking, invalid vectors, dimension changes, atomic insertion, and an unavailable embedding provider. They don’t measure live-model latency, how many bugs the model finds, or whether the suggested fixes work.</p>
            <p>I can record that a developer accepted or rejected a finding and compare those patterns across prompts. That is useful product feedback, but it does not supply ground truth: a reviewer can accept a plausible comment that happens to be wrong, or dismiss a correct one that isn’t worth fixing now. The experiments update prompts and examples, not the underlying model weights. Changes to what the reviewer sees can make it quieter without making it more correct.</p>
          </ArticleSection>

          <ArticleSection id="evaluation" label="06 / Next experiment" title="Test whether review history makes the next review better">
            <figure className="bic-figure">
              <ol className="bic-flow" aria-label="Proposed controlled evaluation of review history">
                <li><strong>Freeze the cases</strong><span>Use held-out changes with known behavior regressions and matched clean changes.</span></li>
                <li><strong>Hold the model fixed</strong><span>Compare the same reviewer with and without retrieval. Keep examples from the held-out files out of the index.</span></li>
                <li><strong>Judge the findings</strong><span>Check whether each claim is true, actionable, and tied to the change. Record misses and false alarms.</span></li>
                <li><strong>Measure review cost</strong><span>Track latency and the number of comments a person has to check.</span></li>
              </ol>
              <figcaption>Proposed evaluation, not a completed comparison. Keep feedback acceptance separate from correctness and compare both against simple tests or static checks when those can catch the same issue.</figcaption>
            </figure>
            <p>I would test retrieval before evaluating prompt adaptation so the result tells me which change mattered. A useful improvement would mean more correct, actionable findings at a tolerable false-alarm rate, not just more comments or higher acceptance on the cases that shaped the prompts.</p>
          </ArticleSection>

          <ArticleSection id="direction" label="07 / Direction" title="A memory for the review team, not an automatic merge button">
            <p>The most useful version would help a team remember why it made earlier review decisions. If a reviewer already identified a recurring ordering or rounding mistake, the tool could bring that example back when a similar change lands. I’d want it to show the earlier example beside the new claim, so the current reviewer can see when the precedent no longer applies.</p>
            <p>That workflow still needs review and operational safeguards. Code and feedback can be stored locally and may appear in logs; local inference isn’t a guarantee of confidentiality or network isolation. This is a development prototype with experimental patch tools, not a hardened multi-user service or a reason to let the model apply changes unattended.</p>
          </ArticleSection>

          <ArticleSection id="sources" label="08 / Sources" title="Inspect the implementation">
            <ul>
              <li><SiteLink href={source}>AutoAgent repository and setup notes</SiteLink></li>
              <li><SiteLink href={tree + 'src/app/api/critique/route.ts'}>Main critique endpoint</SiteLink> and <SiteLink href={tree + 'src/lib/llm/critic.ts'}>prompt and response handling</SiteLink></li>
              <li><SiteLink href={tree + 'src/lib/db/vector-store.ts'}>Embeddings, persistence, and retrieval</SiteLink></li>
              <li><SiteLink href={tree + 'tests/vector-store.test.cjs'}>Focused vector-index tests</SiteLink> and <SiteLink href={tree + 'docs/agent-performance-evaluation.md'}>feedback-reporting notes</SiteLink></li>
            </ul>
          </ArticleSection>
        </div>
      </ArticleChrome>
      <Footer />
    </div>
  );
}
