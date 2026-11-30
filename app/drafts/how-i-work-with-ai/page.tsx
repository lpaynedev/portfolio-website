import type { Metadata } from "next";
import ArticleChrome, { ArticleSection } from "../../components/ArticleChrome";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import SiteLink from "../../components/SiteLink";
import PublicationVisual from "../../components/PublicationVisual";

const description = "How I use dot to finish work I can inspect: define done, review an artifact, protect my attention, and publish only what I can substantiate.";

export const metadata: Metadata = {
  title: "How I finish projects with dot | Living guide",
  description,
  robots: { index: false, follow: false },
};

export default function DotFieldGuide() {
  return <div className="portfolio-shell"><Navigation />
    <ArticleChrome backHref="/lab/" backLabel="Back to writing"
      eyebrow="Early-adopter field notes / Living guide"
      title="How I finish projects with dot"
      subtitle="I get the most out of dot when I can point to what changed, judge whether it works, and make the next decision without reconstructing the whole conversation."
      contents={[
        { href: "#explore", label: "Turn an idea into a finish line" },
        { href: "#review", label: "Show the thing I’m being asked to judge" },
        { href: "#scope", label: "Work independently without checking in constantly" },
        { href: "#evidence", label: "Make every claim traceable" },
        { href: "#release", label: "Treat publication as its own milestone" },
      ]}
    >
      <div className="bic-research">
      <aside className="my-7 border-y border-[var(--line)] py-5 text-sm leading-7 text-[var(--muted)]" aria-label="Living article revision note">
        <p className="eyebrow">Living field notes / <time dateTime="2026-11-29">November 29, 2026</time></p>
        <p className="mt-3">My first version was about getting from an idea to a draft. I’ve put more weight on what happens after that: making the work easy to review, knowing when to interrupt me, and deciding what’s ready to put my name on.</p>
      </aside>
      <ArticleSection id="explore" label="01 / Scope" title="Turn an idea into a finish line">
        <p>I often think out loud before I know what I want. “What if I rebrand as a researcher?” was worth discussing before touching the portfolio. The work started when I could describe the outcome: a homepage that sounds like me, describes what I can build for someone, and shows a real example. I wanted a preview before changing the live site.</p>
        <p>That gives dot room to decide how to build it without guessing what I’m authorizing. I try to name what should exist, what must stay untouched, and what I’ll use to decide whether it’s done.</p>
        <PublicationVisual block={{
          type: "diagram", layout: "flow", title: "How I hand off a piece of work",
          caption: "I can change direction after seeing the result. A preview or a passing test is a review point, not permission to publish.",
          groups: [{ title: "From intent to a decision", items: [
            { label: "Goal", title: "Define done", text: "Name the deliverable, what stays untouched, and how I’ll check the result.", tone: "neutral" },
            { label: "Work", title: "Build within scope", text: "Make reversible decisions and test the result through the same entry point I’ll use.", tone: "recorded" },
            { label: "Evidence", title: "Bring back the artifact", text: "Show the preview, the diff, the recorded run, or the exact blocker.", tone: "recorded" },
            { label: "Decision", title: "Review before release", text: "Keep it, revise it, or decide separately to publish it.", tone: "neutral" },
          ] }],
        }} />
      </ArticleSection>
      <ArticleSection id="review" label="02 / Review" title="Show the thing I’m being asked to judge">
        <p>The portfolio hero originally used an illustration that could have been on anyone’s site. I asked for something I could prove from my own work. The preview replaced the illustration with an actual <SiteLink href="/projects/llm-tool-calling-lab/">Tool Calling Lab screenshot</SiteLink>. It shows a question, a model answer, and the evidence behind it. The example is labeled synthetic, and the write-up explains where the answer went too far.</p>
        <p>Once I saw it in place, I could also tell that “Let’s talk about your project” felt too forward. “See what I’ve built” lets a visitor judge the work first. That was a useful correction precisely because I could react to a working page rather than a list of proposed design choices.</p>
        <PublicationVisual block={{
          type: "diagram", layout: "comparison", title: "Trade a general claim for something a reader can check",
          caption: "Two choices from the portfolio preview. The screenshot is from a demonstration, not a claim about client results.",
          groups: [
            { title: "Before the review", items: [
              { label: "Hero image", title: "Generic architecture graphic", text: "It described the category of work, but it didn’t show anything I had built.", tone: "neutral" },
              { label: "First action", title: "Ask the visitor to talk", text: "It asked for a conversation before giving them a reason to have one.", tone: "neutral" },
            ] },
            { title: "After the review", items: [
              { label: "Hero image", title: "A recorded run", text: "Read the question and evidence, then click through to the original example.", tone: "recorded" },
              { label: "First action", title: "See what I’ve built", text: "The work becomes the invitation. Contact is available without being the first ask.", tone: "recorded" },
            ] },
          ],
        }} />
      </ArticleSection>
      <ArticleSection id="scope" label="03 / Attention" title="Work independently without checking in constantly">
        <p>I want to hand off a task and turn my attention elsewhere. It helps to hear at the start that the task is understood. After that, I want an update when I can use it: a result worth reviewing, a blocker that needs me, or a time-sensitive choice. I don’t need a message for each intermediate step.</p>
        <p>Inside the agreed scope, investigate a reversible problem before asking me to solve it. If the missing piece is access to a checkout, find out which checkout and what permission is missing. Keep working on the documentation or the tests that don’t depend on it. When I do need to decide, give me the smallest decision that unblocks the work.</p>
        <p>An idea I mention while thinking aloud is not a blank check. A conversation about a GPU demo can become a proposed experiment without starting a run. Publishing, using private source, or widening a test to live systems can affect more than the artifact in front of me, so I want those boundaries to be visible.</p>
      </ArticleSection>
      <ArticleSection id="evidence" label="04 / Evidence" title="Make every claim traceable">
        <p>I find it useful to separate three kinds of statements: what exists in the code, what we actually observed in a run, and what I think would be valuable to try next. I want the link next to the claim it supports. If a page only links to a repository homepage, I may still have to hunt for the test, example, or result that matters.</p>
        <p>The <SiteLink href="/projects/bic/">BiC write-up</SiteLink> shows why that distinction matters. A smaller learning rate improved how well the learner acquired the tested lessons. It still passed no unfamiliar composition pairs on the reported basis bank. I can use that to design a better experiment without calling the next idea, a home-GPU comparison, a result.</p>
        <p>For a reader, proof should get easier to inspect as they go: start with the plain-English explanation, then a specific example, then the exact source or saved evidence. When the source can’t be shared, say so. A public write-up about a private engine isn’t a public source release.</p>
      </ArticleSection>
      <ArticleSection id="release" label="05 / Finish" title="Treat publication as its own milestone">
        <p>For the <SiteLink href="/projects/openclaw-evolutionary-lab/">OpenClaw Evolutionary Coding Lab</SiteLink>, I’d rather publish one task a stranger can run than a large archive that takes my machine and history to understand. Show the baseline, the candidate, the same checks for both, and the human decision. Include what happens when a run fails or stops. Link the README straight to the entry point and the tests.</p>
        <p>My final review asks three things: did it do what I asked, can someone else check the evidence, and am I ready for this exact version to be public? Those questions can have different answers. A useful handoff tells me which one is still open.</p>
      </ArticleSection>
      </div>
    </ArticleChrome><Footer />
  </div>;
}
