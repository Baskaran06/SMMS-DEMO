import Link from 'next/link';
import { Mail, MapPin, Phone } from './icons';
import { SCHOOL_INFO } from '../data/schoolData';

export function SiteFooter() {
  return (
    <footer className="bg-[#061A3D] text-white border-t border-[#E5A11A]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SCHOOL_INFO.crestLogo}
                alt="Shri Maruthi School crest"
                loading="lazy"
                width={56}
                height={61}
                className="h-14 w-auto object-contain"
              />
              <div>
                <p className="font-display text-lg font-semibold leading-snug">{SCHOOL_INFO.name}</p>
                <p className="text-xs text-[#E5A11A] font-condensed tracking-[0.14em] uppercase">
                  Established 1990 · Krishnagiri
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed">{SCHOOL_INFO.aboutParagraphs[1]}</p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={SCHOOL_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#0C357A] hover:bg-[#E5A11A] hover:text-[#061A3D] text-xs font-semibold transition-colors"
              >
                Facebook
              </a>
              <a
                href={SCHOOL_INFO.youtubeChannel}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#0C357A] hover:bg-[#E5A11A] hover:text-[#061A3D] text-xs font-semibold transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <h3 className="font-condensed text-xs tracking-[0.18em] uppercase text-[#E5A11A]">
              Institution
            </h3>
            <ul className="space-y-2 text-white/80">
              <li><Link href="/about" className="hover:text-[#E5A11A]">About School</Link></li>
              <li><Link href="/leadership" className="hover:text-[#E5A11A]">Leadership</Link></li>
              <li><Link href="/academics" className="hover:text-[#E5A11A]">Academics &amp; Rules</Link></li>
              <li><Link href="/curriculum" className="hover:text-[#E5A11A]">Curriculum</Link></li>
              <li><Link href="/admissions" className="hover:text-[#E5A11A]">Admissions &amp; Careers</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <h3 className="font-condensed text-xs tracking-[0.18em] uppercase text-[#E5A11A]">
              Campus Life
            </h3>
            <ul className="space-y-2 text-white/80">
              <li><Link href="/facilities" className="hover:text-[#E5A11A]">Facilities</Link></li>
              <li><Link href="/laboratories" className="hover:text-[#E5A11A]">Laboratories</Link></li>
              <li><Link href="/sports" className="hover:text-[#E5A11A]">Sports</Link></li>
              <li><Link href="/activities" className="hover:text-[#E5A11A]">Co-Curricular</Link></li>
              <li><Link href="/achievements" className="hover:text-[#E5A11A]">Achievements</Link></li>
              <li><Link href="/gallery" className="hover:text-[#E5A11A]">Media Gallery</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row justify-between gap-6">
            <div className="space-y-3 text-sm">
              <h3 className="font-condensed text-xs tracking-[0.18em] uppercase text-[#E5A11A]">
                Contact
              </h3>
              <div className="flex items-start gap-2 text-white/85">
                <MapPin className="w-4 h-4 text-[#E5A11A] shrink-0 mt-1" aria-hidden="true" />
                <span>{SCHOOL_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2 text-white/85">
                <Phone className="w-4 h-4 text-[#E5A11A] shrink-0 mt-1" aria-hidden="true" />
                <span className="font-mono-num">{SCHOOL_INFO.phones.join(' / ')}</span>
              </div>
              <div className="flex items-start gap-2 text-white/85">
                <Mail className="w-4 h-4 text-[#E5A11A] shrink-0 mt-1" aria-hidden="true" />
                <div className="flex flex-col">
                  <a href={`mailto:${SCHOOL_INFO.emails[0]}`} className="hover:text-[#E5A11A]">
                    {SCHOOL_INFO.emails[0]}
                  </a>
                  <a href={`mailto:${SCHOOL_INFO.emails[1]}`} className="hover:text-[#E5A11A]">
                    {SCHOOL_INFO.emails[1]}
                  </a>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <div className="p-2 rounded-xl bg-white inline-block">
                <img
                  src={SCHOOL_INFO.qrCode}
                  alt="School quick contact QR code"
                  loading="lazy"
                  width={96}
                  height={96}
                  className="w-24 h-24 object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© 2026 {SCHOOL_INFO.name}. All rights reserved.</p>
          <p>V. Madepalli X-Road, Krishnagiri</p>
        </div>
      </div>
    </footer>
  );
}
