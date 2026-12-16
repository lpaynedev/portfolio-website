import type { ReactNode } from 'react';
import ArticleChrome, { ArticleSection } from './ArticleChrome';
import CaseStudySummary from './CaseStudySummary';
import Footer from './Footer';
import Navigation from './Navigation';
import SiteLink from './SiteLink';
import type { PortfolioProject } from '../data/portfolio';

type Source = { label: string; href: string };
type Study = {
  title: string;
  subtitle: string;
  problem: ReactNode;
  workflow: Array<{ title: string; body: string }>;
  flowNote: string;
  example: ReactNode;
  evidence: ReactNode;
  next: ReactNode;
  sources?: Source[];
  sourcesTitle?: string;
  privateSourceNote?: string;
};

const autoPyCode: Study = {
  title: 'A coding agent should leave a patch you can inspect',
  subtitle: 'AutoPyCode is a Python CLI experiment in bounding changes, running repository checks, and keeping a record of each coding job.',
  problem: <>
    <p>When I ask a model to fix a failing test, a confident summary tells me little. I need to see the patch, know which commands ran, and decide whether the result solves the task or just satisfies a narrow test. I built AutoPyCode around that review process.</p>
    <p>The target repository can specify allowed and denied paths, change-size limits, and commands such as its test suite. The CLI defaults to a local Ollama endpoint. That changes where model requests go by default, not what a configured test command is allowed to do.</p>
  </>,
  workflow: [
    { title: 'Start a bounded run', body: 'Read the task and repository configuration, then create a run branch.' },
    { title: 'Check the proposed diff', body: 'Parse the model output and enforce path, file-count, and line-count rules before applying it.' },
    { title: 'Run the configured checks', body: 'Run the repository’s commands. If a check fails, pass its outcome into the next attempt up to the configured cap.' },
    { title: 'Leave evidence', body: 'Save the last proposed diff if any, gate results, a run summary, and available command logs for review.' },
  ],
  flowNote: 'The branch and patch checks structure the experiment. They do not sandbox repository commands or guarantee recovery of preexisting uncommitted work.',
  example: <>
    <div className="bic-trace">
      <h3>A one-line repair with the answer fixed in advance</h3>
      <p>The integration fixture starts with an addition function that subtracts. A mock client supplies a known correction; the orchestrator applies it to a temporary repository and checks for a successful run and its expected artifacts. A separate test supplies an unapplicable patch and checks that the run stops at the attempt cap.</p>
    </div>
    <p>That split is useful: with the patch controlled, a failure points to the orchestration rather than the model. Success leaves the question of live model quality open.</p>
  </>,
  evidence: <>
    <p>The inspected tests check that a known patch can pass through the engine and leave review material. They do not establish how often Ollama solves unseen tasks, whether a correction survives independent review, or whether the tool works reliably across real repositories. The component named “learner” appends outcome notes; those notes are not evidence that later attempts improve.</p>
    <p>The orchestrator uses a hard reset on some failure paths. I would only run this prototype on a clean, disposable checkout and would not treat its default settings as network or filesystem isolation.</p>
  </>,
  next: <>
    <p>Run a fixed set of small, held-out Python repairs on disposable copies. Keep the known-patch run as the infrastructure control, then record which live attempts apply cleanly, pass independent tests, stay within scope, and receive human approval. Record every failure, not only the runs with a successful report.</p>
    <p>A practical use would be proposing small maintenance changes for a developer to review. The value is a patch and a check record that save review time, not handing the model responsibility for merging code.</p>
  </>,
  privateSourceNote: 'Based on the private repository’s CLI documentation, orchestrator, outcome logger, and two mock-client tests. No private repository, checkout details, logs, or demo are linked.',
};

