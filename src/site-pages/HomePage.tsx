'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from '../components/icons';
import { SchoolHero } from '../components/SchoolHero';
import { SCHOOL_INFO, CAMPUS_GALLERY_PHOTOS, EVENT_COLLAGES } from '../data/schoolData';

const scenes = [
  { title: 'A campus made for discovery', image: '/assets/images/gallery/DSC_7462.JPG', href: '/facilities' },
  { title: 'Learning beyond the classroom', image: '/assets/images/events/science-exhibition.jpg', href: '/academics' },
  { title: 'Growing together, every day', image: '/assets/images/gallery/DSC_7471.JPG', href: '/activities' },
];

export function HomePage() {
  return <main className="fresh-home">
    <SchoolHero />

    <section className="fresh-intro">
      <p className="fresh-eyebrow">A school for every next step</p>
      <h2>Education that reaches<br /><em>beyond the classroom.</em></h2>
      <p>From a child’s first classroom through Standard XII, Shri Maruthi brings learning, values, and opportunity together for families in Krishnagiri.</p>
      <Link className="fresh-text-link" href="/curriculum">Explore the learning journey <ArrowRight size={17} /></Link>
    </section>

    <section className="fresh-story" aria-label="Discover school life">
      <div className="fresh-story__heading"><p className="fresh-eyebrow">A day at Shri Maruthi</p><h2>Room to learn.<br /><em>Space to become.</em></h2><Link className="fresh-text-link" href="/gallery">See life around campus <ArrowRight size={17} /></Link></div>
      <div className="fresh-story__grid">{scenes.map((scene, i) => <Link className={`fresh-scene fresh-scene--${i + 1}`} key={scene.title} href={scene.href}><span className="fresh-scene__photo"><img src={scene.image} alt={scene.title} loading="lazy" data-reveal-image /></span><span className="fresh-scene__label">{scene.title}<ArrowUpRight size={19} /></span></Link>)}</div>
    </section>

    <section className="fresh-pathway">
      <div><p className="fresh-eyebrow">Pre-KG through higher secondary</p><h2>One community.<br /><em>Many possibilities.</em></h2><p>Each stage builds confidence, curiosity, and the skills to take the next step.</p><Link className="fresh-button fresh-button--ink" href="/curriculum">Find your learning path <ArrowRight size={18} /></Link></div>
      <div className="fresh-pathway__steps"><Link href="/curriculum"><small>01</small><span>Early years</span><em>Pre-KG – UKG</em><ArrowUpRight size={19} /></Link><Link href="/curriculum"><small>02</small><span>Primary</span><em>Standards I – V</em><ArrowUpRight size={19} /></Link><Link href="/academics"><small>03</small><span>Middle &amp; high school</span><em>Standards VI – X</em><ArrowUpRight size={19} /></Link><Link href="/curriculum"><small>04</small><span>Higher secondary</span><em>Standards XI – XII</em><ArrowUpRight size={19} /></Link></div>
    </section>

    <section className="fresh-moments"><div className="fresh-moments__title"><p className="fresh-eyebrow">The year in moments</p><h2>Learning, shared.</h2><Link className="fresh-text-link" href="/gallery">Browse the school gallery <ArrowRight size={17} /></Link></div><div className="fresh-moments__grid">{EVENT_COLLAGES.slice(0, 3).map((event) => <Link href="/gallery" key={event.title}><img src={event.src} alt={event.title} loading="lazy" data-reveal-image /><span>{event.title}<ArrowUpRight size={16} /></span></Link>)}</div></section>

    <section className="fresh-visit"><div><p className="fresh-eyebrow">Your child’s next chapter</p><h2>Come see what<br /><em>can grow here.</em></h2><p>Meet our team, explore the campus, and find out whether Shri Maruthi is the right fit for your family.</p></div><div className="fresh-visit__actions"><Link className="fresh-button fresh-button--gold" href="/admissions">Admissions information <ArrowUpRight size={18} /></Link><Link className="fresh-text-link fresh-text-link--light" href="/contact">Plan a campus visit <ArrowRight size={17} /></Link></div><img className="fresh-visit__crest" src={SCHOOL_INFO.crestLogo} alt="Shri Maruthi School crest" /></section>
    <span className="sr-only">{CAMPUS_GALLERY_PHOTOS.length} campus photographs</span>
  </main>;
}
