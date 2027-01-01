import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { GYM_CONFIG } from '../data/gymData';

export default function LiveBpmPill({ t, onScrollTo }) {
  const [bpm, setBpm] = useState(72);
  const [showWhatsapp, setShowWhatsapp] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowWhatsapp(window.scrollY > window.innerHeight * 0.45);
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));

      // BPM curve matching the video sections:
      // Hero (72) -> Story (84) -> Rooms (98) -> Quiz (109) -> Schedule (116) -> Coaches (132) -> Stats (142) -> Pricing/Booking cooldown (88 -> 76)
      let nextBpm = 72;
      if (progress < 0.72) {
        nextBpm = Math.round(72 + (progress / 0.72) * 70); // climbs 72 -> 142 BPM
      } else {
        nextBpm = Math.round(142 - ((progress - 0.72) / 0.28) * 64); // cools down 142 -> 78 BPM at recovery/booking
      }
      setBpm(nextBpm);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Bottom-left Floating Quick WhatsApp Action (appears cleanly after scrolling past Hero CTA) */}
      <button
        onClick={() => onScrollTo('booking')}
        aria-label="Quick WhatsApp booking"
        style={{ bottom: 'max(1.1rem, env(safe-area-inset-bottom))' }}
        className={`fixed left-4 sm:left-6 z-40 w-11 h-11 rounded-full bg-[#f0421c] hover:bg-[#ff522b] text-white shadow-[0_8px_28px_rgba(240,66,28,0.45)] flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer ${
          showWhatsapp ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
        }`}
      >
        <MessageCircle className="w-5 h-5 fill-current" />
      </button>

      {/* Bottom-right Live Heart Rate & Floor Counter Pill */}
      <div
        style={{ bottom: 'max(1.1rem, env(safe-area-inset-bottom))' }}
        className="fixed right-4 sm:right-6 z-40 inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-2 rounded-full bg-[#120f0d]/90 backdrop-blur-md border border-white/15 shadow-2xl text-[11px] font-mono-tech select-none"
      >
        <svg viewBox="0 0 28 16" className="w-5 h-3.5 text-[#f0421c] animate-heartbeat" fill="none">
          <path
            d="M1 8H7L9.5 3L13 14L16.5 2L19 10L21 8H27"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-bold text-white tabular-nums">{bpm} <span className="text-[#8f8881] font-normal">BPM</span></span>
        <span className="hidden sm:inline text-white/20">·</span>
        <span className="hidden sm:inline text-[#a8a199]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 align-middle" />
          {GYM_CONFIG.liveTrainingBase} {t.hero.trainingNow}
        </span>
      </div>
    </>
  );
}
