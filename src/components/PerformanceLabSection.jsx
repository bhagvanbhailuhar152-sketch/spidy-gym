import { useMemo, useState } from 'react';
import { Activity, ArrowRight, Dumbbell, Flame } from 'lucide-react';
import { HR_ZONES_META } from '../data/gymData';

const TABS = [
  { id: 'hr', label: 'Heart-Rate Zones', shortLabel: 'HR Zones', icon: Activity },
  { id: 'macros', label: 'Calories & Macros', shortLabel: 'Macros', icon: Flame },
  { id: 'orm', label: '1RM Strength', shortLabel: '1RM Max', icon: Dumbbell },
];

export default function PerformanceLabSection({ onApplyTargets }) {
  const [activeTab, setActiveTab] = useState('hr');

  // Tab 1: Heart-Rate Zone state
  const [age, setAge] = useState(26);
  const [restingHr, setRestingHr] = useState(64);
  const [selectedZoneIdx, setSelectedZoneIdx] = useState(3); // Z4 default

  const maxHr = 220 - age;
  const hrr = Math.max(40, maxHr - restingHr);

  const zones = useMemo(
    () =>
      HR_ZONES_META.map((z) => ({
        ...z,
        minBpm: Math.round(restingHr + hrr * z.minPct),
        maxBpm: Math.round(restingHr + hrr * z.maxPct),
      })),
    [restingHr, hrr]
  );

  const activeZone = zones[selectedZoneIdx] || zones[3];
  const avgZoneBpm = Math.round((activeZone.minBpm + activeZone.maxBpm) / 2);

  // Tab 2: Macro & BMI state
  const [sex, setSex] = useState('male');
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(74);
  const [macroAge, setMacroAge] = useState(26);
  const [freq, setFreq] = useState('4');
  const [macroGoal, setMacroGoal] = useState('Build muscle');

  const macroResults = useMemo(() => {
    const hM = heightCm / 100;
    const bmi = +(weightKg / (hM * hM)).toFixed(1);
    const bmiStatus =
      bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Athletic / Normal' : bmi < 30 ? 'Overweight' : 'High';

    const bmr = 10 * weightKg + 6.25 * heightCm - 5 * macroAge + (sex === 'male' ? 5 : -161);
    const mult = freq === '3' ? 1.48 : freq === '4' ? 1.58 : 1.72;
    const tdee = Math.round(bmr * mult);

    const calories =
      macroGoal === 'Lose fat'
        ? Math.max(1400, tdee - 450)
        : macroGoal === 'Build muscle'
          ? tdee + 300
          : tdee;

    const proteinG = Math.round(weightKg * (macroGoal === 'Build muscle' ? 2.1 : 1.9));
    const fatG = Math.round((calories * 0.25) / 9);
    const carbsG = Math.max(60, Math.round((calories - proteinG * 4 - fatG * 9) / 4));

    return { bmi, bmiStatus, tdee, calories, proteinG, carbsG, fatG };
  }, [heightCm, weightKg, macroAge, sex, freq, macroGoal]);

  // Tab 3: 1RM Strength state
  const [lift, setLift] = useState('Squat');
  const [liftWeight, setLiftWeight] = useState(100);
  const [liftReps, setLiftReps] = useState(5);

  const oneRm = useMemo(() => {
    if (liftReps <= 1) return liftWeight;
    return Math.round(liftWeight * (1 + liftReps / 30));
  }, [liftWeight, liftReps]);

  const loadPercentages = [
    { pct: 95, label: 'Heavy Peak (1–2 reps)', kg: Math.round((oneRm * 0.95) / 2.5) * 2.5 },
    { pct: 85, label: 'Strength Work (4–5 reps)', kg: Math.round((oneRm * 0.85) / 2.5) * 2.5 },
    { pct: 75, label: 'Hypertrophy (8–10 reps)', kg: Math.round((oneRm * 0.75) / 2.5) * 2.5 },
    { pct: 65, label: 'Speed & Technique (12 reps)', kg: Math.round((oneRm * 0.65) / 2.5) * 2.5 },
  ];

  return (
    <section
      id="lab"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-[#0b0908] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-4 text-xs font-mono-tech tracking-widest uppercase text-[#a8a199]">
              <span className="w-5 h-[2px] bg-[#f0421c]" />
              <span>03B Performance Lab</span>
            </div>
            <h2 className="font-display font-black uppercase text-3xl sm:text-5xl leading-[0.95] tracking-tight text-white">
              DIAL IN YOUR <span className="text-[#f0421c]">NUMBERS.</span>
            </h2>
            <p className="mt-3 text-sm text-[#9b948c] max-w-xl">
              Calculate your exact SPIDY training zones, daily macro targets, and barbell 1RM loads before you step on the floor.
            </p>
          </div>

          {/* Interactive Tool Tabs (3-col segmented on mobile so all 3 tabs stay 100% visible) */}
          <div className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center gap-1 p-1.5 rounded-2xl sm:rounded-full bg-[#15110f] border border-white/10 self-start lg:self-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 min-h-[40px] rounded-xl sm:rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#f0421c] text-white shadow'
                      : 'text-[#9b948c] hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: HEART-RATE ZONES */}
        {activeTab === 'hr' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-3xl bg-[#120f0d] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech mb-2">
                    <span className="text-[#8f8881] uppercase">Your Age</span>
                    <span className="text-white font-bold">{age} yrs · Max {maxHr} BPM</span>
                  </div>
                  <input
                    type="range"
                    min="16"
                    max="65"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full accent-[#f0421c] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-mono-tech mb-2">
                    <span className="text-[#8f8881] uppercase">Resting Heart Rate</span>
                    <span className="text-white font-bold">{restingHr} BPM</span>
                  </div>
                  <input
                    type="range"
                    min="45"
                    max="95"
                    value={restingHr}
                    onChange={(e) => setRestingHr(Number(e.target.value))}
                    className="w-full accent-[#f0421c] cursor-pointer"
                  />
                </div>
              </div>

              {/* Active Zone Live Monitor Card */}
              <div className="mt-8 p-5 rounded-2xl bg-[#080706] border border-white/10">
                <div className="flex items-center justify-between">
                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-bold text-[#080706]"
                    style={{ backgroundColor: activeZone.color }}
                  >
                    {activeZone.zone} · {activeZone.name.toUpperCase()}
                  </span>
                  <span className="text-xs font-mono-tech text-[#f0421c] font-bold">
                    ~{activeZone.calHr} kcal/hr
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div className="font-display font-black text-3xl sm:text-4xl text-white">
                    {activeZone.minBpm}–{activeZone.maxBpm} <span className="text-sm font-mono-tech text-[#8f8881]">BPM</span>
                  </div>
                  <svg
                    viewBox="0 0 80 28"
                    className="w-20 h-7 ecg-glow shrink-0"
                    style={{
                      color: activeZone.color,
                      animationDuration: `${(60 / avgZoneBpm).toFixed(2)}s`,
                    }}
                    fill="none"
                  >
                    <path
                      d="M0 14H20L26 8L32 23L39 3L46 18L51 14H80"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <p className="mt-3 text-xs text-[#b8b1a9] leading-relaxed">
                  {activeZone.benefit}
                </p>
              </div>
            </div>

            {/* 5 Interactive Zone Bars */}
            <div className="lg:col-span-7 rounded-3xl bg-[#120f0d] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-3">
              <div className="text-[11px] font-mono-tech uppercase tracking-widest text-[#8f8881] mb-1">
                Tap any zone to preview target heart rate
              </div>
              {zones.map((z, idx) => {
                const selected = idx === selectedZoneIdx;
                return (
                  <button
                    key={z.zone}
                    onClick={() => setSelectedZoneIdx(idx)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      selected
                        ? 'bg-[#1d1410] border-[#f0421c]/60 shadow-lg'
                        : 'bg-[#080706]/70 border-white/[0.06] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className="w-9 h-9 rounded-xl font-mono-tech text-xs font-black text-[#080706] flex items-center justify-center shrink-0"
                        style={{ backgroundColor: z.color }}
                      >
                        {z.zone}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white leading-snug">{z.name}</div>
                        <div className="text-[11px] font-mono-tech text-[#8f8881]">
                          {Math.round(z.minPct * 100)}–{Math.round(z.maxPct * 100)}% HRR · {z.calHr} kcal/hr
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-display font-black text-lg sm:text-xl text-white tabular-nums">
                        {z.minBpm}–{z.maxBpm}
                      </div>
                      <div className="text-[10px] font-mono-tech text-[#8f8881]">BPM</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: CALORIE, BMI & MACRO CALCULATOR */}
        {activeTab === 'macros' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 rounded-3xl bg-[#120f0d] border border-white/10 p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex p-1 rounded-full bg-[#080706] border border-white/10">
                  {['male', 'female'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSex(s)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize cursor-pointer transition-colors ${
                        sex === s ? 'bg-[#f0421c] text-white' : 'text-[#8f8881] hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="inline-flex p-1 rounded-full bg-[#080706] border border-white/10">
                  {['3', '4', '5+'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFreq(f)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono-tech font-bold cursor-pointer transition-colors ${
                        freq === f ? 'bg-white text-[#080706]' : 'text-[#8f8881] hover:text-white'
                      }`}
                    >
                      {f}d/wk
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-mono-tech text-[#8f8881] mb-1.5">HEIGHT (CM)</label>
                  <input
                    type="number"
                    min="130"
                    max="220"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Math.max(130, Math.min(220, Number(e.target.value) || 170)))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080706] border border-white/10 text-base sm:text-sm font-mono-tech text-white focus:border-[#f0421c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono-tech text-[#8f8881] mb-1.5">WEIGHT (KG)</label>
                  <input
                    type="number"
                    min="40"
                    max="180"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Math.max(40, Math.min(180, Number(e.target.value) || 70)))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080706] border border-white/10 text-base sm:text-sm font-mono-tech text-white focus:border-[#f0421c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono-tech text-[#8f8881] mb-1.5">AGE</label>
                  <input
                    type="number"
                    min="16"
                    max="75"
                    value={macroAge}
                    onChange={(e) => setMacroAge(Math.max(16, Math.min(75, Number(e.target.value) || 25)))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#080706] border border-white/10 text-base sm:text-sm font-mono-tech text-white focus:border-[#f0421c] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono-tech text-[#8f8881] mb-2">PRIMARY GOAL</div>
                <div className="grid grid-cols-3 gap-2">
                  {['Lose fat', 'Get fit & strong', 'Build muscle'].map((g) => (
                    <button
                      key={g}
                      onClick={() => setMacroGoal(g)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        macroGoal === g
                          ? 'bg-[#f0421c] border-[#f0421c] text-white'
                          : 'bg-[#080706] border-white/10 text-[#9b948c] hover:text-white'
                      }`}
                    >
                      {g === 'Get fit & strong' ? 'Recomp' : g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#19120f] to-[#0d0b0a] border border-[#f0421c]/35 p-6 sm:p-8 flex flex-col justify-between">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#080706]/80 border border-white/10">
                  <div className="text-[10px] font-mono-tech uppercase text-[#8f8881]">Daily Target</div>
                  <div className="mt-1 font-display font-black text-3xl text-[#f0421c]">
                    {macroResults.calories} <span className="text-xs font-mono-tech text-[#8f8881]">kcal</span>
                  </div>
                  <div className="mt-1 text-[11px] text-[#8f8881]">Maintenance: {macroResults.tdee} kcal</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#080706]/80 border border-white/10">
                  <div className="text-[10px] font-mono-tech uppercase text-[#8f8881]">Body Mass Index</div>
                  <div className="mt-1 font-display font-black text-3xl text-white">
                    {macroResults.bmi}
                  </div>
                  <div className="mt-1 text-[11px] text-[#f0421c] font-semibold">{macroResults.bmiStatus}</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                  <div className="text-[10px] font-mono-tech text-[#8f8881]">PROTEIN</div>
                  <div className="mt-1 font-display font-black text-2xl text-white">{macroResults.proteinG}g</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                  <div className="text-[10px] font-mono-tech text-[#8f8881]">CARBS</div>
                  <div className="mt-1 font-display font-black text-2xl text-white">{macroResults.carbsG}g</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                  <div className="text-[10px] font-mono-tech text-[#8f8881]">FATS</div>
                  <div className="mt-1 font-display font-black text-2xl text-white">{macroResults.fatG}g</div>
                </div>
              </div>

              <button
                onClick={() =>
                  onApplyTargets?.({
                    goal: macroGoal,
                    message: `Hi SPIDY, my Lab targets are ${macroResults.calories} kcal/day (${macroResults.proteinG}g protein, ${macroResults.carbsG}g carbs, ${macroResults.fatG}g fats) for ${macroGoal}. I want to book my free assessment session.`,
                  })
                }
                className="mt-6 w-full sm:w-auto self-start min-h-[44px] inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#f0421c] hover:bg-[#ff532c] text-white text-xs sm:text-sm font-bold shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <span>Send targets to my coach</span>
                <span className="w-7 h-7 rounded-full bg-[#080706] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: 1RM BARBELL STRENGTH CALCULATOR */}
        {activeTab === 'orm' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-3xl bg-[#120f0d] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[11px] font-mono-tech text-[#8f8881] mb-2">SELECT LIFT</div>
                <div className="grid grid-cols-2 gap-2">
                  {['Squat', 'Bench Press', 'Deadlift', 'Overhead Press'].map((item) => (
                    <button
                      key={item}
                      onClick={() => setLift(item)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        lift === item
                          ? 'bg-[#f0421c] border-[#f0421c] text-white'
                          : 'bg-[#080706] border-white/10 text-[#9b948c] hover:text-white'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-mono-tech mb-2">
                    <span className="text-[#8f8881]">WEIGHT LIFTED</span>
                    <span className="text-white font-bold">{liftWeight} kg</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="240"
                    step="2.5"
                    value={liftWeight}
                    onChange={(e) => setLiftWeight(Number(e.target.value))}
                    className="w-full accent-[#f0421c] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono-tech mb-2">
                    <span className="text-[#8f8881]">CLEAN REPS COMPLETED</span>
                    <span className="text-white font-bold">{liftReps} reps</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="12"
                    value={liftReps}
                    onChange={(e) => setLiftReps(Number(e.target.value))}
                    className="w-full accent-[#f0421c] cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#080706] border border-[#f0421c]/35">
                <div className="text-[10px] font-mono-tech uppercase tracking-widest text-[#f0421c]">
                  ESTIMATED {lift.toUpperCase()} 1-REP MAX
                </div>
                <div className="mt-1 font-display font-black text-4xl sm:text-5xl text-white">
                  {oneRm} <span className="text-base font-mono-tech text-[#8f8881]">KG</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#120f0d] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
              <div className="text-[11px] font-mono-tech uppercase tracking-widest text-[#8f8881] mb-3">
                SPIDY Working Set Percentage Guide ({lift})
              </div>
              <div className="space-y-3">
                {loadPercentages.map((row) => (
                  <div
                    key={row.pct}
                    className="p-4 rounded-2xl bg-[#080706]/80 border border-white/[0.07] flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="px-2.5 py-1 rounded-lg bg-[#f0421c]/15 text-[#f0421c] font-mono-tech text-xs font-bold">
                        {row.pct}%
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white">{row.label}</span>
                    </div>
                    <span className="font-display font-black text-xl sm:text-2xl text-white tabular-nums">
                      {row.kg} <span className="text-xs font-mono-tech text-[#8f8881]">kg</span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs text-[#8f8881]">
                Coaches log your working percentages across every Strength 5×5 block so you progress safely without guessing weights.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
