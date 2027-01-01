import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { GYM_CONFIG } from '../data/gymData';

export default function HeartbeatLoader({ onComplete, t }) {
  const containerRef = useRef(null);
  const topCurtainRef = useRef(null);
  const bottomCurtainRef = useRef(null);
  const pathRef = useRef(null);
  const glowPathRef = useRef(null);
  const seamLineRef = useRef(null);
  const metaRef = useRef(null);
  const [bpm, setBpm] = useState(58);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const path = pathRef.current;
    const glowPath = glowPathRef.current;
    if (!path || !glowPath) return;

    const length = path.getTotalLength();
    gsap.set([path, glowPath], {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    // Lock scroll while preloader runs
    document.body.style.overflow = 'hidden';

    const bpmObj = { val: 58 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = '';
        setDone(true);
        onComplete?.();
      },
    });

    // 1. Draw ECG pulse trace across screen while BPM rises to 72
    tl.to([path, glowPath], {
      strokeDashoffset: 0,
      duration: 1.55,
      ease: 'power2.inOut',
    })
      .to(
        bpmObj,
        {
          val: 72,
          duration: 1.4,
          ease: 'power1.out',
          onUpdate: () => setBpm(Math.round(bpmObj.val)),
        },
        0
      )
      // 2. Climax flash on the ECG line before split
      .to(glowPath, {
        opacity: 1,
        strokeWidth: 5,
        duration: 0.16,
        ease: 'power2.out',
      })
      .to(seamLineRef.current, {
        scaleX: 1,
        opacity: 1,
        duration: 0.2,
        ease: 'power3.out',
      }, '-=0.12')
      // 3. Fade out metadata & ECG stroke right as curtains part
      .to([metaRef.current, path, glowPath], {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
      }, '+=0.06')
      // 4. Split top and bottom curtains apart along the heartbeat centerline
      .to(
        topCurtainRef.current,
        {
          yPercent: -102,
          duration: 0.85,
          ease: 'power4.inOut',
        },
        '-=0.1'
      )
      .to(
        bottomCurtainRef.current,
        {
          yPercent: 102,
          duration: 0.85,
          ease: 'power4.inOut',
        },
        '<'
      );

    return () => {
      document.body.style.overflow = '';
      tl.kill();
    };
  }, [onComplete]);

  if (done) return null;

  // Crisp ECG waveform SVG path spanning 1200x160 viewBox
  const ecgD =
    'M 0 80 L 210 80 L 235 74 L 250 80 L 270 80 L 282 95 L 302 28 L 320 112 L 336 66 L 352 80 L 385 80 L 408 72 L 428 80 L 555 80 L 578 74 L 594 80 L 610 80 L 624 98 L 644 22 L 664 118 L 680 62 L 696 80 L 732 80 L 758 70 L 780 80 L 895 80 L 915 74 L 930 80 L 946 80 L 960 105 L 982 10 L 1004 134 L 1024 52 L 1044 80 L 1085 72 L 1110 80 L 1200 80';

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] pointer-events-auto select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Top Split Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#080706] border-b border-[#f0421c]/20 flex items-end justify-center"
      />

      {/* Bottom Split Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#080706] border-t border-[#f0421c]/20 flex items-start justify-center"
      />

      {/* Center glowing seam line during split */}
      <div
        ref={seamLineRef}
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#f0421c] to-transparent opacity-0 scale-x-0 origin-center shadow-[0_0_24px_rgba(240,66,28,0.95)]"
      />

      {/* Center ECG SVG trace */}
      <div className="absolute inset-0 flex items-center justify-center px-4 md:px-12 pointer-events-none">
        <svg
          viewBox="0 0 1200 160"
          className="w-full max-w-6xl h-28 md:h-40 overflow-visible"
          preserveAspectRatio="none"
        >
          {/* Faint baseline grid */}
          <line x1="0" y1="80" x2="1200" y2="80" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          {/* Ambient glow layer */}
          <path
            ref={glowPathRef}
            d={ecgD}
            fill="none"
            stroke="#ff5a36"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.55"
            style={{ filter: 'blur(4px)' }}
          />
          {/* Razor crisp ECG line */}
          <path
            ref={pathRef}
            d={ecgD}
            fill="none"
            stroke="#f0421c"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Loader Corner Metadata */}
      <div
        ref={metaRef}
        className="absolute inset-x-0 bottom-4 sm:bottom-6 px-4 sm:px-6 md:px-10 pb-[env(safe-area-inset-bottom)] flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono-tech tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#8f8881]"
      >
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#f0421c] animate-ping shrink-0" />
          <span className="sm:hidden truncate">{GYM_CONFIG.brand} GYM</span>
          <span className="hidden sm:inline truncate">{GYM_CONFIG.locationShort}</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 text-white/90 shrink-0">
          <span className="text-[#8f8881] hidden sm:inline">{t.loader.status}</span>
          <span className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#f0421c]" />
            <span className="tabular-nums font-bold">{String(bpm).padStart(3, '0')} {t.loader.bpmUnit}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