const documentSearch: Study = {
  title: 'Find the passage before trying to answer the question',
  subtitle: 'Document Q&A Search turns uploaded text PDFs into keyword-matched excerpts with source filenames. The chat-style interface does not imply a model is generating answers.',
  problem: <>
    <p>When someone asks a question about a handbook or manual, the most useful first step may be finding the sentence they can read for themselves. I built this prototype around that smaller promise. It returns source text rather than writing an answer that might sound more certain than the document.</p>
    <p>The current search does not use an LLM, embeddings, or a vector index. The service receives the question and uploaded file data and searches the supplied documents for that request. Prior bubbles remain in the interface, but they do not supply context for a follow-up question.</p>
  </>,
  workflow: [
    { title: 'Extract text', body: 'The browser tries PDF.js on the first 50 pages. When extracted text is unavailable, the API has a limited fallback.' },
    { title: 'Find matching words', body: 'The chat route normalizes the question, filters common short terms, and scores documents by keyword matches.' },
    { title: 'Choose short passages', body: 'Return up to three excerpts drawn from the matching documents rather than generating new text with a model.' },
    { title: 'Name the source', body: 'Attach the filename to a retrieved passage so the reader can check it in the original PDF.' },
  ],
  flowNote: 'These are filename references, not page-level citations; the browser and server have different processing limits.',
  example: <>
    <figure className="bic-figure">
      <div className="bic-traces">
        <div className="bic-trace"><h3>When the words line up</h3><p>If a travel policy uses “expense reimbursement,” a question using those terms gives the keyword search a foothold.</p></div>
        <div className="bic-trace"><h3>When the document says it differently</h3><p>If it only says the company “repays travel costs,” a question using only “expense reimbursement” may miss the right passage.</p></div>
      </div>
      <figcaption>Invented examples of the matching behavior, not saved application results or a precision benchmark.</figcaption>
    </figure>
    <p>A question such as “Does that apply to contractors?” faces a different problem: “that” refers to a prior turn, which the backend does not use. A source filename helps a reader check a hit; it cannot recover a missing concept or missing context.</p>
  </>,
  evidence: <>
    <p>The source establishes a text extraction and lexical search path. It does not establish live hosting or retrieval accuracy. Text encoded as an image needs OCR, which is absent, and the server fallback is not reliable for complex PDFs. Extraction failures can reach the text path instead of being cleanly separated from search results. The 10 MB browser warning is also not a reliable server-side upload limit.</p>
  </>,
  next: <>
    <p>For a first useful release, I would separate extraction errors from indexable text, preserve page numbers, and test file-size and timeout behavior with real fixtures. Then I would grade retrieval on a small set of exact-term, paraphrase, and deliberately unanswered questions using known source pages. Keep this keyword search as a baseline when evaluating whether semantic retrieval is worth adding.</p>
    <p>The narrow use case is finding a checkable passage in a small set of text PDFs. I would not use this prototype for sensitive uploads or consequential policy interpretation without better access controls and verification.</p>
  </>,
  sourcesTitle: 'Public technical walkthrough',
  privateSourceNote: 'Take a text PDF with a travel policy and ask “Where does it explain expense reimbursement?” The browser extracts text from up to the first 50 pages, and the backend searches the text for words from that question. It returns matching excerpts and the filename; it does not generate an answer or provide a page number. If the policy phrases it differently, inspect the PDF directly. The source repository is private.',
};

