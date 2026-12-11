import { useState } from 'react';
import { Award, CheckCircle2, ChevronDown, ChevronUp, Trophy } from './icons';
import { ACADEMIC_ADVANTAGES, BOARD_RESULTS_2025_26 } from '../data/schoolData';

type BoardTab = 'class12' | 'class10';

export function BoardResultsSection() {
  const [activeTab, setActiveTab] = useState<BoardTab>('class12');
  const [showAllAchievers, setShowAllAchievers] = useState(false);

  const data = activeTab === 'class12' ? BOARD_RESULTS_2025_26.class12 : BOARD_RESULTS_2025_26.class10;

  return (
    <section id="results" className="py-20 sm:py-24 bg-[#061A3D] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5A11A]/15 border border-[#E5A11A]/45 text-[#F7E6B5] font-condensed text-xs tracking-[0.16em] uppercase mb-4">
              <Trophy className="w-3.5 h-3.5 text-[#E5A11A]" aria-hidden="true" />
              <span>{BOARD_RESULTS_2025_26.achievement}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              {BOARD_RESULTS_2025_26.headline}
            </h2>
            <p className="mt-3 text-white/78 max-w-2xl text-base sm:text-lg">
              Public examination results across Class XII and Class X, with subject centums and
              student achievers.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Board examination results by class"
            className="inline-flex p-1.5 rounded-xl bg-white/8 border border-white/15 self-start"
          >
            <button
              type="button"
              role="tab"
              id="tab-class12"
              aria-selected={activeTab === 'class12'}
              onClick={() => {
                setActiveTab('class12');
                setShowAllAchievers(false);
              }}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'class12' ? 'bg-[#FAF6EE] text-[#061A3D]' : 'text-white/85 hover:text-white'
              }`}
            >
              Class XII (HSC)
            </button>
            <button
              type="button"
              role="tab"
              id="tab-class10"
              aria-selected={activeTab === 'class10'}
              onClick={() => {
                setActiveTab('class10');
                setShowAllAchievers(false);
              }}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'class10' ? 'bg-[#FAF6EE] text-[#061A3D]' : 'text-white/85 hover:text-white'
              }`}
            >
              Class X (SSLC)
            </button>
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={activeTab === 'class12' ? 'tab-class12' : 'tab-class10'} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {data.highlights.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-[#0C357A]/60 border border-white/15 p-5 flex flex-col justify-between"
              >
                <span className="font-condensed text-xs uppercase tracking-[0.14em] text-white/75">
                  {stat.label}
                </span>
                <span className="mt-2 font-mono-num text-3xl sm:text-4xl font-bold text-[#E5A11A]">
                  {stat.value}
                </span>
              </div>
            ))}

            <div className="rounded-xl bg-[#E5A11A]/12 border border-[#E5A11A]/40 p-5">
              <span className="font-condensed text-xs uppercase tracking-[0.14em] text-[#F7E6B5]">
                100 / 100 Centums
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.centums.map((c) => (
                  <span
                    key={c.subject}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#061A3D]/80 text-xs text-white border border-white/12"
                  >
                    <span>{c.subject}</span>
                    <strong className="font-mono-num text-[#E5A11A]">{c.count}</strong>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {data.topThree.map((student) => (
              <article
                key={student.name}
                className={`rounded-xl p-6 border ${
                  student.rank === 1
                    ? 'bg-[#FAF6EE] text-[#061A3D] border-[#E5A11A]'
                    : 'bg-[#0C357A]/55 text-white border-white/15'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                        student.rank === 1
                          ? 'bg-[#E5A11A]/20 text-[#9E6600]'
                          : 'bg-white/12 text-[#F7E6B5]'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      Rank #{student.rank}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold">{student.name}</h3>
                    {student.regNo && (
                      <p
                        className={`text-xs font-mono-num mt-0.5 ${
                          student.rank === 1 ? 'text-[#44536B]' : 'text-white/70'
                        }`}
                      >
                        Reg. No: {student.regNo}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-mono-num text-3xl font-bold ${
                        student.rank === 1 ? 'text-[#0C357A]' : 'text-[#E5A11A]'
                      }`}
                    >
                      {student.score}
                    </p>
                    <p
                      className={`text-xs font-mono-num ${
                        student.rank === 1 ? 'text-[#44536B]' : 'text-white/65'
                      }`}
                    >
                      out of {student.outOf}
                    </p>
                  </div>
                </div>

                {student.subjects && (
                  <div
                    className={`mt-5 pt-4 border-t grid grid-cols-3 gap-2 ${
                      student.rank === 1 ? 'border-[#0C357A]/12' : 'border-white/12'
                    }`}
                  >
                    {student.subjects.map((sub) => (
                      <div
                        key={sub.subject}
                        className={`rounded-md px-2.5 py-1.5 text-xs ${
                          student.rank === 1 ? 'bg-[#0C357A]/6' : 'bg-white/6'
                        }`}
                      >
                        <div className={student.rank === 1 ? 'text-[#44536B]' : 'text-white/70'}>
                          {sub.subject}
                        </div>
                        <div className="font-mono-num font-bold">{sub.mark}</div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="rounded-xl bg-[#0C357A]/40 border border-white/12 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
              <h3 className="font-condensed text-sm uppercase tracking-[0.14em] text-[#E5A11A]">
                {activeTab === 'class12'
                  ? 'Additional 500+ Scorers (Class XII)'
                  : 'Additional 480+ Scorers (Class X)'}
              </h3>
              {data.achievers.length > 8 && (
                <button
                  type="button"
                  onClick={() => setShowAllAchievers((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7E6B5] hover:text-white cursor-pointer"
                >
                  <span>
                    {showAllAchievers ? 'Show fewer' : `View all ${data.achievers.length} toppers`}
                  </span>
                  {showAllAchievers ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {(showAllAchievers ? data.achievers : data.achievers.slice(0, 12)).map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="rounded-lg bg-[#061A3D]/80 border border-white/12 px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-medium text-white/90 truncate">{item.name}</span>
                  <span className="font-mono-num text-xs font-bold text-[#E5A11A] shrink-0">
                    {item.score}/{item.outOf}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#0C357A]/55 border border-white/12 p-6">
            <h3 className="font-condensed text-sm uppercase tracking-[0.14em] text-[#E5A11A] mb-4">
              Academic &amp; Student Support Highlights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {ACADEMIC_ADVANTAGES.map((adv) => (
                <div key={adv} className="flex items-start gap-2.5 text-sm text-white/88">
                  <CheckCircle2 className="w-4 h-4 text-[#E5A11A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{adv}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
