'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';

gsap.registerPlugin(ScrollTrigger);

export function SchoolMotion() {
  const pathname = usePathname();
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-reveal-image]').forEach((image) => {
        gsap.fromTo(image, { scale: 0.9, opacity: 0.82 }, {
          scale: 1, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: image, start: 'top 96%', end: 'center 54%', scrub: 0.7 },
        });
        gsap.to(image, {
          opacity: 0.72,
          scrollTrigger: { trigger: image, start: 'center 20%', end: 'bottom top', scrub: 0.7 },
        });
      });
      const story = document.querySelector('.fresh-story');
      const heading = story?.querySelector('.fresh-story__heading');
      if (story && heading && window.matchMedia('(min-width: 1100px)').matches) {
        ScrollTrigger.create({ trigger: story, start: 'top top+=96', end: 'bottom bottom', pin: heading, pinSpacing: false });
      }
    });
    return () => media.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });
  return null;
}
