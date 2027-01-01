import { useState } from 'react';
import { ArrowRight, CalendarCheck2 } from 'lucide-react';
import { BLUEPRINT_PHASES } from '../data/gymData';

const ZONE_BADGE_COLORS = {
  Strength: 'text-amber-300 bg-amber-500/10 border-amber-400/20',
  Conditioning: 'text-[#ff7854] bg-[#f0421c]/15 border-[#f0421c]/30',
  Boxing: 'text-rose-300 bg-rose-500/10 border-rose-400/20',
  Recovery: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/20',
};

export default function BlueprintSection({ onSelectPhase }) {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const phase = BLUEPRINT_PHASES[phaseIdx];

  return (
    <section
      id="blueprint"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-[#080706] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-4 text-xs font-mono-tech tracking-widest uppercase text-[#a8a199]">
              <span className="w-5 h-[2px] bg-[#f0421c]" />
              <span>03A 90-Day Blueprint</span>
            </div>
            <h2 className="font-display font-black uppercase text-3xl sm:text-5xl leading-[0.95] tracking-tight text-white">
              STRUCTURED LIKE AN <span className="text-[#f0421c]">ATHLETE.</span>
            </h2>
          </div>

          {/* 3 Phase Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            {BLUEPRINT_PHASES.map((p, idx) => {
              const active = idx === phaseIdx;
              return (
                <button
                  key={p.id}
                  onClick={() => setPhaseIdx(idx)}
                  className={`shrink-0 px-4 py-2.5 min-h-[42px] rounded-2xl text-xs font-mono-tech font-bold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#f0421c] border-[#f0421c] text-white shadow-lg'
                      : 'bg-[#120f0d] border-white/10 text-[#9b948c] hover:text-white'
                  }`}
                >
                  {p.tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Phase Card & Mon-Sat Weekly Split */}
        <div className="mt-10 rounded-3xl bg-[#120f0d] border border-white/10 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0421c]/15 text-[#f0421c] text-[11px] font-mono-tech font-bold">
                <CalendarCheck2 className="w-3.5 h-3.5" />
                <span>{phase.milestone}</span>
              </span>

              <h3 className="font-display font-black uppercase text-2xl sm:text-4xl text-white tracking-tight">
                {phase.title}
              </h3>

              <p className="text-sm text-[#b8b1a9] leading-relaxed">{phase.subtitle}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-2">
                {phase.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 rounded-2xl bg-[#080706] border border-white/[0.07] flex items-center justify-between"
                  >
                    <span className="text-[11px] font-mono-tech uppercase text-[#8f8881]">{m.label}</span>
                    <span className="text-xs sm:text-sm font-bold text-white">{m.val}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() =>
                  onSelectPhase?.({
                    goal: 'Get fit & strong',
                    message: `Hi SPIDY, I want to start with ${phase.tag} (${phase.title}) and book my free movement + heart-rate assessment.`,
                  })
                }
                className="min-h-[44px] inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white hover:bg-[#f0421c] text-[#080706] hover:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span>Start {phase.tag} free trial</span>
                <span className="w-7 h-7 rounded-full bg-[#080706] text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

            {/* Mon–Sat Weekly Split Grid */}
            <div className="lg:col-span-7">
              <div className="text-[11px] font-mono-tech uppercase tracking-widest text-[#8f8881] mb-4">
                SAMPLE WEEKLY TRAINING SPLIT · {phase.tag}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {phase.weekSplit.map((item) => (
                  <div
                    key={item.day}
                    className="p-4 rounded-2xl bg-[#080706] border border-white/[0.08] flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-black text-white">{item.day}</span>
                      <span className="text-[11px] font-mono-tech text-[#8f8881]">{item.dur}</span>
                    </div>
                    <div className="text-sm font-bold text-white leading-snug">{item.focus}</div>
                    <span
                      className={`self-start px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech font-bold border ${
                        ZONE_BADGE_COLORS[item.zone] || 'text-white bg-white/10 border-white/10'
                      }`}
                    >
                      {item.zone}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
