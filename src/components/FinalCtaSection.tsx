import { MEDIA } from '../data/cafeData';
import { MagneticButton } from './MagneticButton';
import { MediaImage } from './MediaImage';

interface FinalCtaSectionProps {
  onOpenReservation: () => void;
  onScrollToMenu: () => void;
}

export function FinalCtaSection({
  onOpenReservation,
  onScrollToMenu,
}: FinalCtaSectionProps) {
  return (
    <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-[#11100F] text-[#F4F0E8]">
      <div className="absolute inset-0">
        <MediaImage
          src={MEDIA.finalTwilight}
          alt="Twilight ambiance inside Kovz Concept with warm brass lamp and stoneware espresso cup"
          className="w-full h-full"
          fallbackTitle="Evening Sanctuary"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#11100F]/75 via-[#11100F]/55 to-[#11100F]"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center py-24">
        <span className="block text-xs uppercase tracking-[0.32em] text-[#C5A77D] mb-6">
          Private Salon · Morning &amp; Twilight Service
        </span>

        <h2
          className="font-serif font-normal text-[#F4F0E8] leading-[1.02] tracking-[-0.02em] text-balance"
          style={{ fontSize: 'clamp(2.75rem, 6vw, 5.5rem)' }}
        >
          Your Next Favourite Moment Awaits.
        </h2>

        <p className="mt-6 text-base md:text-lg text-[#D9D0C3] max-w-xl mx-auto leading-relaxed font-light">
          Step away from the rush of the avenue into an atmosphere composed for slow pours,
          quiet conversation, and enduring taste.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            onClick={onOpenReservation}
            className="px-8 py-4 bg-[#C5A77D] text-[#11100F] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#F4F0E8] transition-colors min-h-[48px]"
          >
            Reserve Your Table
          </MagneticButton>
          <MagneticButton
            onClick={onScrollToMenu}
            className="px-8 py-4 border border-[#F4F0E8]/45 text-[#F4F0E8] text-xs uppercase tracking-[0.22em] hover:border-[#C5A77D] hover:text-[#C5A77D] transition-colors min-h-[48px]"
          >
            View Seasonal Menu
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
