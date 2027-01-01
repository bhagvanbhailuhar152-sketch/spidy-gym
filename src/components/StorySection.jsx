import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection({ t }) {
  const sectionRef = useRef(null);
  const wordsWrapRef = useRef(null);
  const underlineRef = useRef(null);
  const floatingCardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = wordsWrapRef.current?.querySelectorAll('.story-word');
      if (words && words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'center 52%',
              scrub: 0.5,
            },
          }
        );
      }

      if (underlineRef.current) {
        gsap.fromTo(
          underlineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: underlineRef.current,
              start: 'top 82%',
              end: 'top 58%',
              scrub: 0.5,
            },
          }
        );
      }

      if (floatingCardRef.current) {
        gsap.fromTo(
          floatingCardRef.current,
          { y: 55, opacity: 0.3 },
          {
            y: -35,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [t]);

  const wordsBefore = t.story.p1.split(' ');
  const wordsHighlight = t.story.highlight.split(' ');
  const wordsAfter = t.story.p2.split(' ');

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative z-20 py-20 sm:py-28 lg:py-36 px-5 sm:px-8 bg-[#080706] overflow-hidden"
    >
      {/* Wide desktop floating left quote micro-card (only on >= 1440px so laptops never overlap) */}
      <div
        ref={floatingCardRef}
        className="hidden min-[1440px]:block absolute left-8 top-1/2 -translate-y-1/2 w-56 p-4 rounded-2xl bg-[#120f0d]/90 backdrop-blur-md border border-white/10 shadow-2xl"
      >
        <div className="flex items-center gap-2 mb-2.5">
          <span className="w-2 h-2 rounded-full bg-[#f0421c]" />
          <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#8f8881]">
            {t.story.floatingAuthor}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-[#d9d2cb]">
          “{t.story.floatingQuote}”
        </p>
        <p className="mt-2.5 text-[10px] font-mono-tech text-[#8f8881]">
          {t.story.floatingMeta}
        </p>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2.5 mb-6 sm:mb-8 text-xs font-mono-tech tracking-widest uppercase text-[#a8a199]">
          <span className="w-5 h-[2px] bg-[#f0421c]" />
          <span>{t.story.eyebrow}</span>
        </div>

        {/* Scroll-scrubbed Manifesto */}
        <p
          ref={wordsWrapRef}
          className="text-[1.45rem] sm:text-3xl md:text-4xl lg:text-[2.65rem] font-bold leading-[1.28] sm:leading-[1.24] tracking-tight text-white"
        >
          {wordsBefore.map((word, idx) => (
            <span key={`b-${idx}`} className="story-word inline-block mr-[0.26em]">
              {word}
            </span>
          ))}
          <span className="relative inline-block mr-[0.26em] text-[#f0421c]">
            {wordsHighlight.map((word, idx) => (
              <span
                key={`h-${idx}`}
                className={`story-word inline-block ${idx < wordsHighlight.length - 1 ? 'mr-[0.26em]' : ''}`}
              >
                {word}
              </span>
            ))}
            <span
              ref={underlineRef}
              className="absolute left-0 right-0 -bottom-1 h-[3px] bg-[#f0421c] origin-left rounded-full"
            />
          </span>
          {wordsAfter.map((word, idx) => (
            <span key={`a-${idx}`} className="story-word inline-block mr-[0.26em]">
              {word}
            </span>
          ))}
        </p>

        <p className="mt-8 sm:mt-10 text-xs sm:text-sm font-medium text-[#8f8881]">
          {t.story.footnote}
        </p>

        {/* Responsive inline member card for phone, tablet & laptop (< 1440px) */}
        <div className="min-[1440px]:hidden mt-10 max-w-md mx-auto p-4 sm:p-5 rounded-2xl bg-[#120f0d]/90 border border-white/10 text-left shadow-xl">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f0421c]" />
              <span className="text-[10px] font-mono-tech uppercase tracking-widest text-white">
                {t.story.floatingAuthor}
              </span>
            </div>
            <span className="text-[10px] font-mono-tech text-[#8f8881]">
              {t.story.floatingMeta}
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#d9d2cb]">
            “{t.story.floatingQuote}”
          </p>
        </div>
      </div>
    </section>
  );
}
