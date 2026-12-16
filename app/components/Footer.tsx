import SiteLink from './SiteLink';
import { profile } from '../data/portfolio';
export default function Footer() { return <footer className="site-footer portfolio-content"><div className="container"><span>{profile.name} / Backend Software Engineer / Virginia, US</span><div className="footer-links"><SiteLink href="/contact/">Get in touch</SiteLink><SiteLink href="/resume/">Résumé</SiteLink><SiteLink href={profile.github}>GitHub</SiteLink><SiteLink href={profile.linkedin}>LinkedIn</SiteLink></div></div></footer>; }
