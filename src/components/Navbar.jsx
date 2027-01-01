import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { GYM_CONFIG } from '../data/gymData';

export default function Navbar({ t, onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { id: 'rooms', label: t.nav.programs },
    { id: 'lab', label: t.nav.lab },
    { id: 'schedule', label: t.nav.schedule },
    { id: 'coaches', label: t.nav.coaches },
    { id: 'pricing', label: t.nav.pricing },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5 sm:py-3' : 'py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Logo with ECG Emblem */}
        <button
          onClick={() => {
            setMobileOpen(false);
            onScrollTo('hero');
          }}
          className={`flex items-center gap-2 sm:gap-2.5 group cursor-pointer transition-all duration-300 rounded-full ${
            scrolled
              ? 'px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#120f0d]/85 backdrop-blur-md border border-white/10 shadow-lg'
              : 'px-2 py-1'
          }`}
        >
          <svg
            viewBox="0 0 40 24"
            className="w-7 h-4 sm:w-8 sm:h-5 text-[#f0421c] transition-transform duration-300 group-hover:scale-110"
            fill="none"
          >
            <path
              d="M1 12H10L13 5L18 20L23 3L27 15L30 12H39"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display font-black italic text-lg sm:text-xl tracking-tight text-white">
            {GYM_CONFIG.brand}
          </span>
        </button>

        {/* Center Floating Pill Nav (Tablet & Desktop) */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1 px-1.5 lg:px-2 py-1.5 rounded-full bg-[#120f0d]/85 backdrop-blur-md border border-white/10 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onScrollTo(item.id)}
              className="px-3 lg:px-4 py-1.5 rounded-full text-xs font-medium text-[#c5bfb8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Book CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setMobileOpen(false);
              onScrollTo('booking');
            }}
            className="hidden sm:inline-flex items-center gap-2 lg:gap-2.5 pl-3.5 lg:pl-4 pr-1.5 py-1.5 rounded-full bg-[#f5f2ed] hover:bg-white text-[#11100f] text-xs font-bold transition-transform hover:scale-[1.02] cursor-pointer shadow-lg"
          >
            <span>{t.nav.bookNow}</span>
            <span className="w-6 h-6 rounded-full bg-[#11100f] text-white flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 rounded-full bg-[#120f0d]/90 backdrop-blur-md border border-white/15 flex items-center justify-center text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 mx-4 rounded-2xl bg-[#120f0d]/95 backdrop-blur-2xl border border-white/15 p-4 flex flex-col gap-1.5 shadow-2xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setMobileOpen(false);
                onScrollTo(item.id);
              }}
              className="text-left px-4 py-3.5 min-h-[48px] rounded-xl text-sm font-semibold text-white hover:bg-white/10 active:bg-white/15 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onScrollTo('booking');
            }}
            className="mt-2 w-full min-h-[48px] py-3 rounded-xl bg-[#f0421c] active:bg-[#d93614] text-white text-sm font-bold flex items-center justify-center gap-2"
          >
            <span>{t.nav.bookNow}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
