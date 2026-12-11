'use client';

import { CalendarClock, ClipboardList, CreditCard, ShieldAlert } from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { ACADEMIC_GUIDELINES, FEE_TERMS, SCHOOL_RULES, WORKING_HOURS } from '../data/schoolData';

export function AcademicsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academic Standards & Campus Policy"
        title="Academics, Timings, Rules & Fees"
        description="Clear guidelines for daily study habits, school hours, campus conduct, and term-wise fee schedules."
        breadcrumb="Academics & Rules"
        image="/assets/images/classrooms/our-objectives.jpg"
        imageAlt="Teacher and students during a classroom lesson"
      />

      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  <CalendarClock className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  <span>School &amp; Office Schedule</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  School Working Hours
                </h2>
                <p className="text-sm sm:text-base text-[#44536B] leading-relaxed">
                  Parents are welcome to visit the office on all working days except Sundays and
                  gazetted holidays. Enquiries are handled strictly at the office counter.
                </p>
                <dl className="divide-y divide-[rgba(12,53,122,0.14)] border-y border-[rgba(12,53,122,0.14)]">
                  {WORKING_HOURS.map((w) => (
                    <div key={w.label} className="py-4">
                      <dt className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#9E6600]">
                        {w.label}
                      </dt>
                      <dd className="mt-1 text-sm font-mono-num text-[#0C357A] font-medium">
                        {w.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-6 rounded-lg bg-[#061A3D] text-white p-6 sm:p-8 editorial-frame border-t-4 border-[#E5A11A] space-y-6">
                <div className="flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#E5A11A]">
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  <span>Payment of Fees</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7E6B5]">
                  3-Term Annual Fee Schedule
                </h2>
                <p className="text-sm text-white/80 leading-relaxed">
                  School fees are collected across three academic terms each year and are due on or
                  before the 5th day of each term start month. Fees once paid are non-refundable.
                </p>

                <div className="overflow-x-auto rounded-md border border-white/15">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#0C357A] text-[#F7E6B5] font-condensed text-xs uppercase tracking-[0.16em]">
                      <tr>
                        <th className="px-4 py-3">Term</th>
                        <th className="px-4 py-3">Months Covered</th>
                        <th className="px-4 py-3">Due Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/12">
                      {FEE_TERMS.map((t) => (
                        <tr key={t.term} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-3.5 font-semibold text-white">{t.term}</td>
                          <td className="px-4 py-3.5 text-white/80">{t.period}</td>
                          <td className="px-4 py-3.5 font-mono-num text-[#E5A11A] font-semibold">
                            {t.dueDate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#F1E9D8] border-t border-[rgba(12,53,122,0.13)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  <ClipboardList className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  <span>Academic Discipline</span>
                </div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  13 Qualitative Academic &amp; Notebook Guidelines
                </h2>
              </div>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                {ACADEMIC_GUIDELINES.map((rule, idx) => (
                  <li
                    key={rule}
                    className="flex items-start gap-4 pb-4 border-b border-[rgba(12,53,122,0.13)]"
                  >
                    <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#0C357A] text-[#F7E6B5] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm text-[#0D1B33] leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-lg bg-[#061A3D] text-white p-6 sm:p-10 editorial-frame space-y-6">
              <div>
                <div className="flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#E5A11A]">
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  <span>Code of Conduct</span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#F7E6B5]">
                  School Rules &amp; Regulations
                </h2>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                {SCHOOL_RULES.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-white/85 leading-relaxed border-b border-white/12 pb-3.5"
                  >
                    <span className="font-mono-num font-bold text-[#E5A11A] shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
