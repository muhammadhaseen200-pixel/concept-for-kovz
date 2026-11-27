import { useState } from 'react';
import { COFFEE_CRAFT_STAGES, MEDIA } from '../data/cafeData';
import { CoffeeVessel3D } from './CoffeeVessel3D';
import { MediaImage } from './MediaImage';

export function ArtOfCoffeeSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentStage = COFFEE_CRAFT_STAGES[activeIdx];

  return (
    <section
      id="craft"
      className="relative bg-[#11100F] text-[#F4F0E8] py-24 md:py-32 lg:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F4F0E8]/12">
          <div>
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-[#C5A77D] mb-4">
              <span>02</span>
              <span className="w-10 h-[1px] bg-[#C5A77D]" aria-hidden="true" />
              <span>The Art Of Coffee</span>
            </div>
            <h2
              className="font-serif font-normal leading-[1.04] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.25rem)' }}
            >
              Alchemy In Every Extraction.
            </h2>
          </div>

          <p className="text-sm text-[#D9D0C3]/80 max-w-sm leading-relaxed">
            Move your cursor across the ceramic vessel study to inspect the craft stages
            governing every single-estate pour.
          </p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 lg:pt-16 items-center">
          {/* Left: Interactive 3D Ceramic Study + Stage Switcher */}
          <div className="lg:col-span-6 border border-[#F4F0E8]/12 bg-[#160F0B]">
            <CoffeeVessel3D
              activeStageIndex={activeIdx}
              accentColorHex={currentStage.accentHue}
            />

            {/* Stage Controls */}
            <div className="grid grid-cols-3 border-t border-[#F4F0E8]/12">
              {COFFEE_CRAFT_STAGES.map((stage, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`px-3 sm:px-5 py-4 text-left transition-colors duration-200 border-r last:border-r-0 border-[#F4F0E8]/12 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A77D] ${
                      active
                        ? 'bg-[#241812] text-[#F4F0E8]'
                        : 'bg-[#11100F] text-[#D9D0C3]/70 hover:text-[#F4F0E8] hover:bg-[#191411]'
                    }`}
                  >
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A77D] tabular-nums mb-1">
                      {stage.index}
                    </span>
                    <span className="block text-xs sm:text-sm font-medium truncate">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Details + Macro Photography */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C5A77D]">
                {currentStage.subtitle}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#F4F0E8] font-normal">
                {currentStage.title}
              </h3>
              <p className="text-[#D9D0C3] text-base leading-relaxed max-w-xl">
                {currentStage.description}
              </p>
            </div>

            {/* Tabular Telemetry Strip */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-[#F4F0E8]/15">
              {currentStage.metrics.map((m) => (
                <div key={m.label}>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#D9D0C3]/65 mb-1">
                    {m.label}
                  </span>
                  <span className="font-serif text-xl sm:text-2xl text-[#C5A77D] tabular-nums">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Macro Close-up Photography */}
            <div className="grid grid-cols-12 gap-5 items-end">
              <div className="col-span-8 aspect-[4/3]">
                <MediaImage
                  src={MEDIA.artEspresso}
                  alt="Macro view of rich espresso extraction from brass portafilter"
                  className="w-full h-full"
                  fallbackTitle="93°C Espresso Extraction"
                />
              </div>
              <div className="col-span-4 space-y-2 pb-1">
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A77D]">
                  Calibration
                </span>
                <p className="text-xs text-[#D9D0C3]/80 leading-relaxed">
                  Dialed every morning at 06:30 to match ambient barometric humidity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
