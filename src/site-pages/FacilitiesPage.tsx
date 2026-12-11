'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { FACILITIES } from '../data/schoolData';

type FilterType = 'All' | 'Campus' | 'Support' | 'Labs';

export function FacilitiesPage() {
  const [filter, setFilter] = useState<FilterType>('All');

  const items =
    filter === 'All' ? FACILITIES : FACILITIES.filter((item) => item.category === filter);

  return (
    <>
      <PageHeader
        eyebrow="Campus Infrastructure"
        title="Campus & Facilities"
        description="Smart classrooms, five dedicated laboratories, school bus transport, a kids’ play area, and RO drinking water."
        breadcrumb="Facilities"
        image="/assets/images/gallery/DSC_7703.JPG"
        imageAlt="Fleet of Shri Maruthi school buses"
      />

      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[rgba(12,53,122,0.14)] pb-4">
            <div role="tablist" aria-label="Facility categories" className="flex flex-wrap gap-2">
              {(['All', 'Campus', 'Labs', 'Support'] as FilterType[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-condensed uppercase tracking-[0.16em] font-bold transition-colors cursor-pointer ${
                    filter === cat
                      ? 'text-[#0C357A]'
                      : 'text-[#44536B] hover:text-[#0C357A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Link
              href="/laboratories"
              className="text-sm font-semibold text-[#9E6600] hover:text-[#0C357A] transition-colors"
            >
              Inspect detailed Science &amp; Computer Labs →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {items.map((facility, idx) => (
              <Reveal key={facility.id} delayMs={(idx % 3) * 55}>
                <article className="group h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg editorial-frame bg-[#061A3D] border border-[rgba(12,53,122,0.15)]">
                    <img
                      src={facility.image}
                      alt={facility.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#061A3D]/90 text-[#F7E6B5] font-condensed text-[11px] uppercase tracking-[0.18em] font-bold">
                      {facility.category}
                    </span>
                  </div>
                  <div className="pt-4 flex-1 border-b border-[rgba(12,53,122,0.12)] pb-4">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0C357A]">
                      {facility.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#44536B] leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
