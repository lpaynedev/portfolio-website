import Image from 'next/image';
import ArticleChrome, { ArticleSection } from './ArticleChrome';
import CaseStudySummary from './CaseStudySummary';
import Footer from './Footer';
import Navigation from './Navigation';
import SiteLink from './SiteLink';

const repo = 'https://github.com/lpaynedev/llm-tool-calling-lab';
const article = '/lab/llm-tool-calling-lab-first-release/';

export default function ToolCallingResearch() {
  return <div className="portfolio-shell"><Navigation />
    <ArticleChrome backHref="/projects/" backLabel="Back to work"
      eyebrow="Applied ML case study / LLM Tool Calling Lab"
      title="When the model runs the right tool but gives the wrong answer"
      subtitle="A local chatbot for numerical data that lets me inspect the work behind its answer. I built it as an app and an experiment: does asking the same model to plan more carefully help it finish a two-turn analysis?"
      details={[{label:'Author',value:'Luke Payne'},{label:'Stack',value:'Python · Streamlit · Ollama · scikit-learn'},{label:'Evidence',value:'Frozen experimental release v0.1.0',accent:true}]}
      contents={[{href:'#problem',label:'The question'},{href:'#workflow',label:'How the app works'},{href:'#demo',label:'A recorded run'},{href:'#benchmark',label:'What the comparison found'},{href:'#next',label:'Next experiment'},{href:'#sources',label:'Code and evidence'}]}>
      <div className="bic-research">
        <CaseStudySummary
          built="A local chatbot that runs bounded scikit-learn tools and saves the results beside its answers."
          verified="Extra planning instructions did not improve pass rates in the held-out synthetic benchmark: 31 of 48 runs passed, versus 33 of 48 with generic instructions."
          inspect={<>See the <SiteLink className="accent-link" href="#demo">recorded comparison</SiteLink> or open the <SiteLink className="accent-link" href={repo}>source and setup</SiteLink>.</>}
        />
        <ArticleSection id="problem" label="01 / Question" title="Give the model a way to show its work">
          <p>Suppose you have a spreadsheet and want to know whether its columns predict an outcome. A chatbot can name a plausible method without ever fitting it. Even if it fits one, it might mix up what was measured on the next turn. I wanted to make those two failures distinguishable.</p>
          <p>The app uses a local Qwen3 model to choose from eight scikit-learn methods across prediction, binary classification, anomaly ranking, and exploratory grouping. The software that runs the methods controls data splitting, fitting, timeouts, and saved outputs. The model describes the analysis; it doesn’t write and execute arbitrary analysis code.</p>
        </ArticleSection>
        <ArticleSection id="workflow" label="02 / Design" title="Keep deciding, running, and checking separate">
          <figure className="bic-figure"><ol className="bic-flow" aria-label="Tool Calling Lab workflow">
            <li><strong>Ask about the table</strong><span>Start with a numerical question and an eligible target or analysis goal.</span></li>
            <li><strong>Choose a method</strong><span>The local model picks a permitted tool. The initial question and follow-up share one run budget.</span></li>
            <li><strong>Run it and save the result</strong><span>Python fits and records the method on specified rows; evaluation-only labels stay out of chat.</span></li>
            <li><strong>Check the explanation</strong><span>Read the answer beside its evidence. The conversation is scored separately from the fit.</span></li>
          </ol><figcaption>Two successful fits are not enough if the follow-up fails to compare what they found.</figcaption></figure>
        </ArticleSection>
        <ArticleSection id="demo" label="03 / Recorded run" title="Two methods, one validation split">
          <p>In this recorded synthetic example, Random Forest had a validation mean absolute error of 0.7686 versus 3.0326 for the training-median baseline. Asked for the other eligible method, the app fit Ridge on the same split and reported 0.1420. Lower is better on those rows. The first answer nonetheless called its result significant without a significance test. The saved numbers let me keep the measurement and reject the overclaim.</p>
          <figure className="bic-figure"><Image className="lab-screenshot" src="/images/lab/llm-tool-calling-lab/02-follow-up-comparison.png" width={1440} height={1050} alt="Recorded local Tool Calling Lab session comparing Random Forest and Ridge on the same synthetic validation data"/><figcaption>Post-release demonstration with synthetic data, separate from the held-out benchmark. See the full screenshots and explanation in the <SiteLink href={article}>release write-up</SiteLink>.</figcaption></figure>
        </ArticleSection>
        <ArticleSection id="benchmark" label="04 / Results" title="Extra planning instructions did not help here">
          <p>Both arms got the same local backend, tools, data access, and caps. The only intervention was added planning instructions, not a new model or a trained planner. The comparison covered 24 distinct held-out synthetic datasets with two fixed-seed runs per arm per dataset. A pass required both turns to satisfy structural checks and the applicable review criteria.</p>
          <figure className="bic-figure"><div className="bic-result-grid" aria-label="Frozen evaluation counts">
            <div><strong>33 / 48</strong><span>Generic tool-calling conversations passed.</span></div>
            <div><strong>31 / 48</strong><span>Conversations with added planning passed.</span></div>
            <div><strong>5 / 24</strong><span>Anomaly conversations across both arms passed.</span></div>
          </div><figcaption>The repeat runs are not extra independent datasets. The evaluation used one backend and unblinded AI reviewers; this is not a significance claim or a production benchmark.</figcaption></figure>
          <p>One recorded anomaly episode makes the result tangible: Isolation Forest and Local Outlier Factor both ran, but the follow-up repeated the first method’s ranking rather than comparing them. The structure passed; the answer didn’t. That points to a specific product problem rather than a reason to add a longer prompt.</p>
        </ArticleSection>
        <ArticleSection id="next" label="05 / Direction" title="Make the next comparison accountable to both results">
          <p>I would keep the executor and the simpler prompt, then test one bounded change: a comparison response that must use both recorded results and state where they agree or differ. I would rerun on fresh anomaly questions under the same budget and count a miss when a fit succeeds but the requested comparison does not arrive.</p>
          <p>The useful product would help a person decide what to inspect next in numerical data while making it easy to catch a bad explanation. The current app works as a local test bed; it does not establish that its rankings or explanations are dependable on a team’s real data.</p>
        </ArticleSection>
        <ArticleSection id="sources" label="06 / Sources" title="Open the code, study, and saved runs">
          <ul><li><SiteLink href={article}>Read the full evaluation and follow one failed episode</SiteLink></li><li><SiteLink href={repo}>Browse the application source and setup instructions</SiteLink></li><li><SiteLink href={repo + '/blob/v0.1.0/EVALUATION.md'}>Read the frozen comparison protocol</SiteLink></li><li><SiteLink href={repo + '/releases/tag/v0.1.0'}>Download the release and its evidence bundle</SiteLink></li></ul>
        </ArticleSection>
      </div>
    </ArticleChrome><Footer /></div>;
}
