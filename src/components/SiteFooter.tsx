import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from './icons';
import { SCHOOL_INFO } from '../data/schoolData';

const groups = [
  { title: 'The school', links: [['Our story', '/about'], ['Leadership', '/leadership'], ['Achievements', '/achievements']] },
  { title: 'Learning', links: [['Academics', '/academics'], ['Curriculum', '/curriculum'], ['Laboratories', '/laboratories']] },
  { title: 'Campus life', links: [['Facilities', '/facilities'], ['Sports', '/sports'], ['Activities', '/activities'], ['Gallery', '/gallery']] },
];

export function SiteFooter() {
  return <footer className="fresh-footer"><div className="fresh-footer__main"><div className="fresh-footer__identity"><img src={SCHOOL_INFO.crestLogo} alt="Shri Maruthi School crest" /><p className="fresh-eyebrow">Since 1990 · Krishnagiri</p><h2>Knowledge is power.<br /><em>Character gives it direction.</em></h2><Link className="fresh-button fresh-button--gold" href="/admissions">Talk to admissions <ArrowUpRight size={17} /></Link></div><div className="fresh-footer__columns">{groups.map((group) => <div key={group.title}><h3>{group.title}</h3>{group.links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</div>)}<address><h3>Come meet us</h3><span><MapPin size={15} />{SCHOOL_INFO.address}</span><a href={`tel:${SCHOOL_INFO.primaryPhones[0]}`}><Phone size={15} />{SCHOOL_INFO.primaryPhones.join(' · ')}</a><a href={`mailto:${SCHOOL_INFO.emails[1]}`}><Mail size={15} />{SCHOOL_INFO.emails[1]}</a></address></div></div><div className="fresh-footer__base"><span>© {new Date().getFullYear()} {SCHOOL_INFO.name}</span><Link href="/contact">Directions and contact <ArrowUpRight size={14} /></Link></div></footer>;
}
