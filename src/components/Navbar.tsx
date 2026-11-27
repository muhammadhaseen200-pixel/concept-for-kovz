import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'experience', label: 'Experience' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  onNavigate: (id: string) => void;
  onOpenReservation: () => void;
}

export function Navbar({
  activeSection,
  scrollProgress,
  onNavigate,
  onOpenReservation,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'bg-[#11100F]/92 backdrop-blur-md border-b border-[#C5A77D]/20 py-3.5'
            : 'bg-gradient-to-b from-[#11100F]/65 to-transparent py-5 lg:py-6'
        }`}
      >
        {/* Hairline scroll progress bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[1.5px] bg-[#C5A77D] transition-all duration-150"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />

        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-[#F4F0E8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A77D]"
          >
            KOVZ CONCEPT
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  data-active={isActive}
                  className={`nav-link-underline text-xs uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A77D] ${
                    isActive
                      ? 'text-[#C5A77D]'
                      : 'text-[#F4F0E8]/85 hover:text-[#F4F0E8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <MagneticButton
              onClick={onOpenReservation}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-medium border border-[#C5A77D]/70 text-[#F4F0E8] hover:bg-[#C5A77D] hover:text-[#11100F] transition-colors duration-300 whitespace-nowrap shrink-0"
            >
              Reserve
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4F0E8] border border-[#F4F0E8]/25 hover:border-[#C5A77D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A77D]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 lg:hidden bg-[#11100F] text-[#F4F0E8] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between px-8 pt-28 pb-12 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className={`group flex items-baseline justify-between py-2 border-b border-[#F4F0E8]/10 transition-colors ${
                activeSection === item.id
                  ? 'text-[#C5A77D]'
                  : 'text-[#F4F0E8] hover:text-[#C5A77D]'
              }`}
            >
              <span className="font-serif text-3xl sm:text-4xl font-normal">
                {item.label}
              </span>
              <span className="text-xs tracking-[0.2em] text-[#C5A77D]/70 tabular-nums">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-6 pt-8 border-t border-[#F4F0E8]/15">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenReservation();
            }}
            className="w-full py-4 bg-[#C5A77D] text-[#11100F] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#F4F0E8] transition-colors min-h-[48px]"
          >
            Reserve a Table
          </button>
          <p className="text-xs text-[#D9D0C3]/70 tracking-wide">
            Specialty Coffee · Artisan Patisserie · Architectural Salon
          </p>
        </div>
      </div>
    </>
  );
}
