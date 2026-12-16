import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PrintResume from "../components/PrintResume";
import { education, experience, profile, resumeDownloads, resumeProjects, resumeSkillGroups } from "../data/portfolio";
import { profileMetadata } from "../profileMetadata";

export const metadata = profileMetadata(
  "Luke Payne | Backend Software Engineer Résumé",
  "Experience at ADNET Systems and Verint, Python services, TypeScript products and applied AI projects. Download either one-page résumé.",
  "/resume/",
);

export default function Resume() {
  return <div className="portfolio-shell">
    <Navigation />
    <main id="main-content" className="portfolio-content container">
      <article className="career-page">
        <header className="career-header">
          <p className="eyebrow">Résumé / {profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="career-role">{profile.role}</p>
          <div className="career-contacts">
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            <a href={profile.phoneHref}>{profile.phone}</a>
            <a href={profile.github}>GitHub ↗</a>
            <a href={profile.linkedin}>LinkedIn ↗</a>
          </div>
          <div className="engineer-actions">
            <a className="primary-download" href={resumeDownloads.backend} download>Backend résumé <span>PDF ↓</span></a>
            <a href={resumeDownloads.ai} download>Applied AI résumé <span>PDF ↓</span></a>
            <PrintResume />
          </div>
        </header>
        <section id="experience">
          <h2>Professional experience</h2>
          {experience.map(job => (
            <article key={job.title}>
              <header><h3>{job.title}</h3><span className="career-dates">{job.dates.replace(" - ", " – ")}</span></header>
              <p className="career-position">{job.detail}</p>
              {job.bullets.map(text => <p key={text}>{text}</p>)}
            </article>
          ))}
        </section>
        <section>
          <h2>Independent projects</h2>
          {resumeProjects.map(project => <article key={project.href}>
            <h3><Link href={project.href}>{project.title} →</Link></h3>
            <p>{project.detail}</p>
          </article>)}
        </section>
        <section>
          <h2>Technical skills</h2>
          <dl>{resumeSkillGroups.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.body}</dd></div>)}</dl>
        </section>
        <section>
          <h2>Additional experience</h2>
          <article>
            <header><h3>Computer Science Tutor · Freelance</h3><span className="career-dates">May 2022 – Present</span></header>
            <p>I teach Python, data structures and algorithms through code walkthroughs and debugging exercises.</p>
          </article>
        </section>
        <section>
          <h2>Education</h2>
          {education.map(item => <article key={item.school}>
            <header><h3>{item.school}</h3><span className="career-dates">{item.dates}</span></header>
            <p>{item.degree}</p>
          </article>)}
        </section>
      </article>
    </main>
    <Footer />
  </div>;
}
