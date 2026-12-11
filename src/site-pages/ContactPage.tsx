'use client';

import { Clock, ExternalLink, Mail, MapPin, Phone } from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SCHOOL_INFO, WORKING_HOURS } from '../data/schoolData';

export function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Campus Office & Directions"
        title="Contact & Campus Map"
        description="Connect with our school office and admissions desk at V. Madepalli X-Road, Krishnagiri."
        breadcrumb="Contact"
        image={SCHOOL_INFO.images.entranceWide}
        imageAlt="Front campus entrance of Shri Maruthi Matriculation Higher Secondary School"
      />

      {/* Chapter 1: Ivory Contact Ledger & Midnight Crest QR Card */}
      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Architectural Contact Ledger */}
            <Reveal className="lg:col-span-7">
              <div className="space-y-8">
                <div>
                  <span className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                    School Office Directory
                  </span>
                  <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                    Reach Shri Maruthi Directly
                  </h2>
                </div>

                {/* Address */}
                <div className="border-y border-[rgba(12,53,122,0.14)] py-5 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#E5A11A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#9E6600]">
                      Campus Address
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#0D1B33]">
                      {SCHOOL_INFO.address}
                    </p>
                    <p className="text-xs font-mono-num text-[#44536B]">
                      Contact the school office for current admissions and campus information.
                    </p>
                  </div>
                </div>

                {/* School Phone Numbers & Both Emails */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#9E6600] flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#E5A11A]" aria-hidden="true" />
                      <span>Office Phone Lines</span>
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {SCHOOL_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="px-3.5 py-2.5 rounded-md bg-white border border-[rgba(12,53,122,0.15)] font-mono-num text-sm font-semibold text-[#0C357A] hover:border-[#E5A11A] hover:text-[#9E6600] transition-colors text-center"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#9E6600] flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#E5A11A]" aria-hidden="true" />
                      <span>Official Email Desks</span>
                    </p>
                    <div className="space-y-2.5">
                      {SCHOOL_INFO.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="block px-4 py-2.5 rounded-md bg-white border border-[rgba(12,53,122,0.15)] text-sm font-medium text-[#0C357A] hover:border-[#E5A11A] hover:text-[#9E6600] transition-colors truncate"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Working & Interaction Hours */}
                <div className="pt-4 border-t border-[rgba(12,53,122,0.14)] space-y-4">
                  <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#9E6600] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#E5A11A]" aria-hidden="true" />
                    <span>School &amp; Interaction Timings</span>
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {WORKING_HOURS.map((item) => (
                      <div
                        key={item.label}
                        className="pb-3 border-b border-[rgba(12,53,122,0.12)]"
                      >
                        <dt className="font-condensed text-xs font-bold uppercase tracking-[0.16em] text-[#9E6600]">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-xs font-mono-num text-[#0C357A] leading-relaxed">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Midnight Crest Quick-Connect QR Card */}
            <Reveal className="lg:col-span-5" delayMs={60}>
              <div className="rounded-lg bg-[#061A3D] text-white p-6 sm:p-8 editorial-frame border-t-4 border-[#E5A11A] flex flex-col justify-between space-y-8">
                <div className="space-y-3">
                  <span className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#E5A11A]">
                    Quick Scan Connect
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7E6B5]">
                    Save School Contact Details
                  </h2>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Scan the official QR code to access school contact details, or connect via our
                    social channels for campus announcements.
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center rounded-md bg-[#0C357A]/45 border border-white/15 p-6 text-center space-y-4">
                  <div className="p-3 rounded-lg bg-white shadow-lg">
                    <img
                      src={SCHOOL_INFO.qrCode}
                      alt="QR code for Shri Maruthi Matriculation Higher Secondary School contact"
                      loading="lazy"
                      width={180}
                      height={180}
                      className="w-44 h-44 object-contain"
                    />
                  </div>
                  <p className="text-xs text-[#F7E6B5] font-medium">
                    Shri Maruthi Matriculation Higher Secondary School
                  </p>
                </div>

                <div className="pt-4 border-t border-white/12 space-y-3 text-xs text-white/78">
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={SCHOOL_INFO.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 text-white font-semibold transition-colors"
                    >
                      <span>Facebook</span>
                      <ExternalLink className="w-3 h-3 text-[#E5A11A]" aria-hidden="true" />
                    </a>
                    <a
                      href={SCHOOL_INFO.youtubeChannel}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 text-white font-semibold transition-colors"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="w-3 h-3 text-[#E5A11A]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chapter 2: Warm Sand Embedded Enquiry Form & Campus Location Map */}
      <section className="py-16 sm:py-24 bg-[#F1E9D8] text-[#0D1B33] border-t border-[rgba(12,53,122,0.13)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-6">
            <div className="h-full rounded-lg editorial-frame border border-[rgba(12,53,122,0.16)] overflow-hidden bg-white flex flex-col">
              <div className="px-6 py-4 bg-[#061A3D] text-white border-b border-[#E5A11A]/35 flex items-center justify-between gap-3">
                <div>
                  <p className="font-condensed text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5A11A]">
                    Online Enquiry
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#F7E6B5]">
                    Send a Message
                  </h2>
                </div>
                <a
                  href={SCHOOL_INFO.zohoContactForm}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E6B5] hover:text-white shrink-0"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#E5A11A]" aria-hidden="true" />
                </a>
              </div>
              <div className="bg-white flex-1">
                <iframe
                  src={SCHOOL_INFO.zohoContactForm}
                  title="Shri Maruthi School Contact Enquiry Form"
                  loading="lazy"
                  className="w-full h-[640px] border-0"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delayMs={60}>
            <div
              id="campus-map"
              className="h-full rounded-lg editorial-frame border border-[rgba(12,53,122,0.16)] overflow-hidden bg-white flex flex-col"
            >
              <div className="px-6 py-4 bg-[#061A3D] text-white border-b border-[#E5A11A]/35 flex items-center justify-between gap-3">
                <div>
                  <p className="font-condensed text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5A11A]">
                    Krishnagiri Campus Map
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#F7E6B5]">
                    Directions to V. Madepalli X-Road
                  </h2>
                </div>
                <span className="font-mono-num text-xs text-white/80">PIN 635121</span>
              </div>
              <div className="bg-white flex-1 min-h-[520px]">
                <iframe
                  src={SCHOOL_INFO.googleMapsEmbed}
                  title="Google Maps location for Shri Maruthi Matriculation Higher Secondary School"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="w-full h-[640px] border-0"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
