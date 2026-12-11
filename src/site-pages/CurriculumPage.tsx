'use client';

import { CheckCircle2, Sparkles } from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { ACADEMIC_ADVANTAGES, CURRICULUM_LEVELS, HSC_GROUPS } from '../data/schoolData';

export function CurriculumPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pre-KG to Standard XII"
        title="School Curriculum"
        description="Structured State Board academic progression from Playway Pre-Primary through Higher Secondary specialization."
        breadcrumb="Curriculum"
        image="/assets/images/classrooms/smart-class.jpg"
        imageAlt="Teacher guiding students on smart classroom screen"
      />

      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="divide-y divide-[rgba(12,53,122,0.16)] border-y border-[rgba(12,53,122,0.16)]">
            {CURRICULUM_LEVELS.map((stage, idx) => (
              <Reveal key={stage.level} delayMs={idx * 45}>
                <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-3">
                    <span className="inline-block font-mono-num text-xs font-bold px-3 py-1 rounded bg-[#0C357A] text-[#F7E6B5]">
                      {stage.grades}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0C357A]">
                      {stage.level}
                    </h2>
                    <p className="text-sm sm:text-base text-[#44536B] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  <div className="lg:col-span-7 flex flex-wrap gap-2.5">
                    {stage.subjects.map((sub) => (
                      <span
                        key={sub}
                        className="px-3.5 py-2 rounded-md bg-[#F1E9D8] border border-[rgba(12,53,122,0.15)] text-xs sm:text-sm font-medium text-[#0C357A]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="rounded-lg bg-[#061A3D] text-white p-6 sm:p-10 editorial-frame border-t-4 border-[#E5A11A] space-y-8">
              <div>
                <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.24em] text-[#E5A11A]">
                  Higher Secondary (XI &amp; XII)
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F7E6B5]">
                  Four Specialized HSC Academic Groups
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {HSC_GROUPS.map((group) => (
                  <div
                    key={group.code}
                    className="rounded-md bg-[#0C357A]/60 border border-white/15 p-6 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-white">{group.name}</h3>
                      <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#E5A11A] text-[#061A3D] shrink-0">
                        Code {group.code}
                      </span>
                    </div>
                    <p className="font-condensed text-xs uppercase tracking-[0.18em] text-[#F7E6B5] font-bold">
                      Stream: {group.stream}
                    </p>
                    <p className="text-sm text-white/80 leading-relaxed">{group.subjects}</p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-white/15 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {ACADEMIC_ADVANTAGES.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-[#E5A11A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-lg bg-[#F1E9D8] border-l-4 border-[#E5A11A] p-6 sm:p-8 flex items-start gap-4">
              <Sparkles className="w-5 h-5 text-[#9E6600] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm sm:text-base text-[#44536B] leading-relaxed">
                <strong className="text-[#0C357A]">Additional learning objectives:</strong>{' '}
                The school lists competitive-exam study and Abacus among its objectives. Contact the
                school for current, class-specific programmes.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
