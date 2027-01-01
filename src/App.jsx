import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { UI_TEXT } from './i18n/translations';
import { GYM_CONFIG } from './data/gymData';
import HeartbeatLoader from './components/HeartbeatLoader';
import Pulse3DCanvas from './components/Pulse3DCanvas';
import Navbar from './components/Navbar';
import LiveBpmPill from './components/LiveBpmPill';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import RoomsShowcase from './components/RoomsShowcase';
import BlueprintSection from './components/BlueprintSection';
import PerformanceLabSection from './components/PerformanceLabSection';
import ScheduleSection from './components/ScheduleSection';
import CoachesSection from './components/CoachesSection';
import PricingSection from './components/PricingSection';
import FaqAndBookingSection from './components/FaqAndBookingSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [bookingDraft, setBookingDraft] = useState(null);
  const lenisRef = useRef(null);

  const t = UI_TEXT;

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const updateLenis = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleApplyDraft = useCallback(
    (draft) => {
      setBookingDraft(draft);
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  const handleBookClass = useCallback(
    ({ className, dayText, time, category }) => {
      const mappedGoal =
        category === 'Boxing'
          ? 'Learn to box'
          : category === 'Conditioning'
            ? 'Lose fat'
            : category === 'Recovery'
              ? 'Get fit & strong'
              : 'Build muscle';
      setBookingDraft({
        goal: mappedGoal,
        message: `Hi ${GYM_CONFIG.brand}, I would like to book ${className} on ${dayText} at ${time}.`,
      });
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  const handleSelectPricingPlan = useCallback(
    (planLabel) => {
      setBookingDraft({
        goal: 'Build muscle',
        message: `Hi ${GYM_CONFIG.brand}, I am interested in the ${planLabel} membership and want to start with my free first session.`,
      });
      scrollToSection('booking');
    },
    [scrollToSection]
  );

  return (
    <div className="relative min-h-screen bg-[#080706] text-[#f5f2ed] selection:bg-[#f0421c] selection:text-white">
      {/* 01 Heartbeat Intro Split Loader */}
      <HeartbeatLoader onComplete={() => setIntroDone(true)} t={t} />

      {/* 02 & 03 Real-Time Three.js WebGL 3D Gym Props (Cursor + Scroll Interactive) */}
      <Pulse3DCanvas />

      {/* Fixed Navigation */}
      <Navbar t={t} onScrollTo={scrollToSection} />

      {/* Sticky Live Heart-Rate Monitor & Quick WhatsApp Bubble */}
      <LiveBpmPill t={t} onScrollTo={scrollToSection} />

      <main>
        {/* 01 Interactive Hero */}
        <HeroSection introDone={introDone} t={t} onScrollTo={scrollToSection} />

        {/* 02 Scroll-Scrubbed Manifesto + 3D Scroll Showcase */}
        <StorySection t={t} />

        {/* 03 Pinned Horizontal 4 Rooms Showcase */}
        <RoomsShowcase t={t} />

        {/* 03A Interactive 90-Day Training Blueprint & Weekly Split */}
        <BlueprintSection onSelectPhase={handleApplyDraft} />

        {/* 03B Interactive Performance Lab (HR Zones, Calories & Macros, 1RM Strength) */}
        <PerformanceLabSection onApplyTargets={handleApplyDraft} />

        {/* 04 Live Class Schedule (Cream Contrast Band) */}
        <ScheduleSection t={t} onBookClass={handleBookClass} />

        {/* 05 Interactive Coach Hover Cards */}
        <CoachesSection t={t} />

        {/* 06 Membership Plans: Monthly ₹1,999 | Yearly ₹8,999 | Pro ₹12,999 */}
        <PricingSection t={t} onSelectPlan={handleSelectPricingPlan} />

        {/* 07 FAQ Accordion + 08 One-Tap WhatsApp Booking & Live Guest Pass */}
        <FaqAndBookingSection t={t} bookingDraft={bookingDraft} />
      </main>

      <footer className="bg-[#080706] border-t border-white/[0.06] pt-8 pb-24 sm:pb-14 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8f8881]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#f0421c]" />
            <span className="font-display font-black italic text-white">{GYM_CONFIG.brand}</span>
            <span>·</span>
            <span>{t.footer.copy}</span>
          </div>
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#68625c]">
            GSAP · THREE.JS WEBGL · LENIS
          </div>
        </div>
      </footer>
    </div>
  );
}
