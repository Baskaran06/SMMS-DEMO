import { Fragment, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, Pause, Play, X } from './icons';
import { useMotion } from '../context/MotionContext';
import { SCHOOL_INFO } from '../data/schoolData';

interface NavGroup {
  label: string;
  to?: string;
  children?: { label: string; to: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    children: [
      { label: 'About the School', to: '/about' },
      { label: 'Correspondent & Principal', to: '/leadership' },
    ],
  },
  {
    label: 'Academics',
    children: [
      { label: 'Academics, Rules & Fees', to: '/academics' },
      { label: 'School Curriculum', to: '/curriculum' },
      { label: 'Awards & Results', to: '/achievements' },
    ],
  },
  {
    label: 'Campus',
    children: [
      { label: 'Facilities & Transport', to: '/facilities' },
      { label: 'Laboratories', to: '/laboratories' },
      { label: 'Sports', to: '/sports' },
      { label: 'Co-Curricular', to: '/activities' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function SiteHeader({ isDarkSurface = false }: { isDarkSurface?: boolean }) {
  const { paused, togglePaused } = useMotion();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpenDropdown(null);
    if (drawerRef.current?.open) {
      drawerRef.current.close();
      setDrawerOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const handleClose = () => setDrawerOpen(false);
    const handleClick = (event: MouseEvent) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && event.target === dialog) {
        dialog.close();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('click', handleClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleClick);
    };
  }, []);

  const openDrawer = () => {
    setDrawerOpen(true);
    drawerRef.current?.showModal();
  };

  const closeDrawer = () => {
    drawerRef.current?.close();
    setDrawerOpen(false);
  };

  const linkBase = isDarkSurface
    ? 'text-white/88 hover:text-[#E5A11A]'
    : 'text-[#061A3D]/85 hover:text-[#0C357A]';

  return (
    <>
      <header className="fixed top-3 inset-x-3 sm:top-4 sm:inset-x-6 z-40">
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[4.25rem] rounded-full flex items-center justify-between gap-4 border transition-colors duration-150 backdrop-blur-md ${
            isDarkSurface
              ? 'bg-[#061A3D]/92 border-white/18 text-white shadow-xl'
              : 'bg-[#FAF6EE]/92 border-[#0C357A]/14 text-[#061A3D] shadow-sm'
          }`}
        >
          {/* Stacked 2-line crest mark */}
          <Link href="/" className="site-header__brand flex items-center gap-3 min-w-0 shrink-0">
            <img
              src={SCHOOL_INFO.crestLogo}
              alt="Shri Maruthi emblem"
              width={40}
              height={44}
              className="site-header__crest h-9 sm:h-10 w-auto object-contain"
            />
            <div className="leading-none">
              <span
                className={`site-header__name font-display text-sm sm:text-base font-bold tracking-tight block ${
                  isDarkSurface ? 'text-white' : 'text-[#061A3D]'
                }`}
              >
                Shri Maruthi
              </span>
              <span
                className={`site-header__tagline font-condensed text-[10px] sm:text-[11px] tracking-[0.18em] uppercase block mt-0.5 ${
                  isDarkSurface ? 'text-[#E5A11A]' : 'text-[#0C357A]'
                }`}
              >
                Matric. Hr. Sec. School
              </span>
            </div>
          </Link>

          {/* Slash-separated editorial navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1.5">
            {NAV_GROUPS.map((group, idx) => (
              <Fragment key={group.label}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className={`text-xs select-none ${
                      isDarkSurface ? 'text-white/25' : 'text-[#0C357A]/25'
                    }`}
                  >
                    /
                  </span>
                )}

                {group.to ? (
                  <Link
                    href={group.to}
                    className={`px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.13em] transition-colors ${
                      pathname === group.to
                        ? isDarkSurface
                          ? 'text-[#E5A11A]'
                          : 'text-[#0C357A] underline decoration-[#E5A11A] decoration-2 underline-offset-4'
                        : linkBase
                    }`}
                  >
                    {group.label}
                  </Link>
                ) : (
                  <div
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(group.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={openDropdown === group.label}
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === group.label ? null : group.label))
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.13em] transition-colors cursor-pointer ${linkBase}`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown className="w-3 h-3 opacity-70" aria-hidden="true" />
                    </button>

                    {openDropdown === group.label && group.children && (
                        <div className="site-dropdown absolute left-0 top-full pt-3 w-56 z-50">
                        <div className="rounded-xl bg-[#FAF6EE] text-[#061A3D] shadow-2xl border border-[#0C357A]/15 p-1.5 space-y-0.5">
                          {group.children.map((child) => (
                            <Link
                              key={child.to}
                              href={child.to}
                              className={`block px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                                pathname === child.to
                                  ? 'bg-[#0C357A] text-white'
                                  : 'text-[#061A3D] hover:bg-[#F1E9D8]'
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </Fragment>
            ))}
          </nav>

          {/* Controls: Pause/Resume Motion + Admissions CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={togglePaused}
              aria-label={paused ? 'Resume page motion' : 'Pause page motion'}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                isDarkSurface
                  ? 'border-white/20 text-white/85 hover:bg-white/10'
                  : 'border-[#0C357A]/20 text-[#0C357A] hover:bg-[#0C357A]/5'
              }`}
            >
              {paused ? (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <Link
              href="/admissions"
              className={`site-header__admissions inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-colors ${
                isDarkSurface
                  ? 'bg-[#E5A11A] text-[#061A3D] hover:bg-[#f0b43b]'
                  : 'bg-[#0C357A] text-white hover:bg-[#061A3D]'
              }`}
            >
              <span className="site-header__admissions-label">Admissions</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`lg:hidden p-2 rounded-full border transition-colors cursor-pointer ${
                isDarkSurface
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-[#0C357A]/20 text-[#0C357A] hover:bg-[#0C357A]/5'
              }`}
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="smms-drawer"
      >
        <div className="h-full flex flex-col justify-between p-6 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/15">
              <div>
                <p className="font-display text-lg font-bold text-white">Shri Maruthi</p>
                <p className="text-xs text-[#E5A11A]">V. Madepalli X-Road, Krishnagiri</p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="mt-5 space-y-4">
              {NAV_GROUPS.map((group) =>
                group.to ? (
                  <Link
                    key={group.label}
                    href={group.to}
                    onClick={closeDrawer}
                    className="block px-3.5 py-2.5 rounded-lg text-base font-medium text-white hover:bg-white/10"
                  >
                    {group.label}
                  </Link>
                ) : (
                  <div key={group.label} className="space-y-1">
                    <p className="px-3.5 font-condensed text-xs tracking-[0.16em] uppercase text-[#E5A11A]">
                      {group.label}
                    </p>
                    {group.children?.map((child) => (
                      <Link
                        key={child.to}
                        href={child.to}
                        onClick={closeDrawer}
                        className="block px-3.5 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ),
              )}
            </nav>
          </div>

          <div className="pt-6 mt-6 border-t border-white/15 space-y-3">
            <button
              type="button"
              onClick={togglePaused}
              className="w-full py-2.5 px-4 rounded-full border border-white/20 text-xs font-semibold text-white/90 cursor-pointer"
            >
              {paused ? 'Resume Page Motion' : 'Pause Page Motion'}
            </button>
            <Link
              href="/admissions"
              onClick={closeDrawer}
              className="block text-center w-full py-3 px-4 rounded-full bg-[#E5A11A] text-[#061A3D] font-bold text-sm"
            >
              Admissions
            </Link>
            <p className="text-xs text-white/70 font-mono-num">
              {SCHOOL_INFO.primaryPhones.join(' / ')}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
