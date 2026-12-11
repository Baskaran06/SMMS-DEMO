'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SchoolMotion } from './SchoolMotion';
import { MotionProvider, useMotion } from '../context/MotionContext';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Shri Maruthi Matriculation Higher Secondary School | Krishnagiri',
  '/about': 'About the School | Shri Maruthi Matric. Hr. Sec. School',
  '/leadership': 'Correspondent & Principal | Shri Maruthi Matric. Hr. Sec. School',
  '/academics': 'Academics, Rules, Timings & Fees | Shri Maruthi School',
  '/curriculum': 'Curriculum (Pre-KG to Class XII) | Shri Maruthi School',
  '/facilities': 'Campus & Facilities | Shri Maruthi Matric. Hr. Sec. School',
  '/laboratories': 'Laboratories | Shri Maruthi Matric. Hr. Sec. School',
  '/sports': 'Sports & Physical Education | Shri Maruthi School',
  '/activities': 'Co-Curricular Activities | Shri Maruthi School',
  '/achievements': 'Board Results & Awards | Shri Maruthi School',
  '/gallery': 'Media Gallery | Shri Maruthi Matric. Hr. Sec. School',
  '/admissions': 'Admissions & Careers | Shri Maruthi School',
  '/contact': 'Contact & Campus Map | Shri Maruthi School',
};

function RouteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = ROUTE_TITLES[pathname ?? '/'] ?? ROUTE_TITLES['/'];
  }, [pathname]);

  return null;
}

function FrameContent({ children }: { children: ReactNode }) {
  const { paused } = useMotion();
  const pathname = usePathname();

  return (
    <div className={`app-shell min-h-screen flex flex-col bg-[#FAF6EE] text-[#0D1B33]${paused ? ' motion-paused' : ''}`}>
      <RouteEffects />
      <SchoolMotion />
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <div key={pathname} className="route-transition">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <FrameContent>{children}</FrameContent>
    </MotionProvider>
  );
}
