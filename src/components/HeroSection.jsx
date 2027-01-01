import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

export default function HeroSection({ introDone, t, onScrollTo }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const wordmarkRef = useRef(null);
  const athleteRef = useRef(null);
  const copyRef = useRef(null);

  // Entry choreography synchronized with HeartbeatLoader split reveal
  useEffect(() => {
    if (!introDone) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { y: 65, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.95, ease: 'power3.out' }
      );
      gsap.fromTo(
        athleteRef.current,
        { y: 38, scale: 1.05, opacity: 0.7 },
        { y: 0, scale: 1, opacity: 1, duration: 1.05, ease: 'power3.out' }
      );
      gsap.fromTo(
        copyRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.25, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone]);

  // Interactive cursor depth parallax (pointer devices)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(pointer: coarse)').matches) return;

    const bgX = gsap.quickTo(bgRef.current, 'x', { duration: 0.7, ease: 'power3.out' });
    const bgY = gsap.quickTo(bgRef.current, 'y', { duration: 0.7, ease: 'power3.out' });

    const textX = gsap.quickTo(wordmarkRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
    const textY = gsap.quickTo(wordmarkRef.current, 'y', { duration: 0.65, ease: 'power3.out' });

    const athX = gsap.quickTo(athleteRef.current, 'x', { duration: 0.55, ease: 'power3.out' });
    const athY = gsap.quickTo(athleteRef.current, 'y', { duration: 0.55, ease: 'power3.out' });
    const athRotY = gsap.quickTo(athleteRef.current, 'rotationY', { duration: 0.6, ease: 'power3.out' });

    const onPointerMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      bgX(-nx * 18);
      bgY(-ny * 12);

      textX(-nx * 34);
      textY(-ny * 18);

      athX(nx * 22);
      athY(ny * 12);
      athRotY(nx * 5);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#080706] flex flex-col justify-end pb-16 sm:pb-14 lg:pb-16 pt-20 sm:pt-24"
      style={{ perspective: '1200px' }}
    >
      {/* Layer 1: Dark Industrial Gym Background */}
      <div ref={bgRef} className="absolute -inset-6 z-0 pointer-events-none">
        <img
          src="./images/hero-bg.jpg"
          alt="SPIDY Gym strength floor"
          className="w-full h-full object-cover object-center opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/85 via-[#080706]/35 to-[#080706]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#080706_88%)]" />
      </div>

      {/* Layer 2: Giant SPIDY Typography behind the athlete */}
      <div
        ref={wordmarkRef}
        className="absolute inset-x-0 top-[10%] sm:top-[21%] md:top-[20%] lg:top-[10%] z-10 flex justify-center items-center pointer-events-none select-none px-2"
      >
        {/* Tablet, Laptop & Desktop single-line wide italic wordmark */}
        <h1 className="hidden sm:block font-display font-black italic uppercase text-[#f5f2ed] tracking-[-0.05em] leading-[0.82] text-[clamp(6.5rem,21vw,18rem)] lg:text-[clamp(7.5rem,19vw,19rem)] drop-shadow-[0_18px_50px_rgba(0,0,0,0.8)]">
          SPIDY
        </h1>
        {/* Phone stacked 2-line wordmark */}
        <h1 className="sm:hidden font-display font-black italic uppercase text-[#f5f2ed] tracking-[-0.05em] leading-[0.82] text-[clamp(4.8rem,29vw,7.5rem)] text-center drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]">
          SPI
          <br />
          DY
        </h1>
      </div>

      {/* Layer 3: Foreground Athlete Cutout overlapping IN FRONT of SPIDY across phone, tablet, laptop & desktop */}
      <div
        ref={athleteRef}
        className="absolute inset-x-0 top-[27%] bottom-[23%] sm:top-[25%] sm:bottom-[16%] lg:top-[13%] lg:bottom-0 z-20 flex items-end sm:items-center lg:items-end justify-center pointer-events-none select-none"
      >
        <img
          src="./images/hero-athlete.png"
          alt="Athlete holding Olympic barbell"
          className="w-[140vw] max-w-none sm:w-[118vw] md:w-[112vw] lg:w-auto lg:max-w-[90vw] lg:h-[88%] xl:h-[92%] max-h-full object-contain object-bottom sm:object-center lg:object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.95)]"
        />
        {/* Smooth floor vignette blend into #080706 */}
        <div className="absolute inset-x-0 -bottom-10 sm:-bottom-8 lg:bottom-0 h-36 sm:h-44 lg:h-48 bg-gradient-to-t from-[#080706] via-[#080706]/85 to-transparent" />
      </div>

      {/* Layer 4: Bottom-left Editorial Hook + CTA */}
      <div
        ref={copyRef}
        className="relative z-30 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8 flex flex-col items-start pr-24 sm:pr-8"
      >
        <h2 className="text-[1.45rem] sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
          {t.hero.headline}
        </h2>
        <p className="mt-1.5 text-xs sm:text-base text-[#b8b1a9]">
          {t.hero.sublinePre}{' '}
          <span className="text-[#f0421c] font-bold">{t.hero.sublineHighlight}</span>{' '}
          {t.hero.sublinePost}
        </p>

        <button
          onClick={() => onScrollTo('booking')}
          className="mt-4 sm:mt-5 group inline-flex items-center gap-2.5 sm:gap-3 pl-4 sm:pl-5 pr-2 py-2 sm:py-2.5 min-h-[44px] rounded-full bg-[#f0421c] hover:bg-[#ff532c] text-white text-xs sm:text-sm font-bold shadow-[0_12px_36px_rgba(240,66,28,0.4)] transition-all duration-300 hover:scale-[1.03] cursor-pointer"
        >
          <span>{t.hero.cta}</span>
          <span className="w-7 h-7 rounded-full bg-[#080706] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
}
