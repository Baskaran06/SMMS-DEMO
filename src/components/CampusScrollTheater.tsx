import { ArrowDown, ArrowRight, MapPin } from './icons';
import Link from 'next/link';
import { useMotion } from '../context/MotionContext';
import { SCHOOL_INFO } from '../data/schoolData';

/** A photo-led, animated introduction to the school. */
export function CampusScrollTheater() {
  const { paused } = useMotion();
  return (
    <section className={`school-hero${paused ? ' motion-paused' : ''}`} aria-labelledby="hero-title">
      <img
        className="school-hero__image"
        src={SCHOOL_INFO.images.heroCampus}
        alt="Exterior of Shri Maruthi School's academic building"
        fetchPriority="high"
      />
      <img className="school-hero__image school-hero__image--second" src={SCHOOL_INFO.images.gateFacade} alt="" aria-hidden="true" />
      <img className="school-hero__image school-hero__image--third" src={SCHOOL_INFO.images.assemblyWide} alt="" aria-hidden="true" />
      <div className="school-hero__veil" aria-hidden="true" />
      <div className="school-hero__year" aria-hidden="true">1990</div>

      <div className="school-hero__content">
        <div className="school-hero__copy">
          <span className="school-hero__eyebrow"><span /> Krishnagiri <i /> Est. 1990</span>
          <h1 id="hero-title"><span>A place to learn.</span><span><em>A future to shape.</em></span></h1>
          <p>Rooted in values, alive with curiosity. Helping every child grow in knowledge, confidence, and character.</p>
          <div className="school-hero__actions">
            <Link href="/admissions" className="hero-button hero-button--gold">Explore admissions <ArrowRight size={17} /></Link>
            <Link href="/about" className="hero-text-link">Discover our school</Link>
          </div>
        </div>

        <div className="school-hero__note">
          <span className="school-hero__note-mark">&ldquo;</span>
          <p>Knowledge is power.</p>
          <span className="school-hero__note-rule" />
          <span className="school-hero__note-label">School motto</span>
        </div>

        <div className="school-hero__bottom">
          <span><MapPin size={15} /> V. Madepalli X-Road, Krishnagiri</span>
          <a href="#welcome" aria-label="Scroll to discover the school"><ArrowDown size={18} /><span>Scroll to explore</span></a>
          <span>Learning together since 1990</span>
        </div>
      </div>
    </section>
  );
}
