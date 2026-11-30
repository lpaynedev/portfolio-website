import SiteLink from "./SiteLink";

export default function DraftArticleLink() {
  return <aside className="my-6 border-l-2 border-[var(--orange)] pl-4">
    <p className="eyebrow text-[var(--orange)]">Living guide</p>
    <SiteLink href="/drafts/how-i-work-with-ai/" className="accent-link inline-block py-3">How I finish projects with dot</SiteLink>
    <p className="max-w-3xl text-sm leading-7 text-[var(--muted)]">Field notes on defining done, reviewing real work, protecting my attention, and knowing what’s ready to publish.</p>
  </aside>;
}
