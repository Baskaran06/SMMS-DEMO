'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  ExternalLink,
  GraduationCap,
  Mail,
  Phone,
} from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import {
  ACADEMIC_ADVANTAGES,
  FEE_TERMS,
  SCHOOL_INFO,
  SCHOOL_RULES,
  WORKING_HOURS,
} from '../data/schoolData';

type PortalTab = 'admission' | 'career';

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Review Age & Document Eligibility',
    detail: 'Confirm L.K.G. (3+ years) or Standard I (5+ years) age criteria and prepare certificates.',
  },
  {
    step: '02',
    title: 'Submit Online Admission Form',
    detail: 'Complete the Zoho enquiry below or visit the campus office during Mon–Sat hours.',
  },
  {
    step: '03',
    title: 'Campus Visit & Enrolment',
    detail: 'Verify Birth Certificate / Transfer Certificate and confirm transport route & term fee.',
  },
];

export function AdmissionsPage() {
  const [activeTab, setActiveTab] = useState<PortalTab>('admission');

  const eligibilityChecklist = SCHOOL_RULES.slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow="Admissions & Careers"
        title="Admissions & Faculty Applications"
        description="Explore admissions from Pre-K.G. to Standard XII and submit an application to join the school’s faculty."
        breadcrumb="Admissions"
        image={SCHOOL_INFO.images.heroFleet}
        imageAlt="Shri Maruthi's yellow academic block and school buses"
      />

      {/* Chapter 1: Ivory Enrolment Steps, Eligibility Checklist & Fee Schedule */}
      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-[rgba(12,53,122,0.14)] py-8">
              {ADMISSION_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="space-y-2.5 border-l-2 border-[#E5A11A] pl-5"
                >
                  <span className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                    Step {item.step}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0C357A]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#44536B] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Eligibility Checklist & Desk Hours */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  <ClipboardCheck className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  <span>Eligibility &amp; Documents</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  Admission Checklist
                </h2>

                <ul className="divide-y divide-[rgba(12,53,122,0.13)] border-y border-[rgba(12,53,122,0.13)]">
                  {eligibilityChecklist.map((rule, idx) => (
                    <li key={rule} className="flex items-start gap-3.5 py-5">
                      <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded bg-[#0C357A] text-[#F7E6B5] shrink-0 mt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-sm text-[#0D1B33] leading-relaxed">{rule}</span>
                      <CheckCircle2
                        className="w-4 h-4 text-[#166534] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5 text-sm pt-2">
                  <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#9E6600]">
                    Admissions Office Support
                  </p>
                  <p className="text-[#44536B]">{WORKING_HOURS[1].value}</p>
                  <div className="flex flex-wrap gap-4 pt-1 font-mono-num text-xs font-semibold text-[#0C357A]">
                    {SCHOOL_INFO.primaryPhones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#9E6600] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#E5A11A]" aria-hidden="true" />
                        {phone}
                      </a>
                    ))}
                  </div>
                  <Link
                    href="/academics"
                    className="inline-block text-xs font-semibold text-[#0C357A] hover:text-[#9E6600] transition-colors pt-1"
                  >
                    Read all 12 School Rules &amp; Academic Guidelines →
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Midnight Crest 3-Term Fee Schedule & Academic Advantages */}
            <Reveal className="lg:col-span-7 space-y-10" delayMs={60}>
              <div className="rounded-lg bg-[#061A3D] text-white p-6 sm:p-8 editorial-frame border-t-4 border-[#E5A11A] space-y-5">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="inline-flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#E5A11A]">
                    <CreditCard className="w-4 h-4" aria-hidden="true" />
                    <span>Fee Schedule</span>
                  </div>
                  <span className="text-xs text-white/75">Fees once paid are non-refundable</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7E6B5]">
                  3-Term Fee Payment Schedule
                </h2>

                <div className="overflow-x-auto rounded-md border border-white/15">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#0C357A] text-[#F7E6B5] font-condensed text-xs uppercase tracking-[0.16em]">
                      <tr>
                        <th className="px-4 py-3">Term</th>
                        <th className="px-4 py-3">Academic Months</th>
                        <th className="px-4 py-3">Due Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/12">
                      {FEE_TERMS.map((row) => (
                        <tr key={row.term} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-3.5 font-semibold text-white">{row.term}</td>
                          <td className="px-4 py-3.5 text-white/80">{row.period}</td>
                          <td className="px-4 py-3.5 font-mono-num font-bold text-[#E5A11A]">
                            {row.dueDate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  <GraduationCap className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  <span>Why Shri Maruthi</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0C357A]">
                  Academic &amp; Campus Advantages
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 border-t border-[rgba(12,53,122,0.13)] pt-4">
                  {ACADEMIC_ADVANTAGES.map((adv) => (
                    <li
                      key={adv}
                      className="flex items-start gap-2.5 text-sm text-[#44536B] leading-relaxed pb-3 border-b border-[rgba(12,53,122,0.11)]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#166534] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chapter 2: Warm Sand Tabbed Zoho Admission / Career Form Portal */}
      <section className="py-16 sm:py-24 bg-[#F1E9D8] text-[#0D1B33] border-t border-[rgba(12,53,122,0.13)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(12,53,122,0.14)] pb-5">
              <div>
                <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  Online Portal
                </span>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  {activeTab === 'admission'
                    ? 'Student Admission Application'
                    : 'Faculty & Staff Career Application'}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#44536B] max-w-2xl">
                  {activeTab === 'admission'
                    ? 'Submit your child’s admission enquiry directly to our Krishnagiri admissions office.'
                    : 'Interested educators and campus staff may submit their details below or write directly to info@shrimaruthischool.com.'}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Application form selector"
                className="flex flex-wrap gap-2 self-start"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-admission-form"
                  aria-selected={activeTab === 'admission'}
                  onClick={() => setActiveTab('admission')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-condensed uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer ${
                    activeTab === 'admission'
                      ? 'text-[#0C357A]'
                      : 'text-[#44536B] hover:text-[#0C357A]'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Admission Form</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-career-form"
                  aria-selected={activeTab === 'career'}
                  onClick={() => setActiveTab('career')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-condensed uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer ${
                    activeTab === 'career'
                      ? 'text-[#0C357A]'
                      : 'text-[#44536B] hover:text-[#0C357A]'
                  }`}
                >
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>Career Form</span>
                </button>
              </div>
            </div>
          </Reveal>

          <div
            role="tabpanel"
            aria-labelledby={activeTab === 'admission' ? 'tab-admission-form' : 'tab-career-form'}
            className="rounded-lg editorial-frame border border-[rgba(12,53,122,0.16)] overflow-hidden bg-white"
          >
            <div className="px-6 py-4 bg-[#061A3D] text-white border-b border-[#E5A11A]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                <span className="font-semibold text-[#F7E6B5]">
                  {activeTab === 'admission'
                    ? 'Zoho Admission Portal (LKG – XII)'
                    : 'Zoho Career Portal — Teaching & Support Roles'}
                </span>
                {activeTab === 'career' && (
                  <a
                    href={`mailto:${SCHOOL_INFO.emails[1]}`}
                    className="inline-flex items-center gap-1.5 text-[#E5A11A] hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{SCHOOL_INFO.emails[1]}</span>
                  </a>
                )}
              </div>

              <a
                href={
                  activeTab === 'admission'
                    ? SCHOOL_INFO.zohoAdmissionForm
                    : SCHOOL_INFO.zohoCareerForm
                }
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E6B5] hover:text-white shrink-0"
              >
                <span>Open Form in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#E5A11A]" aria-hidden="true" />
              </a>
            </div>

            <div className="bg-white">
              {activeTab === 'admission' ? (
                <iframe
                  key="zoho-admission"
                  src={SCHOOL_INFO.zohoAdmissionForm}
                  title="Shri Maruthi School Admission Application Form"
                  loading="lazy"
                  className="w-full h-[760px] border-0"
                />
              ) : (
                <iframe
                  key="zoho-career"
                  src={SCHOOL_INFO.zohoCareerForm}
                  title="Shri Maruthi School Career Application Form"
                  loading="lazy"
                  className="w-full h-[760px] border-0"
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
