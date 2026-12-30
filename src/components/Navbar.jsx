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

  const navItems = [
    { id: 'rooms', label: t.nav.programs },
    { id: 'schedule', label: t.nav.schedule },
    { id: 'coaches', label: t.nav.coaches },
    { id: 'pricing', label: t.nav.pricing },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo with ECG Emblem */}
        <button
          onClick={() => onScrollTo('hero')}
          className={`flex items-center gap-2.5 group cursor-pointer transition-all duration-300 rounded-full ${
            scrolled
              ? 'px-4 py-2 bg-[#120f0d]/85 backdrop-blur-md border border-white/10 shadow-lg'
              : 'px-2 py-1'
          }`}
        >
          <svg
            viewBox="0 0 40 24"
            className="w-8 h-5 text-[#f0421c] transition-transform duration-300 group-hover:scale-110"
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
          <span className="font-display font-black italic text-xl tracking-tight text-white">
            {GYM_CONFIG.brand}
          </span>
        </button>

        {/* Center Floating Pill Nav */}
        <nav className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#120f0d]/80 backdrop-blur-md border border-white/10 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onScrollTo(item.id)}
              className="px-4 py-1.5 rounded-full text-xs font-medium text-[#c5bfb8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Book CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onScrollTo('booking')}
            className="hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-[#f5f2ed] hover:bg-white text-[#11100f] text-xs font-bold transition-transform hover:scale-[1.02] cursor-pointer shadow-lg"
          >
            <span>{t.nav.bookNow}</span>
            <span className="w-6 h-6 rounded-full bg-[#11100f] text-white flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-full bg-[#120f0d]/90 border border-white/15 flex items-center justify-center text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 mx-4 rounded-2xl bg-[#120f0d]/95 backdrop-blur-xl border border-white/15 p-4 flex flex-col gap-2 shadow-2xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setMobileOpen(false);
                onScrollTo(item.id);
              }}
              className="text-left px-4 py-3 rounded-xl text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onScrollTo('booking');
            }}
            className="mt-2 w-full py-3 rounded-xl bg-[#f0421c] text-white text-sm font-bold flex items-center justify-center gap-2"
          >
            <span>{t.nav.bookNow}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
