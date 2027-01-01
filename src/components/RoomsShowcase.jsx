import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ROOMS_DATA } from '../data/gymData';

gsap.registerPlugin(ScrollTrigger);

export default function RoomsShowcase({ t }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(900, track.scrollWidth - window.innerWidth + 240)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="rooms"
      ref={sectionRef}
      className="relative bg-[#080706] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Desktop Pinned Horizontal Track / Mobile+Tablet Vertical+Horizontal Swipe */}
      <div
        ref={trackRef}
        className="lg:min-h-screen flex flex-col lg:flex-row lg:items-center gap-8 sm:gap-10 lg:gap-12 px-5 sm:px-6 lg:px-14 py-16 sm:py-20 lg:py-16 will-change-transform"
      >
        {/* Left Title Block */}
        <div className="lg:w-[36vw] xl:w-[32vw] shrink-0 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2.5 mb-4 sm:mb-5 text-xs font-mono-tech tracking-widest uppercase text-[#a8a199]">
            <span className="w-5 h-[2px] bg-[#f0421c]" />
            <span>{t.rooms.eyebrow}</span>
          </div>

          <h2 className="font-display font-black uppercase text-4xl sm:text-5xl xl:text-[3.75rem] leading-[0.94] tracking-tight text-white">
            {t.rooms.titleLine1}
            <br />
            {t.rooms.titleLine2}
            <br />
            <span className="text-[#f0421c]">{t.rooms.titleLine3}</span>
            <br />
            {t.rooms.titleLine4}
          </h2>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#9b948c] max-w-sm leading-relaxed">
            {t.rooms.desc}
          </p>

          <div className="mt-6 sm:mt-8 inline-flex items-center gap-2 text-[11px] font-mono-tech tracking-[0.22em] text-[#8f8881] uppercase">
            <span className="lg:hidden">SWIPE CARDS →</span>
            <span className="hidden lg:inline">{t.rooms.scrollHint}</span>
          </div>
        </div>

        {/* 4 Room Cards Horizontal Strip */}
        <div className="flex gap-4 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 shrink-0 no-scrollbar">
          {ROOMS_DATA.map((room) => (
            <article
              key={room.id}
              className="group relative w-[84vw] sm:w-[340px] md:w-[360px] lg:w-[380px] xl:w-[430px] h-[410px] sm:h-[450px] xl:h-[510px] shrink-0 snap-start rounded-3xl overflow-hidden bg-[#120f0d] border border-white/10 hover:border-[#f0421c]/60 transition-colors duration-500 shadow-2xl"
            >
              <img
                src={room.image}
                alt={room.title}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080706] via-[#080706]/35 to-[#080706]/40" />
              <div className="absolute inset-0 bg-[#f0421c]/[0.05] mix-blend-color pointer-events-none" />

              {/* Top-right faint outline index */}
              <span
                className="absolute top-5 right-6 font-display font-black text-6xl sm:text-7xl leading-none select-none pointer-events-none transition-transform duration-500 group-hover:-translate-y-1"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(255,255,255,0.2)',
                }}
              >
                {room.num}
              </span>

              {/* Card Copy Bottom */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex flex-col">
                <h3 className="font-display font-black uppercase text-2xl sm:text-3xl tracking-tight text-white">
                  {room.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#cfc9c2] leading-relaxed">
                  {room.desc}
                </p>
                <div className="mt-4 pt-3.5 border-t border-white/10 text-[10px] font-mono-tech tracking-[0.16em] uppercase text-[#f0421c]">
                  {room.specs}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
