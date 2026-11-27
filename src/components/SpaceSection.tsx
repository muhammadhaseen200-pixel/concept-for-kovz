import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '../data/cafeData';
import { MediaImage } from './MediaImage';

gsap.registerPlugin(ScrollTrigger);

const MATERIALS = [
  {
    name: 'Honed Roman Travertine',
    note: 'Monolithic four-meter service counter carved with open mineral pores.',
  },
  {
    name: 'Smoked European Oak',
    note: 'Hand-fluted millwork and sculptural lounge seating finished in natural oil.',
  },
  {
    name: 'Brushed Aged Brass',
    note: 'Custom wall sconces and portafilter accents developing a living patina.',
  },
  {
    name: 'Acoustic Limewash',
    note: 'Hand-troweled mineral plaster softening light and ambient sound.',
  },
];

export function SpaceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.space-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="space"
      ref={sectionRef}
      className="relative bg-[#241812] text-[#F4F0E8] py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Kicker & Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14">
          <div className="lg:col-span-7">
            <div className="space-reveal flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-[#C5A77D] mb-5">
              <span>04</span>
              <span className="w-10 h-[1px] bg-[#C5A77D]" aria-hidden="true" />
              <span>The Space</span>
            </div>
            <h2
              className="space-reveal font-serif font-normal leading-[1.03] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.4rem)' }}
            >
              Architecture Of Calm.
            </h2>
          </div>

          <p className="space-reveal lg:col-span-5 text-sm md:text-base text-[#D9D0C3]/85 leading-relaxed max-w-md lg:ml-auto">
            Conceived as a quiet sanctuary of stone, timber, and diffused daylight, the
            salon invites guests to linger over conversation, print, or stillness.
          </p>
        </div>

        {/* Wide Architectural Composition + Overlapping Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="space-reveal lg:col-span-8">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <MediaImage
                src={MEDIA.spaceSalon}
                alt="Architectural lounge seating in curved oak and travertine inside Maison Sévre"
                className="w-full h-full"
                fallbackTitle="The Salon Interior"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#D9D0C3]/75">
              <span className="font-serif italic text-sm text-[#D9D0C3]">
                Main Salon — Recessed cove lighting &amp; courtyard daylight.
              </span>
              <span className="uppercase tracking-[0.2em] text-[#C5A77D] tabular-nums">
                42 Seats · Acoustic Sanctuary
              </span>
            </div>
          </div>

          <div className="space-reveal lg:col-span-4 lg:-mt-10">
            <div className="aspect-[3/4] w-full overflow-hidden border border-[#C5A77D]/20">
              <MediaImage
                src={MEDIA.spaceDetail}
                alt="Detail of fluted smoked oak counter meeting travertine slab and brass sconce"
                className="w-full h-full"
                fallbackTitle="Material Detail"
              />
            </div>
          </div>
        </div>

        {/* Materiality Strip */}
        <div className="space-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-14 mt-14 border-t border-[#F4F0E8]/15">
          {MATERIALS.map((mat) => (
            <div key={mat.name} className="space-y-2">
              <h3 className="font-serif text-xl text-[#C5A77D] font-normal">
                {mat.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#D9D0C3]/80 leading-relaxed">
                {mat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
