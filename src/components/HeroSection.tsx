import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { MEDIA } from '../data/cafeData';
import { MagneticButton } from './MagneticButton';
import { MediaImage } from './MediaImage';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onExploreExperience: () => void;
  onDiscoverMenu: () => void;
}

export function HeroSection({
  ready,
  onExploreExperience,
  onDiscoverMenu,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 16,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#11100F] text-[#F4F0E8]"
    >
      {/* Full-bleed Parallax Photography */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-8 -bottom-8 will-change-transform"
      >
        <MediaImage
          src={MEDIA.heroInterior}
          alt="Sunlit monolithic Roman travertine coffee bar inside Maison Sévre"
          priority
          className="w-full h-full"
          fallbackTitle="Maison Sévre Sanctuary"
        />
      </div>

      {/* Measured Contrast Scrim for WCAG AA 4.5:1+ Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#11100F]/90 via-[#11100F]/45 to-[#11100F]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#11100F]/75 via-[#11100F]/25 to-transparent"
      />

      {/* Editorial Foreground */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 lg:px-14 pt-36 pb-14 md:pb-20 lg:pb-24"
      >
        <div className="max-w-4xl">
          <p className="hero-stagger text-xs uppercase tracking-[0.34em] text-[#C5A77D] mb-6 font-sans">
            Specialty Coffee House · Tasting Salon · Micro-Roastery
          </p>

          <h1
            className="hero-stagger font-serif font-normal text-[#F4F0E8] leading-[0.98] tracking-[-0.02em] text-balance"
            style={{ fontSize: 'clamp(3.15rem, 7.2vw, 6.5rem)' }}
          >
            Beyond The Ordinary.
          </h1>

          <p className="hero-stagger mt-6 md:mt-8 text-base sm:text-lg md:text-xl text-[#D9D0C3] max-w-xl leading-relaxed font-light">
            An extraordinary expression of coffee, craftsmanship and contemporary
            hospitality.
          </p>

          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
            <MagneticButton
              onClick={onExploreExperience}
              className="px-7 py-4 bg-[#F4F0E8] text-[#11100F] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C5A77D] transition-colors duration-300 whitespace-nowrap shrink-0 min-h-[48px]"
            >
              EXPLORE THE EXPERIENCE
            </MagneticButton>

            <MagneticButton
              onClick={onDiscoverMenu}
              className="px-7 py-4 border border-[#F4F0E8]/45 text-[#F4F0E8] text-xs uppercase tracking-[0.2em] font-medium hover:border-[#C5A77D] hover:text-[#C5A77D] transition-colors duration-300 whitespace-nowrap shrink-0 min-h-[48px]"
            >
              DISCOVER OUR MENU
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Architectural Footer Strip inside Hero */}
        <div className="hero-stagger mt-14 md:mt-20 pt-6 border-t border-[#F4F0E8]/15 flex items-center justify-between gap-6 text-xs text-[#D9D0C3]/80">
          <div className="hidden sm:flex items-center gap-4 tracking-[0.14em] uppercase">
            <span>Single-Estate Micro-Lots</span>
            <span aria-hidden="true" className="text-[#C5A77D]">
              ·
            </span>
            <span>Haute Viennoiserie</span>
            <span aria-hidden="true" className="text-[#C5A77D]">
              ·
            </span>
            <span>Architectural Quiet</span>
          </div>

          <button
            type="button"
            onClick={onExploreExperience}
            className="ml-auto group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#F4F0E8]/85 hover:text-[#C5A77D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A77D]"
          >
            <span>Scroll</span>
            <span
              aria-hidden="true"
              className="w-8 h-[1px] bg-[#C5A77D]/60 group-hover:w-11 transition-all duration-300"
            />
            <ArrowDown className="w-3.5 h-3.5 text-[#C5A77D] group-hover:translate-y-0.5 transition-transform duration-300" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}
