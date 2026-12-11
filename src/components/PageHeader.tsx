import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from './icons';
import { SCHOOL_INFO } from '../data/schoolData';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  image?: string;
  imageAlt?: string;
}

export function PageHeader({ eyebrow, title, description, breadcrumb, image = '/assets/images/campus/school-working-hours.jpg', imageAlt = 'Shri Maruthi Matriculation Higher Secondary School campus' }: PageHeaderProps) {
  const slug = breadcrumb.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const variant = slug.includes('admission') ? 'admissions' : slug.includes('gallery') ? 'gallery' : slug.includes('academic') || slug.includes('curriculum') ? 'learning' : slug.includes('achievement') ? 'achievements' : slug.includes('leadership') ? 'leadership' : slug.includes('sport') ? 'sports' : slug.includes('activit') || slug.includes('co-curricular') ? 'activities' : slug.includes('facilit') || slug.includes('laborator') ? 'campus' : slug.includes('contact') ? 'contact' : 'school';
  const action = variant === 'admissions'
    ? { href: SCHOOL_INFO.zohoAdmissionForm, label: 'Start an application', external: true }
    : variant === 'contact'
      ? { href: SCHOOL_INFO.zohoContactForm, label: 'Send an enquiry', external: true }
      : variant === 'gallery'
        ? { href: '/contact', label: 'Plan a campus visit', external: false }
        : variant === 'campus' || variant === 'sports' || variant === 'activities'
          ? { href: '/contact', label: 'Visit the campus', external: false }
          : variant === 'achievements'
            ? { href: '/academics', label: 'Explore academics', external: false }
            : { href: '/admissions', label: 'Admissions at Shri Maruthi', external: false };
  const sectionLinks = variant === 'learning'
    ? [{ label: 'Academics', href: '/academics' }, { label: 'Curriculum', href: '/curriculum' }, { label: 'Board results', href: '/achievements' }]
    : variant === 'campus' || variant === 'sports' || variant === 'activities'
      ? [{ label: 'Facilities', href: '/facilities' }, { label: 'Laboratories', href: '/laboratories' }, { label: 'Sports', href: '/sports' }, { label: 'Activities', href: '/activities' }, { label: 'Gallery', href: '/gallery' }]
      : variant === 'admissions'
        ? [{ label: 'Admissions', href: '/admissions' }, { label: 'Academics', href: '/academics' }, { label: 'Curriculum', href: '/curriculum' }, { label: 'Contact', href: '/contact' }]
        : variant === 'contact'
          ? [{ label: 'Contact', href: '/contact' }, { label: 'Admissions', href: '/admissions' }, { label: 'Campus & facilities', href: '/facilities' }]
          : [{ label: 'About the school', href: '/about' }, { label: 'Leadership', href: '/leadership' }, { label: 'Admissions', href: '/admissions' }];
  return (
    <section className={`route-hero route-hero--${variant}`}>
      <div className="route-hero__copy">
        <nav aria-label="Breadcrumb" className="route-hero__breadcrumb"><Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span>{breadcrumb}</span></nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="route-hero__description">{description}</p>
        <a href={action.href} className="route-hero__action" target={action.external ? '_blank' : undefined} rel={action.external ? 'noreferrer' : undefined}>{action.label} <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
      <figure className="route-hero__visual"><img src={image} alt={imageAlt} fetchPriority="high" data-reveal-image /><figcaption><span>SHRI MARUTHI SCHOOL</span><span>V. Madepalli · Krishnagiri</span></figcaption></figure>
      <nav className="section-trail" aria-label="Explore this section"><span>Explore this section</span>{sectionLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}<ArrowUpRight size={13} aria-hidden="true" /></Link>)}</nav>
    </section>
  );
}
