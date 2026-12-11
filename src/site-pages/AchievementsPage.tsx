'use client';

import { useState } from 'react';
import { Award, Eye, Medal, Trophy } from '../components/icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { BoardResultsSection } from '../components/BoardResultsSection';
import { LightboxDialog, type LightboxItem } from '../components/LightboxDialog';
import { ZONAL_ACHIEVEMENTS } from '../data/schoolData';

type ArchiveCategory = 'All' | 'Zonal' | 'Silambam';

interface AwardPhoto extends LightboxItem {
  id: string;
  group: 'Zonal' | 'Silambam';
}

const AWARD_ARCHIVE: AwardPhoto[] = [
  {
    id: 'new-1',
    src: '/assets/images/achievements/new-1.jpg',
    title: '2nd National Level Silambam Championship Certificate',
    subtitle: 'J.A. Silambam Academy, Bangalore — Certificate of Merit',
    group: 'Silambam',
  },
  {
    id: 'new-2',
    src: '/assets/images/achievements/new-2.jpg',
    title: 'Silambam Podium Trophy Presentation',
    subtitle: 'National Level Silambam Medalists Honoured on Campus',
    group: 'Silambam',
  },
  {
    id: 'new-3',
    src: '/assets/images/achievements/new-3.jpg',
    title: 'National Silambam Contingent & Coaches',
    subtitle: '2nd National Level Silambam Championship Team',
    group: 'Silambam',
  },
  {
    id: 'new-4',
    src: '/assets/images/achievements/new-4.jpg',
    title: 'Silambam Champions with School Faculty',
    subtitle: 'Campus felicitation for National Silambam winners',
    group: 'Silambam',
  },
  {
    id: 'new-5',
    src: '/assets/images/achievements/new-5.jpg',
    title: 'National Silambam Medal & Place Tally',
    subtitle: 'Official event winners record — Bangalore Championship',
    group: 'Silambam',
  },
  ...Array.from({ length: 18 }, (_, index) => {
    const num = index + 1;
    const zonalMatch = ZONAL_ACHIEVEMENTS.find((item) =>
      item.image.endsWith(`/award-${num}.jpg`),
    );
    return {
      id: `award-${num}`,
      src: `/assets/images/achievements/award-${num}.jpg`,
      title: zonalMatch ? zonalMatch.title : `Zonal & Inter-School Honour #${String(num).padStart(2, '0')}`,
      subtitle: zonalMatch
        ? zonalMatch.event
        : 'Veppanapalli Zonal Sports Meet & Institutional Honours',
      group: 'Zonal' as const,
    };
  }),
];

export function AchievementsPage() {
  const [filter, setFilter] = useState<ArchiveCategory>('All');
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>(AWARD_ARCHIVE);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredArchive =
    filter === 'All'
      ? AWARD_ARCHIVE
      : AWARD_ARCHIVE.filter((item) => item.group === filter);

  const openZonalLightbox = (idx: number) => {
    setLightboxItems(
      ZONAL_ACHIEVEMENTS.map((item) => ({
        src: item.image,
        title: item.title,
        subtitle: item.event,
      })),
    );
    setLightboxIdx(idx);
  };

  const openArchiveLightbox = (idx: number) => {
    setLightboxItems(filteredArchive);
    setLightboxIdx(idx);
  };

  return (
    <>
      <PageHeader
        eyebrow="Academic & Athletic Honors"
        title="Board Results & Award Archive"
        description="Consistent Veppanapalli Block 1st Rank performance in State Board examinations alongside Zonal Sports Meet shields and National Silambam medals."
        breadcrumb="Achievements"
        image="/assets/images/achievements/award-13.jpg"
        imageAlt="Championship trophies displayed at Shri Maruthi Matriculation Higher Secondary School"
      />

      {/* Chapter 1: 2025-26 Public Exam Results Showcase (#061A3D Midnight Crest) */}
      <BoardResultsSection />

      {/* Chapter 2: Zonal & National Featured Honors on Ivory */}
      <section className="py-16 sm:py-24 bg-[#FAF6EE] text-[#0D1B33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[rgba(12,53,122,0.14)] pb-5">
              <div>
                <div className="inline-flex items-center gap-2 font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  <Trophy className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  <span>Featured Distinctions</span>
                </div>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  Zonal Sports &amp; Block Honours
                </h2>
              </div>
              <p className="text-sm text-[#44536B] max-w-md">
                Key championship milestones across zonal athletics, National Silambam, and
                Veppanapalli Block academic rankings.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
            {ZONAL_ACHIEVEMENTS.map((item, idx) => (
              <Reveal key={item.image} delayMs={(idx % 4) * 50}>
                <button
                  type="button"
                  onClick={() => openZonalLightbox(idx)}
                  className="group w-full h-full text-left flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.15)] bg-[#061A3D]">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.event}`}
                      loading="lazy"
                      width={1280}
                      height={853}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#061A3D]/90 text-[#F7E6B5] font-condensed text-[11px] font-bold tracking-[0.16em]">
                      <Medal className="w-3 h-3 text-[#E5A11A]" aria-hidden="true" />
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="pt-4 pb-4 border-b border-[rgba(12,53,122,0.13)] flex-1">
                    <p className="font-condensed text-[11px] font-bold uppercase tracking-[0.18em] text-[#166534]">
                      {item.event}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#0C357A] group-hover:text-[#9E6600] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 3: Complete 23-Photo Award Archive on Warm Sand */}
      <section className="py-16 sm:py-24 bg-[#F1E9D8] text-[#0D1B33] border-t border-[rgba(12,53,122,0.13)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(12,53,122,0.14)] pb-5">
              <div>
                <div className="inline-flex items-center gap-2 font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E6600]">
                  <Award className="w-4 h-4 text-[#E5A11A]" aria-hidden="true" />
                  <span>Complete Photo Record</span>
                </div>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0C357A]">
                  School Award &amp; Trophy Archive
                </h2>
                <p className="mt-2 text-sm text-[#44536B] max-w-2xl">
                  Browse all 23 photographs from Zonal Sports Meet presentations, Block topper
                  awards, and the 2nd National Level Silambam Championship.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter award archive"
                className="flex flex-wrap gap-1 self-start"
              >
                {(
                  [
                    { key: 'All', label: `All Honors (${AWARD_ARCHIVE.length})` },
                    { key: 'Zonal', label: 'Zonal & Block (18)' },
                    { key: 'Silambam', label: 'National Silambam (5)' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.key}
                    onClick={() => setFilter(tab.key)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-condensed uppercase tracking-[0.14em] font-bold transition-colors cursor-pointer ${
                      filter === tab.key
                        ? 'text-[#0C357A]'
                        : 'text-[#44536B] hover:text-[#0C357A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-9">
            {filteredArchive.map((item, idx) => (
              <Reveal key={item.id} delayMs={(idx % 4) * 40}>
                <button
                  type="button"
                  onClick={() => openArchiveLightbox(idx)}
                  className="group w-full h-full text-left flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg editorial-frame border border-[rgba(12,53,122,0.15)] bg-[#061A3D]">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      width={1280}
                      height={853}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded bg-[#061A3D]/85 text-[#F7E6B5] group-hover:bg-[#E5A11A] group-hover:text-[#061A3D] transition-colors">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="pt-3 pb-3 border-b border-[rgba(12,53,122,0.12)] flex-1">
                    <p className="text-xs sm:text-sm font-semibold text-[#0C357A] line-clamp-2">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[#44536B] line-clamp-1">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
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
