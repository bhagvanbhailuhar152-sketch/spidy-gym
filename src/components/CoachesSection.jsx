import { COACHES_DATA } from '../data/gymData';

export default function CoachesSection({ t }) {
  return (
    <section id="coaches" className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#080706]">
      <div className="max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2.5 mb-5 text-xs font-mono-tech tracking-widest uppercase text-[#a8a199]">
          <span className="w-5 h-[2px] bg-[#f0421c]" />
          <span>{t.coaches.eyebrow}</span>
        </div>

        <h2 className="font-display font-black uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-tight text-white">
          {t.coaches.titleLine1}
          <br />
          <span className="text-[#f0421c]">{t.coaches.titleLine2}</span>
        </h2>

        {/* 4 Interactive Coach Hover Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COACHES_DATA.map((coach) => (
            <article
              key={coach.id}
              className="coach-card group relative rounded-2xl overflow-hidden bg-[#0c0a09] border border-white/[0.07] hover:border-[#f0421c]/45 transition-all duration-500 pt-10 flex flex-col justify-between"
            >
              {/* Floating Hollow Display Name Behind Portrait */}
              <div className="absolute top-3 inset-x-0 text-center pointer-events-none select-none overflow-hidden">
                <span className="coach-outline-name inline-block font-display font-black uppercase text-4xl xl:text-[2.75rem] tracking-tight">
                  {coach.name}
                </span>
              </div>

              {/* Studio Rim-Lit Portrait */}
              <div className="relative z-10 h-72 sm:h-80 overflow-hidden flex items-end justify-center">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0c0a09] via-[#0c0a09]/75 to-transparent" />
              </div>

              {/* Info + Hover Reveal Bio & Credentials */}
              <div className="relative z-20 p-5 pt-2 -mt-6">
                <div className="text-[10px] font-mono-tech font-bold uppercase tracking-[0.2em] text-[#f0421c]">
                  {coach.role}
                </div>
                <h3 className="mt-1 font-display font-black uppercase text-xl sm:text-2xl text-white tracking-tight">
                  {coach.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#c5bfb8] leading-relaxed transition-all duration-300 lg:opacity-75 lg:group-hover:opacity-100">
                  {coach.bio}
                </p>
                <div className="mt-3 pt-3 border-t border-white/10 text-[10px] font-mono-tech tracking-[0.14em] uppercase text-[#8f8881] lg:translate-y-1 lg:opacity-60 group-hover:translate-y-0 group-hover:opacity-100 group-hover:text-white/90 transition-all duration-300">
                  {coach.meta}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
