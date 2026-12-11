import Link from 'next/link';
import { ChevronRight } from './icons';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  image?: string;
  imageAlt?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  image = '/assets/images/campus/school-working-hours.jpg',
  imageAlt = 'Shri Maruthi Matriculation Higher Secondary School campus',
}: PageHeaderProps) {
  return (
    <section className="page-header relative bg-[#061A3D] text-white overflow-hidden border-b border-[#E5A11A]/25 pt-24 sm:pt-28">
      <div className="page-header__image absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          fetchPriority="high"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061A3D] via-[#0C357A]/88 to-[#061A3D]/80" />
      </div>

      <div className="page-header__content relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-18">
        <nav aria-label="Breadcrumb" className="page-header__breadcrumb flex items-center gap-2 text-xs text-white/70 mb-4">
          <Link href="/" className="hover:text-[#E5A11A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#E5A11A]" aria-hidden="true" />
          <span className="text-[#F7E6B5] font-medium">{breadcrumb}</span>
        </nav>

        <span className="page-header__eyebrow font-condensed text-xs sm:text-sm tracking-[0.2em] uppercase text-[#E5A11A]">
          {eyebrow}
        </span>
        <h1
          className="page-header__title mt-2 font-display font-bold tracking-tight text-white max-w-3xl text-balance"
          style={{ fontSize: 'clamp(2.1rem, 4vw, 3.5rem)' }}
        >
          {title}
        </h1>
        <p className="page-header__description mt-4 text-base sm:text-lg text-white/82 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
