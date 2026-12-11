'use client';

import { CheckCircle2, Eye, Sparkles, Target } from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { OBJECTIVES, SCHOOL_INFO } from '../data/schoolData';

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Founded in 1990"
        title="About Our School"
        description="Founded by Mr. V. Jayaraman in 1990, Shri Maruthi School has supported learning and student development in Krishnagiri District."
        breadcrumb="About the School"
        image={SCHOOL_INFO.images.gateFacade}
        imageAlt="Shri Maruthi Matriculation Higher Secondary School entrance gate"
      />

      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.24em] text-[#9E6600]">
                    Institutional Heritage
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#0C357A] leading-[1.08] tracking-tight">
                    Rooted in Excellence Since 1990
                  </h2>
                </div>

                <div className="space-y-4 text-[#44536B] leading-relaxed text-[15px] sm:text-base border-l-2 border-[#E5A11A] pl-5">
                  {SCHOOL_INFO.aboutParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="pt-4 border-t border-[rgba(12,53,122,0.14)] space-y-3">
                  <div className="flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#9E6600]">
                    <Sparkles className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                    <span>School Motto — {SCHOOL_INFO.motto.headline}</span>
                  </div>
                  <div className="space-y-1.5 text-[#0C357A] font-display text-lg font-medium italic">
                    {SCHOOL_INFO.motto.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="group rounded-lg overflow-hidden editorial-frame border border-[rgba(12,53,122,0.16)] bg-[#061A3D]">
                  <img
                    src={SCHOOL_INFO.images.entranceWide}
                    alt="Shri Maruthi School campus facade and entrance road"
                    width={1500}
                    height={1000}
                    className="w-full aspect-[3/2] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-lg bg-[#061A3D] text-white p-6 border-t-4 border-[#E5A11A]">
                    <div className="flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-[#E5A11A] font-bold">
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <h3>Vision</h3>
                    </div>
                    <p className="mt-3 text-sm text-white/85 leading-relaxed">{SCHOOL_INFO.vision}</p>
                  </div>
                  <div className="rounded-lg bg-[#0C357A] text-white p-6 border-t-4 border-[#F7E6B5]">
                    <div className="flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-[#F7E6B5] font-bold">
                      <Target className="w-4 h-4" aria-hidden="true" />
                      <h3>Mission</h3>
                    </div>
                    <p className="mt-3 text-sm text-white/85 leading-relaxed">{SCHOOL_INFO.mission}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F1E9D8] border-t border-[rgba(12,53,122,0.13)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 group overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.16)]">
                <img
                  src={SCHOOL_INFO.images.objectivesPhoto}
                  alt="Students learning together inside Shri Maruthi School"
                  loading="lazy"
                  width={800}
                  height={533}
                  className="w-full aspect-[3/2] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.24em] text-[#9E6600]">
                    Our Objectives
                  </span>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                    Ten Pillars of Student Formation
                  </h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {OBJECTIVES.map((obj, idx) => (
                    <li
                      key={obj}
                      className="flex items-start gap-3 text-sm text-[#0D1B33] pb-3 border-b border-[rgba(12,53,122,0.12)]"
                    >
                      <span className="font-mono-num text-[11px] font-bold text-[#9E6600] mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 leading-relaxed text-[#44536B]">{obj}</span>
                      <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
