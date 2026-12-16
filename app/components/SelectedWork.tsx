"use client";

import Link from "next/link";
import { useState } from "react";

const tracks = ["All", "Backend & product", "AI & experiments"];
const rows = [
  { date: "Dec 2026", track: 2, name: "Evolutionary Coding Lab", href: "/lab/evolutionary-coding-part-1/",
    text: "Replay a Python repair. One extra practice check passed, and both versions passed all eight held-out checks." },
  { date: "Sep 2026", track: 2, name: "Brain in Computer", href: "/projects/bic/",
    text: "A CPU demo and a controlled comparison show where a small learner struggled with unfamiliar combinations." },
  { date: "Feb 2026", track: 2, name: "AutoPyCode", href: "/projects/autopycode/", more: true,
    text: "A fixed patch exercises a local code editor’s checks. The test uses a mock model client." },
  { date: "Apr 2025", track: 2, name: "AutoAgent", href: "/projects/autoagent/",
    text: "A local code review prototype retrieves earlier examples and reports failed embedding requests." },
  { date: "Mar 2025", track: 1, name: "Smart Image Insights", href: "/projects/smart-image-insights/",
    text: "A Next.js client displays detections and captions from FastAPI. Tests distinguish a missing confidence score from zero." },
  { date: "Mar 2025", track: 1, name: "Document search", href: "/projects/document-qa-chatbot/", more: true,
    text: "A PDF search prototype returns keyword matches with filenames and limits how much text it processes." },
  { date: "Sep 2023", track: 1, name: "Dungeons Fortress Crawler", href: "https://github.com/lpaynedev/Dungeons-Fortress-Crawler",
    text: "An early Discord prototype keeps Python game rules and saved state separate from generated narration." },
];

export default function SelectedWork({ full = false }: { full?: boolean }) {
  const [active, setActive] = useState(0);
  const visible = rows.filter(row => (full || !row.more) && (!active || row.track === active));
  return <section id="selected-work" aria-labelledby="selected-title" className="work-block selected-chronology">
    <header className="work-heading">
      <h2 id="selected-title">Selected Work</h2>
      <div className="work-filters" role="group" aria-label="Filter selected projects">
        {tracks.map((track, id) => <button type="button" key={track} aria-pressed={id === active}
          aria-controls="selected-list" onClick={() => setActive(id)}>{track}</button>)}
      </div>
    </header>
    <p className="work-note">More independent work, newest first. Dates mark recorded development or releases. Some projects received later fixes.</p>
    <span className="sr-only" role="status">{visible.length} projects shown</span>
    <ul id="selected-list">
      {visible.map(row => <li key={row.href}>
        <span className="career-dates">{row.date}</span>
        <div>
          <h3>{row.href.startsWith("https") ? <a href={row.href}>{row.name} ↗</a> : <Link href={row.href}>{row.name} →</Link>}</h3>
          <p>{tracks[row.track]}</p>
        </div>
        <p>{row.text}</p>
      </li>)}
    </ul>
    {!full && <Link className="work-more" href="/projects/#selected-work">More projects and case studies →</Link>}
  </section>;
}
