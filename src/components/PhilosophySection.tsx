import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '../data/cafeData';
import { MediaImage } from './MediaImage';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    index: '01',
    title: 'Direct Estate Provenance',
    detail:
      'Traceable harvests selected exclusively from high-altitude micro-lots above 1,700 meters.',
  },
  {
    index: '02',
    title: 'Precision & Restraint',
    detail:
      'Mineral-calibrated brewing, cast-iron small-batch roasting, and unhurried hand pouring.',
  },
  {
    index: '03',
    title: 'Sensory Sanctuary',
    detail:
      'Honed travertine, smoked European oak, and acoustic serenity crafted for unhurried presence.',
  },
];

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.phil-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.fromTo(
        '.phil-mask',
        { clipPath: 'inset(14% 0% 14% 0%)', opacity: 0.3 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.phil-mask',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#F4F0E8] text-[#241812] py-24 md:py-32 lg:py-40 border-b border-[#D9D0C3]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Editorial Kicker */}
        <div className="phil-reveal flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-[#493124]/80 mb-8">
          <span>01</span>
          <span className="w-10 h-[1px] bg-[#C5A77D]" aria-hidden="true" />
          <span>Our Philosophy</span>
        </div>

        {/* Asymmetric 12-Column Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Story Column */}
          <div className="lg:col-span-6 space-y-8 lg:pt-4">
            <h2
              className="phil-reveal font-serif font-normal text-[#241812] leading-[1.02] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.5rem)' }}
            >
              More Than Coffee.
              <br />
              <span className="italic text-[#493124]">A State Of Mind.</span>
            </h2>

            <div className="phil-reveal space-y-6 max-w-prose text-[#493124] text-base md:text-[17px] leading-[1.8]">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#241812]">
                True luxury lives in quiet details—the resonance of honed stone beneath
                morning sunbeams, the gentle bloom of single-estate coffee at ninety-three
                degrees, and hospitality delivered with unhurried grace.
              </p>
              <p>
                At Kovz Concept, we treat every cup as an architectural study in balance.
                From regenerative micro-lots roasted in small five-kilogram batches to
                viennoiserie laminated over seventy-two hours with cultured Normandy butter,
                nothing is rushed and nothing is ornamental.
              </p>
            </div>

            {/* Clean Editorial Index */}
            <div className="phil-reveal pt-8 border-t border-[#D9D0C3] space-y-6">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-[42px_1fr] gap-4 items-baseline"
                >
                  <span className="text-xs font-medium tracking-[0.2em] text-[#C5A77D] tabular-nums">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-[#241812] mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#493124]/85 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Asymmetric Imagery Composition */}
          <div className="lg:col-span-6 relative">
            <div className="phil-mask relative aspect-[3/4] w-full max-w-lg lg:ml-auto">
              <MediaImage
                src={MEDIA.philosophyPourOver}
                alt="Master barista pouring single-origin filter coffee with matte black gooseneck kettle"
                className="w-full h-full"
                fallbackTitle="Hand-Pour Extraction"
              />
            </div>

            {/* Overlapping Secondary Detail Frame on Desktop */}
            <div className="phil-reveal hidden md:block md:w-64 lg:w-72 aspect-[4/3] md:-mt-28 md:-ml-4 lg:-ml-10 relative z-10 border-8 border-[#F4F0E8] bg-[#241812]">
              <MediaImage
                src={MEDIA.artEspresso}
                alt="Golden espresso crema pouring from naked brass portafilter"
                className="w-full h-full"
                fallbackTitle="Brass Extraction"
              />
            </div>

            <p className="phil-reveal mt-4 lg:text-right text-xs font-serif italic text-[#493124]/80">
              Fig. 01 — Pour-over ritual &amp; naked portafilter calibration at the main bar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
