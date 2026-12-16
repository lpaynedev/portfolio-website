import { profileMetadata } from '../../profileMetadata';
import ArticleChrome, { ArticleSection } from '../../components/ArticleChrome';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export const metadata = profileMetadata(
  'Can a Local Model Fix Its Own Code? | Luke Payne',
  'Replay a Python word-counter repair on a Unicode edge case. One more practice check passed and both versions passed the same eight held-out checks.',
  '/lab/evolutionary-coding-part-1/',
);

const prompt = 'Run the lab’s deliberately failing Python word-counter repair demo. Show me the before-and-after test scores and the winning Python code right here in chat.';
const diff = '- low = ch.lower()\n- if ("a" <= low <= "z"):\n-     current = current + low\n+ if ("A" <= ch <= "Z") or ("a" <= ch <= "z"):\n+     current = current + ch.lower()';

export default function EvolutionaryCodingLesson() {
  return <div className="portfolio-shell">
    <Navigation />
    <ArticleChrome backHref="/lab/" backLabel="Back to writing" eyebrow="Tutorial series / Part 1"
      title="Can a local model fix its own code?"
      subtitle="Evolutionary Coding on Local Hardware: Experiments in Recursive Self-Improvement"
      details={[{label:'Author', value:'Luke Payne'}, {label:'Hardware',value:'RTX 5080 / Qwen 27B / Ollama'}, {label:'Evidence',value:'One verified Companion repair',accent:true}]}
      contents={[{href:'#try',label:'Try the prompt'},{href:'#lineage',label:'Follow the revision'},{href:'#loop',label:'Understand the loop'},{href:'#next',label:'The next experiment'}]}>
      <div className="bic-research">
        <ArticleSection id="try" label="01 / Try it" title="Start with a test that can fail">
          <p><a className="accent-link" href="https://github.com/lpaynedev/evolutionary-coding-lab">View source and replay the demo on GitHub →</a></p>
          <p>I ran this in OpenClaw Windows Companion with the Evolutionary Coding Lab connected to local Qwen 27B. The task was a Python word counter with a known bug. Here’s the exact prompt I used:</p>
          <blockquote className="border-l-4 border-[var(--ink)] pl-4">{prompt}</blockquote>
          <p>The rule is simple: a word is a contiguous run of ASCII letters. The Kelvin sign <code>K</code> is not an ASCII letter, so <code>AKB</code> should count as <code>a</code> and <code>b</code>. The original lowercased the character first. Python turns <code>K</code> into <code>k</code>, so the counter saw one word, <code>akb</code>.</p>
        </ArticleSection>
        <ArticleSection id="lineage" label="02 / One revision" title="Follow the failure into the fix">
          <figure className="bic-figure">
            <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]" aria-label="The original candidate led to revision one">
              <details className="border border-[var(--rule)] p-4">
                <summary className="cursor-pointer font-semibold">Original candidate<span className="block text-sm font-normal">6/7 visible · 8/8 held out</span></summary>
                <p>For <code>AKB</code>, expected <code>{'{"a": 1, "b": 1}'}</code>; got <code>{'{"akb": 1}'}</code>.</p>
              </details>
              <svg width="36" height="26" viewBox="0 0 36 26" className="mx-auto rotate-90 sm:rotate-0" aria-hidden="true"><path d="M3 13h28m-8-7 8 7-8 7" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
              <details className="border-2 border-[var(--accent)] p-4">
                <summary className="cursor-pointer font-semibold">Revision 1 · accepted<span className="block text-sm font-normal">7/7 visible · 8/8 held out</span></summary>
                <p>Checks the original character before lowercasing. The previously failing case now passes.</p>
              </details>
            </div>
            <figcaption>The real run’s directed acyclic graph, or DAG. A node is a saved version plus its test results. An arrow means “this version was revised from that one.” Open either node for its evidence.</figcaption>
          </figure>
          <details className="border border-[var(--rule)] p-4"><summary className="cursor-pointer font-semibold">Show the actual code change</summary><pre className="mt-4 overflow-x-auto whitespace-pre p-3"><code>{diff}</code></pre></details>
          <p>Companion returned the exact winning function in chat. The model needed one proposal. All eight separate cases still passed.</p>
        </ArticleSection>
        <ArticleSection id="loop" label="03 / The method" title="Let tests decide what survives">
          <figure className="bic-figure"><ol className="bic-flow">
            <li><strong>Propose</strong><span>Generate candidate code within the same task constraints.</span></li>
            <li><strong>Evaluate</strong><span>Score candidates with the same visible tests.</span></li>
            <li><strong>Revise</strong><span>Send useful failures back, propose a child, and score it again.</span></li>
            <li><strong>Verify</strong><span>Run the selected candidate on separate cases the model has not seen.</span></li>
          </ol><figcaption>What the lab is designed to do. The verified repair above shows one pass through the feedback loop.</figcaption></figure>
        </ArticleSection>
        <ArticleSection id="next" label="04 / Next experiment" title="Can the lab learn a better way to revise?">
          <p>In a separate local run, Qwen generated two distinct word counters: A passed 6/7 visible checks and B passed 7/7. I gave A the repair turn because it exposed a real failure. Its revision, C, passed 7/7. A and C both passed 8/8 held-out checks. C tied B on visible checks; I did not score B on the held-out set. The loop worked, but this does not show that it beat the best first try.</p>
          <figure className="bic-figure">
            <ol className="bic-flow" aria-label="Planned experiment, not yet verified">
              <li><strong>Read earlier branches</strong><span>Give Qwen their code changes, ancestry, and visible test outcomes.</span></li>
              <li><strong>Propose one new repair rule</strong><span>For example: check a failing edge case against a sibling branch before choosing what to revise.</span></li>
              <li><strong>Compare old and new</strong><span>Use the same local model, fresh tasks, fixed tests, and equal request budgets.</span></li>
              <li><strong>Keep it only if it wins</strong><span>Require better results with no regressions. Use a separate, untouched set for the next round.</span></li>
            </ol>
            <figcaption>Planned research, not a completed result. The model weights and evaluator stay fixed; only the lab’s repair instructions can change.</figcaption>
          </figure>
          <p>A repair changes one program. This next experiment asks whether the lab can change how it works and fix more problems it has never seen. That’s the step toward recursive self-improvement I want to test on local hardware.</p>
          
        </ArticleSection>
      </div>
    </ArticleChrome>
    <Footer />
  </div>;
}
