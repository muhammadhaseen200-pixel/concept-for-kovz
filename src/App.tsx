/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CafeContactConfig,
  DEFAULT_CONTACT_CONFIG,
} from './data/cafeData';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ArtOfCoffeeSection } from './components/ArtOfCoffeeSection';
import { MenuSection } from './components/MenuSection';
import { SpaceSection } from './components/SpaceSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';
import { ContactModal } from './components/ContactModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationNote, setReservationNote] = useState('');
  const [contactOpen, setContactOpen] = useState(false);
  const [contactConfig, setContactConfig] = useState<CafeContactConfig>(
    DEFAULT_CONTACT_CONFIG
  );

  const lenisRef = useRef<Lenis | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  // Initialize Lenis smooth scrolling + GSAP ScrollTrigger sync
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll progress hairline & active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(window.scrollY / docHeight);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const sectionMap: Record<string, string> = {
      hero: 'hero',
      story: 'story',
      craft: 'story',
      menu: 'menu',
      space: 'experience',
      experience: 'experience',
      gallery: 'gallery',
      contact: 'contact',
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const mapped = sectionMap[entry.target.id];
            if (mapped) setActiveSection(mapped);
          }
        });
      },
      {
        rootMargin: '-38% 0px -45% 0px',
        threshold: 0.01,
      }
    );

    Object.keys(sectionMap).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const openReservationWithNote = useCallback((note = '') => {
    setReservationNote(note);
    setReservationOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F0E8] text-[#241812] selection:bg-[#C5A77D] selection:text-[#11100F]">
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
      <CustomCursor />

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={scrollToSection}
        onOpenReservation={() => openReservationWithNote('')}
      />

      <main>
        <HeroSection
          ready={preloaderDone}
          onExploreExperience={() => scrollToSection('experience')}
          onDiscoverMenu={() => scrollToSection('menu')}
        />

        <PhilosophySection />

        <ArtOfCoffeeSection />

        <MenuSection
          onReserveForItem={(itemName) =>
            openReservationWithNote(`Interested in tasting: ${itemName}`)
          }
        />

        <SpaceSection />

        <ExperienceSection
          onOpenReservation={() =>
            openReservationWithNote('Private Tasting Experience')
          }
        />

        <GallerySection />

        <TestimonialsSection />

        <LocationContactSection
          contact={contactConfig}
          onUpdateContact={setContactConfig}
          onOpenContactModal={() => setContactOpen(true)}
          onOpenReservation={() => openReservationWithNote('')}
        />

        <FinalCtaSection
          onOpenReservation={() => openReservationWithNote('')}
          onScrollToMenu={() => scrollToSection('menu')}
        />
      </main>

      <Footer
        contact={contactConfig}
        onNavigate={scrollToSection}
        onOpenReservation={() => openReservationWithNote('')}
      />

      <ReservationModal
        open={reservationOpen}
        preselectedNote={reservationNote}
        onClose={() => setReservationOpen(false)}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
