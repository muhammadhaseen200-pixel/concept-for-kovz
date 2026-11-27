import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(() => {
          onComplete();
        }, 550);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#11100F] text-[#F4F0E8] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <span className="text-[11px] uppercase tracking-[0.42em] text-[#C5A77D] font-sans">
          Specialty Coffee &amp; Salon
        </span>
        <div className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-[0.14em] font-normal text-[#F4F0E8]">
          MAISON SÉVRE
        </div>
        <div className="w-48 h-[1px] bg-[#F4F0E8]/15 relative overflow-hidden mt-2">
          <div
            className="absolute inset-y-0 left-0 bg-[#C5A77D] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
