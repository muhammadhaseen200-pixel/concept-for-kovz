import { MEDIA } from '../data/cafeData';
import { MagneticButton } from './MagneticButton';
import { MediaImage } from './MediaImage';

interface ExperienceSectionProps {
  onOpenReservation: () => void;
}

const CHAPTERS = [
  {
    index: '01',
    time: '07:30 – 11:30',
    title: 'The Morning Espresso Ritual',
    body: 'Soft daylight filters across the limestone floor as single-origin espressos and warm laminated viennoiserie emerge fresh from our stone deck oven.',
  },
  {
    index: '02',
    time: '12:00 – 17:00',
    title: 'Afternoon Tea & Patisserie Salon',
    body: 'First-harvest Uji matcha, high-mountain oolong infusions, and plated Valrhona desserts served at quiet travertine tables.',
  },
  {
    index: '03',
    time: '17:30 – Close',
    title: 'Twilight Tasting Counter',
    body: 'Warm brass lamps illuminate the bar for guided flights of Kyoto slow-drip, rare Geisha pour-overs, and unhurried evening conversation.',
  },
];

export function ExperienceSection({ onOpenReservation }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative bg-[#F4F0E8] text-[#241812] py-24 md:py-32 lg:py-40 border-b border-[#D9D0C3]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Split Screen Editorial Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Sticky-style Editorial Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-[#493124]/80 mb-5">
                <span>05</span>
                <span className="w-10 h-[1px] bg-[#C5A77D]" aria-hidden="true" />
                <span>The Experience</span>
              </div>

              <h2
                className="font-serif font-normal leading-[1.04] tracking-[-0.02em] text-balance mb-6"
                style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4rem)' }}
              >
                Paced By Light, Aroma &amp; Presence.
              </h2>

              <p className="text-base text-[#493124] leading-relaxed mb-10 max-w-md">
                Each hour inside the salon carries its own cadence—from crisp morning
                citrus-noted pours to candlelit evening patisserie pairings.
              </p>
            </div>

            <div className="space-y-7 border-t border-[#D9D0C3] pt-8">
              {CHAPTERS.map((chapter) => (
                <div
                  key={chapter.index}
                  className="pb-6 border-b border-[#D9D0C3]/70 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#493124]/70 mb-2">
                    <span className="text-[#C5A77D] font-medium tabular-nums">
                      Chapter {chapter.index}
                    </span>
                    <span className="tabular-nums">{chapter.time}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#241812] mb-2">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-[#493124]/85 leading-relaxed">
                    {chapter.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <MagneticButton
                onClick={onOpenReservation}
                className="px-7 py-4 bg-[#241812] text-[#F4F0E8] text-xs uppercase tracking-[0.2em] hover:bg-[#493124] transition-colors min-h-[48px]"
              >
                Reserve Private Tasting
              </MagneticButton>
            </div>
          </div>

          {/* Right Split Visual Composition */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            <div className="aspect-[4/3] sm:aspect-auto sm:h-full min-h-[340px]">
              <MediaImage
                src={MEDIA.menuPastry}
                alt="Freshly laminated butter croissant and hazelnut praline tartlet on stoneware"
                className="w-full h-full"
                fallbackTitle="Morning Viennoiserie"
              />
            </div>

            <div className="flex flex-col gap-6">
              <div className="aspect-[4/3] flex-1">
                <MediaImage
                  src={MEDIA.menuTea}
                  alt="Whole-leaf oolong tea steeping inside hand-blown glass teapot"
                  className="w-full h-full"
                  fallbackTitle="Artisan Tea Service"
                />
              </div>
              <div className="p-7 bg-[#241812] text-[#F4F0E8]">
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#C5A77D] mb-2">
                  Bespoke Table Service
                </span>
                <p className="font-serif italic text-xl leading-snug text-[#F4F0E8]">
                  &ldquo;Hospitality is not speed—it is the quiet certainty that nothing
                  about your moment was overlooked.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
