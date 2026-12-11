'use client';

import { CheckCircle2 } from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { LABORATORIES } from '../data/schoolData';

export function LaboratoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Practical Science & Computing"
        title="School Laboratories"
        description="Five dedicated laboratories equipped for hands-on experimentation from Middle School through Higher Secondary Board practicals."
        breadcrumb="Laboratories"
        image="/assets/images/laboratories/physics-lab.jpg"
        imageAlt="Shri Maruthi School Physics Laboratory"
      />

      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {LABORATORIES.map((lab, idx) => (
            <Reveal key={lab.id} delayMs={idx * 40}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-[rgba(12,53,122,0.14)] last:border-b-0 last:pb-0">
                <div
                  className={`lg:col-span-6 group overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.16)] bg-[#061A3D] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={lab.image}
                    alt={lab.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    width={1024}
                    height={801}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#0C357A] text-[#F7E6B5]">
                      LAB 0{idx + 1}
                    </span>
                    <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                      Practical Experimentation
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                    {lab.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#44536B] leading-relaxed">{lab.focus}</p>
                  <ul className="space-y-2.5 pt-3 border-t border-[rgba(12,53,122,0.12)]">
                    {lab.equipment.map((eq) => (
                      <li key={eq} className="flex items-center gap-2.5 text-sm text-[#0D1B33]">
                        <CheckCircle2 className="w-4 h-4 text-[#166534] shrink-0" aria-hidden="true" />
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
