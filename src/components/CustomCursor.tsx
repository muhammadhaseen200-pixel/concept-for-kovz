import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'view'>('default');
  const [visible, setVisible] = useState(false);

  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (
        target?.closest('a, button, [role="button"], input, select, textarea')
      ) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const handleEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[90] pointer-events-none rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out flex items-center justify-center ${
          !visible ? 'opacity-0' : 'opacity-100'
        } ${
          cursorMode === 'view'
            ? 'w-16 h-16 border-[#C5A77D] bg-[#11100F]/80 text-[#F4F0E8]'
            : cursorMode === 'pointer'
            ? 'w-10 h-10 border-[#C5A77D]/80 bg-[#C5A77D]/10'
            : 'w-7 h-7 border-[#C5A77D]/50 bg-transparent'
        }`}
      >
        {cursorMode === 'view' && (
          <span className="text-[9px] uppercase tracking-[0.22em] font-medium">
            View
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[90] pointer-events-none w-1.5 h-1.5 rounded-full bg-[#C5A77D] transition-opacity duration-200 ${
          !visible || cursorMode === 'view' ? 'opacity-0' : 'opacity-90'
        }`}
      />
    </>
  );
}
