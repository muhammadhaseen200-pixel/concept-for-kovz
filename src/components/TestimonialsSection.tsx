import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/cafeData';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = SAMPLE_TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex(
      (prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  return (
    <section className="relative bg-[#F4F0E8] text-[#241812] py-24 md:py-32 border-b border-[#D9D0C3]">
      <div className="max-w-[1140px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#D9D0C3]">
          <div className="flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-[#493124]/80">
            <span>07</span>
            <span className="w-10 h-[1px] bg-[#C5A77D]" aria-hidden="true" />
            <span>Guest Impressions</span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#493124]/65">
            Sample editorial impressions — replace with verified guest reviews
          </span>
        </div>

        <div className="py-12 md:py-16">
          <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl lg:text-[42px] leading-[1.28] text-[#241812] font-normal text-balance">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-10 pt-8 border-t border-[#D9D0C3] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="font-serif text-2xl text-[#241812]">
                {current.author}
              </div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#493124]/75 mt-1">
                {current.role} · {current.visitContext}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs tracking-[0.2em] text-[#493124]/70 tabular-nums mr-2">
                0{index + 1} / 0{SAMPLE_TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous guest impression"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#D9D0C3] text-[#241812] hover:bg-[#241812] hover:text-[#F4F0E8] hover:border-[#241812] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next guest impression"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#D9D0C3] text-[#241812] hover:bg-[#241812] hover:text-[#F4F0E8] hover:border-[#241812] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
