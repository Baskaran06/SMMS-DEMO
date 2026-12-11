'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Brain,
  Compass,
  Eye,
  Mic,
  Music,
  Palette,
  ShieldCheck,
  Sparkles,
} from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { LightboxDialog, type LightboxItem } from '../components/LightboxDialog';
import { CO_CURRICULAR_LIST } from '../data/schoolData';

const ACTIVITY_ICONS = [Mic, Music, Palette, ShieldCheck, Brain, Compass] as const;

const ACTIVITY_GALLERY: LightboxItem[] = [
  {
    src: '/assets/images/activities/co-curricular-activities1.jpg',
    title: 'Indoor Yoga & Flexibility Training',
    subtitle: 'Guided morning yoga postures for posture balance and concentration',
  },
  {
    src: '/assets/images/activities/co-curricular-activities2.jpg',
    title: 'Indoor Board & Strategy Games',
    subtitle: 'Students engaged in peer carrom practice in the school corridor',
  },
  {
    src: '/assets/images/gallery/DSC_7774.JPG',
    title: 'Carrom & Strategic Thinking Club',
    subtitle: 'Collaborative indoor sports developing focus and fair play',
  },
  {
    src: '/assets/images/gallery/DSC_7833.JPG',
    title: 'Auditorium Seminar & Group Session',
    subtitle: 'Interactive literary, oratorical, and enrichment assemblies',
  },
];

export function ActivitiesPage() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Beyond Textbooks"
        title="Co-Curricular Activities"
        description="Cultivating expressive speakers, musicians, artists, strategic thinkers, and civic-minded learners through literary clubs, cultural stage arts, and indoor games."
        breadcrumb="Co-Curricular Activities"
        image="/assets/images/gallery/DSC_7833.JPG"
        imageAlt="Shri Maruthi students gathered inside the seminar auditorium"
      />

      {/* Chapter 1: Editorial Tribute Spread (01.jpg) */}
      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <figure className="group">
                  <div className="overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.16)] bg-[#061A3D]">
                    <img
                      src="/assets/images/activities/01.jpg"
                      alt="Shri Maruthi students seated in concentric circles around a ground portrait of Dr. A. P. J. Abdul Kalam"
                      loading="lazy"
                      width={920}
                      height={500}
                      className="w-full aspect-[920/500] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3.5 flex items-center justify-between gap-4 text-xs border-b border-[rgba(12,53,122,0.13)] pb-3">
                    <span className="font-semibold text-[#0C357A]">
                      Student Tribute Formation — Dr. A. P. J. Abdul Kalam Commemoration
                    </span>
                    <span className="font-condensed uppercase tracking-[0.18em] text-[#9E6600] font-bold">
                      Campus Courtyard
                    </span>
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  <Sparkles className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  <span>Multiple Intelligence Formation</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0C357A] leading-[1.08]">
                  Learning Beyond the Four Walls
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#44536B] leading-relaxed border-l-2 border-[#E5A11A] pl-5">
                  <p>
                    Shri Maruthi has never confined learning to classroom lectures alone. Every
                    student is encouraged to discover artistic, oratorical, strategic, and civic
                    strengths through school-wide commemorations and club programmes.
                  </p>
                  <p>
                    Competitions hosted by our English and Tamil Literary Associations build poised
                    expression alongside music, dance, fine arts, Abacus, and Scouts &amp; Guides.
                  </p>
                </div>
                <div className="pt-2">
                  <span className="inline-flex items-center px-3 py-1 rounded bg-[#166534]/12 text-[#166534] font-condensed text-xs font-bold uppercase tracking-[0.16em]">
                    Tamil &amp; English Literary Associations Active
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapter 2: Warm Sand Editorial Hairline Ledger of 6 Clubs */}
      <section className="py-16 sm:py-24 bg-[#F1E9D8] text-[#0D1B33] border-t border-[rgba(12,53,122,0.13)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[rgba(12,53,122,0.14)] pb-5">
              <div>
                <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  Clubs &amp; Enrichment
                </span>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  Six Pillars of Student Expression
                </h2>
              </div>
              <p className="text-sm text-[#44536B] max-w-md">
                Structured weekly engagement across performing arts, martial self-defense, mental
                arithmetic, and community leadership.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {CO_CURRICULAR_LIST.map((activity, idx) => {
              const Icon = ACTIVITY_ICONS[idx % ACTIVITY_ICONS.length];
              return (
                <Reveal key={activity.name} delayMs={(idx % 3) * 55}>
                  <article className="h-full pb-6 border-b border-[rgba(12,53,122,0.14)] flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-lg bg-[#0C357A] text-[#F7E6B5] flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-condensed text-sm font-bold tracking-[0.2em] text-[#9E6600]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0C357A]">
                        {activity.name}
                      </h3>
                      <p className="text-sm text-[#44536B] leading-relaxed">{activity.detail}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter 3: Ivory Activity Photo Essay */}
      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33] border-t border-[rgba(12,53,122,0.13)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[rgba(12,53,122,0.14)] pb-5">
              <div>
                <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  Campus Highlights
                </span>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  Inside Our Activity Sessions
                </h2>
              </div>
              <p className="text-sm text-[#44536B]">
                Select any photograph to inspect full-screen in the gallery viewer.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {ACTIVITY_GALLERY.map((photo, idx) => (
              <Reveal key={photo.src} delayMs={(idx % 2) * 60}>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group w-full h-full text-left flex flex-col cursor-pointer"
                >
                  <div className="relative w-full aspect-[3/2] overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.15)] bg-[#061A3D]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#061A3D]/90 font-condensed text-[11px] uppercase tracking-[0.16em] font-bold text-[#F7E6B5] group-hover:bg-[#E5A11A] group-hover:text-[#061A3D] transition-colors">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Expand</span>
                    </span>
                  </div>
                  <div className="pt-4 pb-4 border-b border-[rgba(12,53,122,0.13)]">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0C357A]">
                      {photo.title}
                    </h3>
                    {photo.subtitle && (
                      <p className="mt-1.5 text-sm text-[#44536B]">{photo.subtitle}</p>
                    )}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curved SVG Transition Divider -> Midnight Crest Footer CTA */}
      <div className="bg-[#FAF6EE]" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-18 block -mb-px">
          <path d="M0,90 Q720,0 1440,90 L1440,90 L0,90 Z" fill="#061A3D" />
        </svg>
      </div>

      <section className="py-14 sm:py-18 bg-[#061A3D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5A11A]">
              Explore Further
            </span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white">
              Sports Courts &amp; Full School Events Archive
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/sports"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E5A11A] text-[#061A3D] font-bold text-sm hover:bg-[#f1b538] transition-colors"
            >
              <span>Sports &amp; Physical Ed</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              <span>Media Gallery</span>
            </Link>
          </div>
        </div>
      </section>

      <LightboxDialog
        items={ACTIVITY_GALLERY}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </>
  );
}
