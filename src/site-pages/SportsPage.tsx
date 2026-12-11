'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Award, Eye, ShieldCheck, Trophy } from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { LightboxDialog, type LightboxItem } from '../components/LightboxDialog';
import { SPORTS_HIGHLIGHTS, ZONAL_ACHIEVEMENTS } from '../data/schoolData';

const SPORTS_METRICS = [
  { label: 'Core Disciplines', value: '05+' },
  { label: 'Zonal Meet Titles', value: '2023–24' },
  { label: 'National Silambam', value: 'Bangalore' },
];

export function SportsPage() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const featuredSport = SPORTS_HIGHLIGHTS[0];
  const disciplineCards = SPORTS_HIGHLIGHTS.slice(1);
  const zonalSportsHighlights = ZONAL_ACHIEVEMENTS.slice(0, 6);

  const lightboxItems: LightboxItem[] = zonalSportsHighlights.map((item) => ({
    src: item.image,
    title: item.title,
    subtitle: item.event,
  }));

  return (
    <>
      <PageHeader
        eyebrow="Physical Education & Athletics"
        title="Sports & Martial Discipline"
        description="Outdoor court athletics, daily physical conditioning, yoga, karate, Silambam, and inter-school zonal championships cultivating resilience and teamwork."
        breadcrumb="Sports & Physical Ed"
        image="/assets/images/gallery/DSC_7768.JPG"
        imageAlt="Students playing volleyball on the Shri Maruthi campus court"
      />

      {/* Chapter 1: Asymmetric Editorial Philosophy Spread */}
      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2.5">
                  <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                    Daily Conditioning &amp; Character
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0C357A] leading-[1.08]">
                    Strength of Body, Clarity of Mind
                  </h2>
                </div>

                <p className="text-[#44536B] leading-relaxed border-l-2 border-[#E5A11A] pl-5">
                  Physical education at Shri Maruthi pairs structured morning drills and court
                  games with traditional martial arts and yoga. Students build stamina,
                  sportsmanship, and self-protection awareness from primary classes onward.
                </p>

                <dl className="grid grid-cols-3 gap-4 py-4 border-y border-[rgba(12,53,122,0.14)]">
                  {SPORTS_METRICS.map((metric) => (
                    <div key={metric.label}>
                      <dd className="font-mono-num text-lg sm:text-xl font-bold text-[#0C357A]">
                        {metric.value}
                      </dd>
                      <dt className="mt-0.5 text-[11px] font-medium text-[#44536B]">
                        {metric.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <div className="flex items-start gap-3 text-sm text-[#0D1B33]">
                  <ShieldCheck className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed text-[#44536B]">
                    Structured karate and Silambam coaching equips learners with confidence, poise,
                    and practical self-protection discipline.
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <figure className="group">
                  <div className="overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.16)] bg-[#061A3D]">
                    <img
                      src="/assets/images/gallery/DSC_7823.JPG"
                      alt="Students marching in formation with the school flag on the sports ground"
                      loading="lazy"
                      width={1500}
                      height={1000}
                      className="w-full aspect-[3/2] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3.5 flex items-center justify-between gap-4 text-xs border-b border-[rgba(12,53,122,0.13)] pb-3">
                    <span className="font-semibold text-[#0C357A]">
                      Annual Sports March-Past &amp; House Parade
                    </span>
                    <span className="font-condensed uppercase tracking-[0.18em] text-[#9E6600] font-bold">
                      Krishnagiri Campus Ground
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapter 2: Warm Sand Athletic Programmes Spread */}
      <section className="py-16 sm:py-24 bg-[#F1E9D8] text-[#0D1B33] border-t border-[rgba(12,53,122,0.13)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[rgba(12,53,122,0.14)] pb-5">
              <div>
                <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  Athletic Programmes
                </span>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  Sports &amp; Physical Training Disciplines
                </h2>
              </div>
              <Link
                href="/activities"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C357A] hover:text-[#9E6600] transition-colors"
              >
                <span>Explore Co-Curricular Clubs</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Featured Spotlight (01 Volleyball) */}
          <Reveal>
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.16)] bg-[#061A3D]">
                <img
                  src={featuredSport.image}
                  alt={featuredSport.alt}
                  loading="lazy"
                  width={1500}
                  height={1000}
                  className="w-full aspect-[3/2] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-[rgba(12,53,122,0.14)] pb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#166534]/12 text-[#166534] font-condensed text-[11px] font-bold uppercase tracking-[0.18em]">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    {featuredSport.note}
                  </span>
                  <span className="font-condensed text-sm font-bold tracking-[0.2em] text-[#9E6600]">
                    01
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0C357A]">
                  {featuredSport.title}
                </h3>
                <p className="text-sm sm:text-base text-[#44536B] leading-relaxed">
                  {featuredSport.description}
                </p>
              </div>
            </article>
          </Reveal>

          {/* Disciplines 02-05 in Editorial Hairline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 pt-4 border-t border-[rgba(12,53,122,0.14)]">
            {disciplineCards.map((sport, idx) => (
              <Reveal key={sport.id} delayMs={(idx % 2) * 55}>
                <article className="group grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-8 border-b border-[rgba(12,53,122,0.13)] h-full">
                  <div className="sm:col-span-5 overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.15)] bg-[#061A3D]">
                    <img
                      src={sport.image}
                      alt={sport.alt}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E6600]">
                        {sport.note}
                      </span>
                      <span className="font-condensed text-xs font-bold tracking-[0.18em] text-[#44536B]">
                        {String(idx + 2).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0C357A]">
                      {sport.title}
                    </h3>
                    <p className="text-sm text-[#44536B] leading-relaxed">{sport.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curved SVG Transition Divider -> Midnight Crest Chapter */}
      <div className="bg-[#F1E9D8]" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-18 block -mb-px">
          <path d="M0,90 Q720,0 1440,90 L1440,90 L0,90 Z" fill="#061A3D" />
        </svg>
      </div>

      {/* Chapter 3: Midnight Crest Zonal & National Sports Highlights */}
      <section className="py-16 sm:py-24 bg-[#061A3D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/12 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5A11A] mb-2.5">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>Zonal &amp; National Honors</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                  Veppanapalli Zonal &amp; Silambam Podium Wins
                </h2>
                <p className="mt-2 text-white/78 max-w-2xl text-sm sm:text-base">
                  Student teams representing Shri Maruthi across Veppanapalli Zonal Sports Meet
                  competitions and the 2nd National Level Silambam Championship in Bangalore.
                </p>
              </div>

              <Link
                href="/achievements"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E5A11A] text-[#061A3D] text-sm font-bold hover:bg-[#f1b538] transition-colors shrink-0 self-start md:self-auto"
              >
                <span>Full Award Archive</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {zonalSportsHighlights.map((item, idx) => (
              <Reveal key={item.image} delayMs={(idx % 3) * 55}>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group w-full h-full text-left flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg editorial-frame border border-white/15 bg-[#09285E]">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.event}`}
                      loading="lazy"
                      width={1280}
                      height={853}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#061A3D]/90 text-[11px] font-condensed uppercase tracking-[0.16em] font-bold text-[#F7E6B5] border border-white/15 group-hover:bg-[#E5A11A] group-hover:text-[#061A3D] transition-colors">
                      <Eye className="w-3 h-3" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </div>
                  <div className="pt-4 pb-4 border-b border-white/12 flex-1">
                    <p className="font-condensed text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5A11A]">
                      {item.event}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#F7E6B5] group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <LightboxDialog
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </>
  );
}
