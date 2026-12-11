'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Phone, Trophy } from '../components/icons';
import { CampusScrollTheater } from '../components/CampusScrollTheater';
import { BoardResultsSection } from '../components/BoardResultsSection';
import { LightboxDialog } from '../components/LightboxDialog';
import { Reveal } from '../components/Reveal';
import {
  EVENT_COLLAGES,
  HSC_GROUPS,
  LABORATORIES,
  SCHOOL_INFO,
  ZONAL_ACHIEVEMENTS,
} from '../data/schoolData';

export function HomePage() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const showcaseMedia = [
    ...ZONAL_ACHIEVEMENTS.slice(0, 3).map((a) => ({
      src: a.image,
      title: a.title,
      subtitle: a.event,
    })),
    ...EVENT_COLLAGES.slice(0, 3).map((e) => ({
      src: e.src,
      title: e.title,
      subtitle: 'Campus Event Archive',
    })),
  ];

  return (
    <>
      {/* 1. CONTINUOUS 520dvh STICKY SCROLL THEATER + GLSL SHADER CHAPTERS */}
      <CampusScrollTheater />

      {/* 2. INTERACTIVE 2025-26 BOARD RESULTS */}
      <BoardResultsSection />

      {/* 3. ASYMMETRIC EDITORIAL SPREAD: LEADERSHIP & HSC GROUPS (NO GENERIC BOX GRIDS) */}
      <section id="welcome" className="py-20 sm:py-28 bg-[#FAF6EE] border-b border-[#0C357A]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="relative">
                  <img
                    src={SCHOOL_INFO.images.leadershipOffice}
                    alt="Correspondent V. Jayaraman and Principal M. S. Thanuja at Shri Maruthi School"
                    loading="lazy"
                    width={1024}
                    height={683}
                    className="w-full aspect-[4/3] object-cover object-top rounded-xl editorial-frame border-2 border-[#0C357A]/15"
                  />
                  <div className="mt-4 flex items-center justify-between text-xs font-mono-num text-[#44536B]">
                    <span>Correspondent {SCHOOL_INFO.correspondent.name}</span>
                    <span>Principal {SCHOOL_INFO.principal.name}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <span className="font-condensed text-xs tracking-[0.2em] uppercase text-[#9E6600] font-semibold">
                  Leadership &amp; Four Higher Secondary Streams
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#061A3D] leading-tight">
                  From Playway Pre-KG to Specialized Higher Secondary
                </h2>
                <p className="text-[#44536B] leading-relaxed max-w-2xl">
                  The school curriculum spans Pre-KG to Standard XII, with four Higher Secondary
                  subject combinations documented on the school’s curriculum page.
                </p>

                <div className="divide-y divide-[#0C357A]/12 border-y border-[#0C357A]/12">
                  {HSC_GROUPS.map((group) => (
                    <div
                      key={group.code}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <span className="font-mono-num text-xs font-bold text-[#9E6600] mr-2.5">
                          CODE {group.code}
                        </span>
                        <span className="font-semibold text-sm text-[#061A3D]">{group.name}</span>
                      </div>
                      <span className="text-xs text-[#44536B]">{group.subjects}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/curriculum"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C357A] text-white text-sm font-semibold hover:bg-[#061A3D] transition-colors"
                  >
                    <span>Explore Full Curriculum</span>
                    <ArrowRight className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/academics"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0C357A]/20 text-[#0C357A] text-sm font-semibold hover:bg-[#F1E9D8] transition-colors"
                  >
                    <span>Timings, Rules &amp; Fees</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Horizontal Laboratory Editorial Strip */}
          <Reveal>
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-condensed text-xs tracking-[0.2em] uppercase text-[#9E6600] font-semibold">
                    Practical Infrastructure
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-[#061A3D]">
                    Inside Our Five Laboratories
                  </h2>
                </div>
                <Link
                  href="/laboratories"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C357A] hover:text-[#9E6600]"
                >
                  <span>Inspect all laboratories</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {LABORATORIES.map((lab) => (
                  <Link
                    key={lab.id}
                    href="/laboratories"
                    className="group block overflow-hidden rounded-xl border border-[#0C357A]/12 bg-white"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={lab.image}
                        alt={lab.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="px-3 py-2.5 text-xs font-semibold text-[#061A3D] group-hover:text-[#0C357A]">
                      {lab.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. ZONAL ACHIEVEMENTS & EVENTS GALLERY STRIP */}
      <section className="py-18 sm:py-24 bg-[#F1E9D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-condensed text-xs tracking-[0.18em] uppercase text-[#9E6600] font-semibold">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>Sports, National Silambam &amp; Annual Events</span>
                </div>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#061A3D]">
                  Campus Archive
                </h2>
              </div>
              <Link
                href="/gallery"
                className="text-sm font-semibold text-[#0C357A] hover:text-[#9E6600] inline-flex items-center gap-1"
              >
                <span>Open Full Media Gallery</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {showcaseMedia.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group text-left rounded-xl overflow-hidden border border-[#0C357A]/15 bg-white hover:border-[#E5A11A] transition-colors cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="p-2.5 text-xs font-semibold text-[#061A3D] truncate">{item.title}</p>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. ADMISSIONS & CAMPUS VISIT CALLOUT */}
      <section className="py-16 bg-[#0C357A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <span className="font-condensed text-xs tracking-[0.2em] uppercase text-[#E5A11A]">
              Admissions Open • Pre-KG to XII
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Visit Our Campus at V. Madepalli X-Road
            </h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                {SCHOOL_INFO.address}
              </span>
              <span className="inline-flex items-center gap-2 font-mono-num">
                <Phone className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                {SCHOOL_INFO.primaryPhones.join(' / ')}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/admissions"
              className="px-6 py-3.5 rounded-full bg-[#E5A11A] text-[#061A3D] font-bold text-sm hover:bg-[#f1b538] transition-colors"
            >
              Admission Form
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-white/12 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              Contact &amp; Map
            </Link>
          </div>
        </div>
      </section>

      <LightboxDialog
        items={showcaseMedia}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </>
  );
}