const smartImage: Study = {
  title: 'Give each image a result you can review on its own',
  subtitle: 'Smart Image Insights is a multi-image upload prototype with a Next.js interface and a separate FastAPI model server.',
  problem: <>
    <p>Exploring a group of images is easier when each result is clearly tied to the file that produced it. I wanted someone to upload several files, analyze them individually, and see a failure on one file without losing results for the others.</p>
    <p>The interface distinguishes a detector’s object labels and supplied confidence scores from a captioner’s description of the scene. The two outputs answer different questions. A caption can add context, but it is not a classification with an accuracy score.</p>
  </>,
  workflow: [
    { title: 'Choose images', body: 'The browser keeps per-image state for selection, analysis, and retry.' },
    { title: 'Ask the inference server', body: 'On request, send the image to the configured FastAPI analysis endpoint rather than running the models in the frontend.' },
    { title: 'Run distinct models', body: 'The primary backend uses YOLOv5n for detections and BLIP for a caption; CLIP and FAISS support a separate search path.' },
    { title: 'Show output or failure', body: 'Display validated labels and a caption. Leave unknown detector confidence unavailable, and offer retry when a request fails.' },
  ],
  flowNote: 'The primary service keeps its image records and search index in process memory. The retrieval endpoint is not part of the main upload interface.',
  example: <>
    <figure className="bic-figure">
      <div className="bic-traces">
        <div className="bic-trace"><h3>One image gets a result</h3><p>The card shows the detector’s object labels and any scores it actually receives, next to the generated description.</p></div>
        <div className="bic-trace"><h3>Another analysis request fails</h3><p>That card shows a retryable error. It does not display example detections in place of missing inference.</p></div>
      </div>
      <figcaption>Illustration of per-image state. No detections, captions, or timing measurements from a new run are claimed here.</figcaption>
    </figure>
  </>,
  evidence: <>
    <p>The repository’s focused response tests cover zero confidence, missing confidence, invalid payloads, mock rejection, and backend or network errors. They evaluate how the interface handles responses, not whether the model recognizes the right objects. I did not verify a hosted deployment or a full inference run for this write-up.</p>
    <p>Images leave the browser for the chosen backend. The prototype does not provide persistent image storage, authentication, or upload quotas. A model server reporting healthy also does not by itself establish that each model is ready for an end-to-end request.</p>
  </>,
  next: <>
    <p>Run a small, fixed set of public test images against the primary backend, including crowded scenes, low light, an unsupported file, a model startup failure, and a batch with one failed request. Record detector misses and false positives separately from inaccurate captions. Track per-image latency and whether the interface makes failures clear.</p>
    <p>The use I would pursue is a first-pass review queue for a photographer or collection manager. Automatic suggestions could speed up browsing, provided people can see where a label came from and correct it before treating it as catalog data.</p>
  </>,
  sources: [
    { label: 'Project README and frontend/backend boundaries', href: 'https://github.com/lpaynedev/smart-image-insights/blob/main/README.md' },
    { label: 'Primary FastAPI inference service', href: 'https://github.com/lpaynedev/smart-image-insights/blob/main/huggingface_space/app.py' },
    { label: 'Response contract tests', href: 'https://github.com/lpaynedev/smart-image-insights/blob/main/scripts/analysis-response.test.mjs' },
  ],
};

const fuguely: Study = {
  title: 'Fuguely · Cancel one lesson, keep the series',
  subtitle: 'I built a scheduling prototype for music teachers. When a student cancels one Tuesday, the teacher can offer that time to someone else and keep next Tuesday’s lesson in place.',
  problem: <>
    <p>A weekly student can miss one lesson without giving up their place. The teacher needs to know who can book the opening. The student needs to know whether the missed lesson qualifies for a makeup credit.</p>
    <p>In this Next.js and Firestore version of Fuguely, I kept the weekly booking intact and recorded an exception for the date. That makes later lessons predictable. The tradeoff is that the availability check has to reconcile the series, any exceptions and existing one-time bookings before it can show a slot.</p>
  </>,
  workflow: [
    { title: 'Set the rule', body: 'The teacher decides whether students can request one-time bookings.' },
    { title: 'Cancel a date', body: 'A single cancellation marks the lesson canceled and records the date against the series.' },
    { title: 'Check availability', body: 'The booking view checks existing reservations before offering an eligible opening.' },
    { title: 'Check credit', body: 'The cancellation path also checks whether a paid lesson qualifies for a teacher-specific makeup credit.' },
  ],
  flowNote: 'I verified these paths in source. A credit covers a future lesson. It does not send money back to the student’s card.',
  example: <>
    <figure className="bic-figure">
      <div className="bic-traces">
        <div className="bic-trace">
          <h3>Before the cancellation</h3>
          <p>First Tuesday, 4 pm · Weekly student</p>
          <p>Next Tuesday, 4 pm · Weekly student</p>
        </div>
        <div className="bic-trace">
          <h3>After one cancellation</h3>
          <p>First Tuesday, 4 pm · Open for one booking</p>
          <p>Next Tuesday, 4 pm · Weekly student</p>
        </div>
      </div>
      <figcaption>Illustrative schedule with one-time bookings enabled and no conflicting reservations. All times are fictional.</figcaption>
    </figure>
    <p>The eligibility decision is separate. A slot can be available even if the cancellation did not qualify for a makeup credit.</p>
  </>,
  evidence: <>
    <p>I checked the single-date and whole-series branches in the cancellation handler, and the booking view’s treatment of a canceled occurrence. The calendar and credit records are separate writes. If only one succeeds, the system needs a way to detect the mismatch and recover.</p>
    <p>This walkthrough describes the TypeScript, Next.js and Firestore prototype. Its source is private. The code review covers booking logic. I haven’t verified a live pilot or payment settlement.</p>
  </>,
  next: <>
    <p>I would create a recurring lesson in a sandbox, cancel one date twice and verify that the two calendars agree, the next lesson stays booked and the student receives at most one credit. Then I’d interrupt the credit update and check how the teacher can recover.</p>
  </>,
  sourcesTitle: 'Project history',
  sources: [{ label: 'Early scheduling work from December 2022', href: 'https://github.com/lpaynedev/fuguely-site/commit/eaa7426372ca776efef8b9e6012d29cb1d69d40e' }],
  privateSourceNote: 'The public commit documents an earlier implementation. This case study covers the later private prototype.',
};

