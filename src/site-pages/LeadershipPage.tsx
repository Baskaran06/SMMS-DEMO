'use client';

import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SCHOOL_INFO, WORKING_HOURS } from '../data/schoolData';

export function LeadershipPage() {
  const leaders = [SCHOOL_INFO.correspondent, SCHOOL_INFO.principal];

  return (
    <>
      <PageHeader
        eyebrow="Administration & Mentorship"
        title="Correspondent & Principal"
        description="Guided by dedicated educators committed to uniting academic rigor, discipline, and family partnership."
        breadcrumb="Leadership"
        image={SCHOOL_INFO.images.leadershipOffice}
        imageAlt="Correspondent and Principal at Shri Maruthi School office"
      />

      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {leaders.map((leader, idx) => (
            <Reveal key={leader.name} delayMs={idx * 60}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-[rgba(12,53,122,0.14)] pb-14 last:border-b-0 last:pb-0">
                <div
                  className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className="relative rounded-lg bg-[#061A3D] p-5 sm:p-6 editorial-frame border border-[rgba(12,53,122,0.18)]">
                    <div className="group overflow-hidden rounded-md border border-[#E5A11A]/35">
                      <img
                        src={leader.image}
                        alt={`${leader.role} ${leader.name}`}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        width={1000}
                        height={1000}
                        className="w-full aspect-square object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="font-condensed uppercase tracking-[0.2em] text-[#E5A11A] font-bold">
                        {leader.role}
                      </span>
                      <span className="font-mono-num text-white/70">{leader.credentials}</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.24em] text-[#9E6600]">
                      0{idx + 1} / {leader.role}&rsquo;s Message
                    </span>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                      {leader.name}
                    </h2>
                  </div>

                  <div className="space-y-4 text-[#44536B] leading-relaxed text-[15px] sm:text-base border-l-2 border-[#E5A11A] pl-5">
                    {leader.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#061A3D] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.24em] text-[#E5A11A]">
              Family Partnership
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F7E6B5]">
              Parent Interaction Hours
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {WORKING_HOURS.slice(2).map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg bg-[#0C357A]/65 border border-[#E5A11A]/25 p-6"
                >
                  <p className="font-condensed text-xs uppercase tracking-[0.2em] text-[#E5A11A] font-bold">
                    {item.label}
                  </p>
                  <p className="mt-2 text-base font-mono-num text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
