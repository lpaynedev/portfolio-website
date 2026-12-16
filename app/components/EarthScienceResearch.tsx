import ArticleChrome, { ArticleSection } from './ArticleChrome';
import CaseStudySummary from './CaseStudySummary';
import Footer from './Footer';
import Navigation from './Navigation';
import SiteLink from './SiteLink';

const repo = 'https://github.com/lpaynedev/NASA_CMR_AGENT';
const code = repo + '/blob/main';
const cmrDocs = 'https://cmr.earthdata.nasa.gov/search/site/docs/search/api.html';
const sections = [
  { href: '#brief', label: 'The discovery problem' },
  { href: '#workflow', label: 'Design and workflow' },
  { href: '#example', label: 'A precipitation walkthrough' },
  { href: '#evidence', label: 'Result provenance and API behavior' },
  { href: '#evaluation', label: 'Test coverage and limitations' },
  { href: '#next', label: 'What I would measure next' },
];

export default function EarthScienceResearch() {
  return <div className="portfolio-shell">
    <Navigation />
    <ArticleChrome
      backHref="/projects/"
      backLabel="Back to work"
      eyebrow="Engineering case study / Earth Science Dataset Search"
      title="How I built a search API for Earth science data"
      subtitle="I built a Python API that translates a question into a search of NASA’s public Common Metadata Repository. The response shows which records came back and the dates and places they cover. This was an independent prototype."
      details={[
        { label: 'Author', value: 'Luke Payne' },
        { label: 'Stack', value: 'Python · LangGraph · FastAPI · Chroma' },
        { label: 'Status', value: 'Independent assessment prototype', accent: true },
      ]}
      contents={sections}
    >
      <div className="bic-research">
        <CaseStudySummary
          built="A FastAPI and LangGraph prototype that translates research questions into searches of NASA’s public metadata."
          verified="All 29 tests passed on a local run, including checks for caching and failed requests. Most use controlled responses. Live search quality is still unmeasured."
          inspect={<>See the <a className="accent-link" href={code + "/cmr_agent/cmr/client.py"}>Python client</a>, its <a className="accent-link" href={code + "/tests/test_collection_cache.py"}>cache test</a> and a <SiteLink className="accent-link" href="#example">precipitation example</SiteLink>.</>}
        />
        <ArticleSection id="brief" label="01 / Problem" title="Finding the right records">
          <p>I built this prototype to explore the work between asking a question and finding data worth checking. Someone investigating regional rainfall might know the phenomenon, place, and period, but not a NASA product name. A language model can suggest one immediately. That does not tell the researcher whether its metadata covers the requested period, or whether individual records cover the area they care about.</p>
          <p>I used NASA’s public Common Metadata Repository (CMR) as the source for catalog records and gave the model a bounded role: help turn the request into a search and explain what came back. The point was to give someone a useful starting list they could verify. This is independent work, not an official NASA product or an operational service.</p>
          <figure className="bic-figure">
            <div className="bic-result-grid" aria-label="Three kinds of CMR records">
              <div><strong>Collection</strong><span>A dataset’s catalog entry: what product is this?</span></div>
              <div><strong>Granule</strong><span>An individual unit of data in a collection: which records intersect the request?</span></div>
              <div><strong>Variable</strong><span>A measurement described in the metadata: what does the product report?</span></div>
            </div>
            <figcaption>Those are different levels of evidence. Finding a collection is not the same as checking a particular granule or confirming that a measurement suits the analysis. <SiteLink href={cmrDocs}>NASA CMR search documentation</SiteLink></figcaption>
          </figure>
        </ArticleSection>

        <ArticleSection id="workflow" label="02 / Design" title="Put the search plan before the answer">
          <p>The full FastAPI query runs a LangGraph workflow. Its steps run in sequence, so intent, validation, the plan, the actual searches, and the summary have separate responsibilities. Concurrent work happens inside the CMR request stage, not across the agents in the graph.</p>
          <figure className="bic-figure">
            <ol className="bic-flow" aria-label="Earth Science Dataset Search query workflow">
              <li><strong>Interpret the question</strong><span>Extract intent and infer date or area filters when possible; collect relevant local reference snippets separately.</span></li>
              <li><strong>Check and plan</strong><span>Record feasibility and build candidate searches. If validation fails, the full graph skips the catalog stage.</span></li>
              <li><strong>Retrieve records</strong><span>Query CMR for collections, variables, and granules as the plan requires. Use caching, retries, and a circuit breaker in the search integration.</span></li>
              <li><strong>Summarize the evidence</strong><span>Return counts, coverage summaries and candidate leads alongside the query log and structured analysis.</span></li>
            </ol>
            <figcaption>The planner can propose a route to the evidence. The metadata returned by the catalog is the evidence. <SiteLink href={code + '/cmr_agent/graph/pipeline.py'}>Inspect the graph and output schema</SiteLink></figcaption>
          </figure>
          <p>I limited each request to three attempts with increasing delays. That gives a brief interruption time to clear, but a failing request can keep the caller waiting. After repeated failures the circuit breaker temporarily stops new requests from reaching the catalog. <SiteLink href={code + '/tests/test_circuit_breaker.py'}>Inspect the failure test</SiteLink></p>
          <p>Chroma gives the prototype a way to retrieve snippets from locally ingested reference documents. Those snippets are a separate source of context and do not confirm that a NASA collection was returned. The optional hosted language-model routes have deterministic fallbacks, so the documented local setup can run without paid model keys. Catalog queries still use the internet, and local embeddings may require a first-run download.</p>
        </ArticleSection>

        <ArticleSection id="example" label="03 / Walkthrough" title="What I would inspect for a precipitation search">
          <figure className="bic-figure">
            <div className="bic-traces">
              <div className="bic-trace">
                <h3>The request</h3>
                <p className="bic-instruction">“Find precipitation datasets global 2015–2023.”</p>
                <p>Topic: precipitation. Period: 2015 through 2023. Area: global. The request leaves product version, measurement units, and resolution unspecified.</p>
              </div>
              <div className="bic-trace">
                <h3>The review</h3>
                <p>Check the inferred dates and search log before interpreting the candidates. For each promising entry, verify its coverage, measurement definition, and product version in the catalog and product documentation.</p>
              </div>
            </div>
            <figcaption>Walkthrough based on the documented CLI example, not a captured response, a current hit count, or a recommendation for a particular product.</figcaption>
          </figure>
          <p>Specific constraints matter. In a question about a watershed, for example, a broad bounding box might retrieve relevant-looking records without matching the watershed itself. A coverage chart based on the returned sample cannot tell me whether a gap comes from the product, the filters, or the slice of results fetched. I would take the chart as a prompt for a more precise search, not as a finding about rainfall.</p>
        </ArticleSection>

        <ArticleSection id="evidence" label="04 / Implementation" title="Keep retrieved results and suggested leads distinguishable">
          <p>The full response contains the inferred constraints, plan, CMR query log, structured results, and source labels for candidate recommendations. The implementation separates collections returned by a search, related records found through variables, context-document matches, and keyword suggestions. For instance, the fallback code can suggest GPM IMERG from a precipitation keyword when other lead sources have produced none. That is a lead to verify, not proof that CMR returned it for this request. Candidate order is heuristic rather than a scientific score.</p>
          <figure className="bic-figure">
            <div className="bic-traces">
              <div className="bic-trace">
                <h3>Full query and CLI</h3>
                <p><code>/query</code> returns the graph’s final state. The CLI’s streaming option emits updates from that same graph.</p>
                <p>Use these paths when inspecting the full planning and retrieval flow.</p>
              </div>
              <div className="bic-trace">
                <h3>HTTP event stream</h3>
                <p><code>/stream</code> sends server-sent events from a separate collection-and-variable search flow.</p>
                <p>It does not share the full planner, granule retrieval, or validation gate. An event stream is not proof the full graph ran.</p>
              </div>
            </div>
            <figcaption>The interfaces expose different behavior, despite the shared project name. <SiteLink href={code + '/server/main.py'}>Inspect both HTTP paths</SiteLink></figcaption>
          </figure>
          <p>Some numbers are deliberately absent: the code leaves unmeasured API-call counts and retry totals unset. The local retrieval layer has a more consequential ambiguity: an empty result can mean no matching documents or a store failure. I would surface those states separately before relying on retrieval in a deployment.</p>
        </ArticleSection>

        <ArticleSection id="evaluation" label="05 / Evidence" title="What the tests cover">
          <p>On December 16, 2026 (UTC), the local Python 3.12 run of <code>python -m pytest -q</code> passed 29 tests at <SiteLink href={repo + "/tree/d1ee72fcb48b214a039807dd9596d7433b7b07c8"}>revision d1ee72f</SiteLink>. In the cache test, running the same plan twice required one collection ID lookup. Fifteen dependency warnings remained. The suite uses controlled responses to make failures repeatable. I would need live queries and expert review to measure relevance.</p>
          <p>The application searches descriptions of datasets. It does not fetch and analyze the underlying observations, perform an exhaustive inventory, or establish that one product is scientifically better than another. The local web server also lacks authentication and durable session storage; restarting it loses conversation history. A system that returns a sensible answer once is not yet a dependable service.</p>
        </ArticleSection>

        <ArticleSection id="next" label="06 / Proposed evaluation" title="Test whether it gets a researcher to a usable candidate">
          <p>I would start with a small set of real discovery questions and have an Earth science reviewer define which collection IDs are defensible starting points and why. I would include vague places, incompatible dates, valid searches with no results, and cases where a plausible product name is not returned by the catalog.</p>
          <p>On the same catalog responses, compare a keyword-and-filter baseline, the rule-only graph, and the graph with model assistance. Measure time to the first reviewer-accepted candidate, whether the shortlist contains a supported candidate, and how often summaries assert something that the returned metadata does not support. Compare the two HTTP routes separately, so a faster partial result does not get credit for checks it never performed.</p>
          <p>The application I would pursue is a repeatable research intake step: hand an analyst a short list, the exact search behind it, and the assumptions still to verify. The useful gain would be less time spent translating requests into catalog filters without making the evidence harder to check.</p>
        </ArticleSection>

        <ArticleSection id="sources" label="07 / Sources" title="Inspect the implementation">
          <ul>
            <li><SiteLink href={code + '/README.md'}>Project README, reproduction commands, and scope</SiteLink></li>
            <li><SiteLink href={code + '/cmr_agent/graph/pipeline.py'}>LangGraph nodes, routing, and structured response</SiteLink></li>
            <li><SiteLink href={code + '/server/main.py'}>FastAPI query and streaming implementations</SiteLink></li>
            <li><SiteLink href={repo + '/tree/main/tests'}>Project regression tests</SiteLink></li>
            <li><SiteLink href={cmrDocs}>NASA Common Metadata Repository Search API</SiteLink></li>
          </ul>
        </ArticleSection>
      </div>
    </ArticleChrome>
    <Footer />
  </div>;
}