const studies: Record<string, Study> = {
  autopycode: autoPyCode,
  'document-qa-chatbot': documentSearch,
  'smart-image-insights': smartImage,
  fuguely,
};

export default function ArchivedProjectResearch({ project }: { project: PortfolioProject }) {
  const study = studies[project.id];
  if (!study) return null;

  return <div className="portfolio-shell">
    <Navigation />
    <ArticleChrome
      backHref="/projects/"
      backLabel="Back to projects"
      eyebrow={project.id === 'fuguely' ? 'Independent product / Fuguely' : `Project archive / ${project.title}`}
      title={study.title}
      subtitle={study.subtitle}
      details={[
        { label: 'Author', value: 'Luke Payne' },
        { label: 'Stack', value: project.tags.slice(0, 3).join(' · ') },
        { label: 'Status', value: project.status ?? 'Prototype', accent: true },
      ]}
      contents={[
        { href: '#problem', label: 'What I built and why' },
        { href: '#workflow', label: 'How it works' },
        { href: '#example', label: 'A concrete example' },
        { href: '#evidence', label: 'Evidence and limitations' },
        { href: '#next', label: 'What I would test next' },
        { href: '#sources', label: study.sourcesTitle ?? 'Project sources' },
      ]}
    >
      <div className="bic-research">
        {project.id === 'fuguely' && <CaseStudySummary
          built="Teacher and student scheduling flows with one-time bookings, recurring lessons and cancellation rules."
          verified="The source separates a single missed date from a series cancellation. A separate check determines makeup eligibility."
          inspect={<>Compare the <a className="accent-link" href="#example">two calendars</a> and see the <a className="accent-link" href="#sources">early public work</a>.</>}
        />}
        <ArticleSection id="problem" label="01 / Problem" title="What I built and why">{study.problem}</ArticleSection>
        <ArticleSection id="workflow" label="02 / Design" title="How it works">
          <figure className="bic-figure">
            <ol className="bic-flow" aria-label={`${project.title} workflow`}>
              {study.workflow.map(step => <li key={step.title}><strong>{step.title}</strong><span>{step.body}</span></li>)}
            </ol>
            <figcaption>{study.flowNote}</figcaption>
          </figure>
        </ArticleSection>
        <ArticleSection id="example" label="03 / Walkthrough" title="A concrete example">{study.example}</ArticleSection>
        <ArticleSection id="evidence" label="04 / Verification" title="What the evidence supports">{study.evidence}</ArticleSection>
        <ArticleSection id="next" label="05 / Follow-up" title="What I would test next">{study.next}</ArticleSection>
        <ArticleSection id="sources" label="06 / Sources" title={study.sourcesTitle ?? 'Project sources'}>
          {study.sources && <ul>{study.sources.map(source => <li key={source.href}><SiteLink href={source.href}>{source.label}</SiteLink></li>)}</ul>}
          {study.privateSourceNote && <p>{study.privateSourceNote}</p>}
        </ArticleSection>
      </div>
    </ArticleChrome>
    <Footer />
  </div>;
}
