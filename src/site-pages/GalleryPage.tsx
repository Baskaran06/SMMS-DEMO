'use client';

import { useState } from 'react';
import { ExternalLink, Eye, Film, Images, Play } from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { LightboxDialog, type LightboxItem } from '../components/LightboxDialog';
import {
  CAMPUS_GALLERY_PHOTOS,
  EVENT_COLLAGES,
  SCHOOL_INFO,
  type GalleryPhoto,
} from '../data/schoolData';

type GalleryFilter = 'All' | GalleryPhoto['category'];

const FILTER_CATEGORIES: GalleryFilter[] = [
  'All',
  'Campus',
  'Events',
  'Achievements',
  'Sports',
  'Activities',
];

const NON_EVENT_PHOTOS: GalleryPhoto[] = CAMPUS_GALLERY_PHOTOS.filter(
  (photo) => photo.category !== 'Events',
);

const ALL_EVENT_PHOTOS: GalleryPhoto[] = EVENT_COLLAGES.map((event, idx) => {
  const isFourByThree = event.src.endsWith('awards.jpg') || event.src.endsWith('awards1.jpg');
  return {
    id: `event-${idx}`,
    src: event.src,
    title: event.title,
    category: 'Events',
    width: isFourByThree ? 1600 : 2000,
    height: isFourByThree ? 1200 : 1414,
    alt: `${event.title} event highlight collage at Shri Maruthi School`,
  };
});

const UNIFIED_GALLERY: GalleryPhoto[] = [...NON_EVENT_PHOTOS, ...ALL_EVENT_PHOTOS];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredPhotos =
    activeCategory === 'All'
      ? UNIFIED_GALLERY
      : UNIFIED_GALLERY.filter((item) => item.category === activeCategory);

  const lightboxItems: LightboxItem[] = filteredPhotos.map((item) => ({
    src: item.src,
    title: item.title,
    subtitle: `${item.category} Archive`,
  }));

  const countForCategory = (cat: GalleryFilter) =>
    cat === 'All'
      ? UNIFIED_GALLERY.length
      : UNIFIED_GALLERY.filter((item) => item.category === cat).length;

  return (
    <>
      <PageHeader
        eyebrow="Campus Chronicle & Events"
        title="Media Gallery"
        description="Explore photography across our Krishnagiri campus, morning assemblies, sports grounds, co-curricular clubs, zonal honours, and all twelve annual event archives."
        breadcrumb="Gallery"
        image="/assets/images/gallery/DSC_7471.JPG"
        imageAlt="Full-campus morning assembly across the Shri Maruthi courtyard"
      />

      {/* Chapter 1: Ivory Filterable Photo & Event Collage Archive */}
      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(12,53,122,0.14)] pb-5">
            <div>
              <div className="inline-flex items-center gap-2 font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                <Images className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                <span>Curated Visual Archive</span>
              </div>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                Campus Life &amp; Annual Celebrations
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="flex flex-wrap gap-1 self-start"
            >
              {FILTER_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    id={`gallery-tab-${category.toLowerCase()}`}
                    aria-selected={selected}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIdx(null);
                    }}
                    className={`px-3.5 py-2.5 text-xs sm:text-sm font-condensed uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      selected
                        ? 'text-[#0C357A]'
                        : 'text-[#44536B] hover:text-[#0C357A]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`font-mono-num text-[11px] ${
                        selected ? 'text-[#9E6600]' : 'text-[#44536B]'
                      }`}
                    >
                      {countForCategory(category)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`gallery-tab-${activeCategory.toLowerCase()}`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
          >
            {filteredPhotos.map((photo, idx) => {
              const isEventCollage = photo.category === 'Events';
              return (
                <Reveal key={photo.id} delayMs={(idx % 3) * 45}>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group w-full h-full text-left flex flex-col cursor-pointer"
                  >
                    <div
                      className={`relative w-full overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.15)] ${
                        isEventCollage
                          ? 'aspect-[2000/1414] bg-white p-2'
                          : 'aspect-[3/2] bg-[#061A3D]'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        width={photo.width}
                        height={photo.height}
                        className={`w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                          isEventCollage ? 'object-contain' : 'object-cover'
                        }`}
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#061A3D]/90 text-[#F7E6B5] font-condensed text-[11px] uppercase tracking-[0.18em] font-bold">
                        {photo.category}
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#061A3D]/90 text-[#F7E6B5] font-condensed text-[11px] uppercase tracking-[0.16em] font-bold group-hover:bg-[#E5A11A] group-hover:text-[#061A3D] transition-colors">
                        <Eye className="w-3 h-3" aria-hidden="true" />
                        <span>View</span>
                      </span>
                    </div>

                    <div className="pt-4 pb-4 border-b border-[rgba(12,53,122,0.12)] flex-1 flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0C357A]">
                        {photo.title}
                      </h3>
                      <span className="font-mono-num text-[11px] text-[#44536B] shrink-0">
                        {photo.width}×{photo.height}
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curved SVG Transition Divider -> Midnight Crest Video Showcase */}
      <div className="bg-[#FAF6EE]" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="w-full h-12 sm:h-18 block -mb-px">
          <path d="M0,90 Q720,0 1440,90 L1440,90 L0,90 Z" fill="#061A3D" />
        </svg>
      </div>

      {/* Chapter 2: Midnight Crest YouTube Campus Tour & Video Channel */}
      <section className="py-16 sm:py-24 bg-[#061A3D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5A11A]">
                  <Film className="w-4 h-4" aria-hidden="true" />
                  <span>Campus Video Tour</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                  Experience Shri Maruthi on YouTube
                </h2>
                <p className="text-white/80 leading-relaxed border-l-2 border-[#E5A11A] pl-5">
                  Watch our guided campus tour film featuring classrooms, laboratories, school
                  transport, and student assemblies, or browse event recordings on the official school
                  YouTube channel.
                </p>

                <div className="flex flex-wrap gap-3.5 pt-2">
                  <a
                    href={SCHOOL_INFO.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E5A11A] text-[#061A3D] font-bold text-sm hover:bg-[#f1b538] transition-colors"
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Watch Campus Tour Film</span>
                  </a>
                  <a
                    href={SCHOOL_INFO.youtubeChannel}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/12 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
                  >
                    <span>Official YouTube Channel</span>
                    <ExternalLink className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <a
                  href={SCHOOL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block rounded-lg overflow-hidden editorial-frame border border-white/15 bg-[#09285E]"
                >
                  <img
                    src={SCHOOL_INFO.images.heroFleet}
                    alt="Preview frame for the Shri Maruthi School YouTube campus tour"
                    loading="lazy"
                    width={1500}
                    height={1000}
                    className="w-full aspect-[3/2] object-cover opacity-88 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061A3D]/90 via-transparent to-transparent flex items-end justify-between p-6">
                    <div>
                      <p className="font-condensed text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5A11A]">
                        Video Showcase
                      </p>
                      <p className="font-display text-xl font-semibold text-[#F7E6B5]">
                        Shri Maruthi Campus Walkthrough
                      </p>
                    </div>
                    <span className="w-12 h-12 rounded-full bg-[#E5A11A] text-[#061A3D] flex items-center justify-center shrink-0 shadow-lg">
                      <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>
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
