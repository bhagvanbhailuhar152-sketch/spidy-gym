import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CLASSES_DATA, SCHEDULE_DAYS } from '../data/gymData';

const CATEGORIES = ['All', 'Strength', 'Conditioning', 'Boxing', 'Recovery'];

export default function ScheduleSection({ t, onBookClass }) {
  const [selectedDay, setSelectedDay] = useState(SCHEDULE_DAYS[0].id);
  const [selectedCat, setSelectedCat] = useState('All');

  const dayObj = SCHEDULE_DAYS.find((d) => d.id === selectedDay) || SCHEDULE_DAYS[0];
  const filteredClasses = CLASSES_DATA.filter(
    (c) => c.day === selectedDay && (selectedCat === 'All' || c.category === selectedCat)
  );

  return (
    <section id="schedule" className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#f2efe9] text-[#11100f]">
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2.5 mb-5 text-xs font-mono-tech tracking-widest uppercase text-[#68625c]">
          <span className="w-5 h-[2px] bg-[#f0421c]" />
          <span>{t.schedule.eyebrow}</span>
        </div>

        <h2 className="font-display font-black uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-tight text-[#11100f]">
          {t.schedule.titleLine1}
          <br />
          <span className="text-[#f0421c]">{t.schedule.titleLine2Pre}</span> {t.schedule.titleLine2Post}
        </h2>

        <p className="mt-4 text-sm sm:text-base text-[#5a544e] max-w-md">
          {t.schedule.desc}
        </p>

        {/* Controls Bar: Days Left + Categories Right */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-black/10">
          {/* 7-Day Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {SCHEDULE_DAYS.map((day) => {
              const active = day.id === selectedDay;
              return (
                <button
                  key={day.id}
                  onClick={() => setSelectedDay(day.id)}
                  className={`shrink-0 px-3.5 py-2 rounded-xl flex flex-col items-center min-w-[54px] transition-all cursor-pointer ${
                    active
                      ? 'bg-[#11100f] text-white shadow-md'
                      : 'bg-white/60 hover:bg-white text-[#5a544e] border border-black/5'
                  }`}
                >
                  <span className="text-[10px] font-mono-tech uppercase opacity-75">{day.dayLabel}</span>
                  <span className="text-sm font-extrabold leading-tight mt-0.5">{day.num}</span>
                </button>
              );
            })}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = cat === selectedCat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#f0421c] text-white shadow-sm'
                      : 'bg-transparent hover:bg-black/5 text-[#5a544e] border border-black/10'
                  }`}
                >
                  {cat === 'All' ? t.schedule.all : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Class Schedule Rows */}
        <div className="divide-y divide-black/10">
          {filteredClasses.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#68625c]">{t.schedule.empty}</div>
          ) : (
            filteredClasses.map((cls) => {
              const fillRatio = ((cls.maxSpots - cls.spotsLeft) / cls.maxSpots) * 100;
              return (
                <div
                  key={cls.id}
                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-black/[0.02] px-2 -mx-2 rounded-xl transition-colors"
                >
                  <div className="flex items-baseline gap-6 sm:gap-10 min-w-0 sm:w-[40%]">
                    <span className="font-mono-tech text-sm sm:text-base font-medium text-[#5a544e] shrink-0">
                      {cls.time}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono-tech font-bold uppercase tracking-[0.18em] text-[#f0421c]">
                        {cls.category}
                      </div>
                      <div className="text-base sm:text-lg font-extrabold text-[#11100f] truncate">
                        {cls.name}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm text-[#5a544e] sm:w-[22%]">
                    {cls.coach} · {cls.duration}
                  </div>

                  {/* Spots Left Progress Bar */}
                  <div className="sm:w-[22%]">
                    <div className="h-[3px] w-full max-w-[160px] rounded-full bg-black/10 overflow-hidden">
                      <div
                        className="h-full bg-[#f0421c] rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(15, fillRatio)}%` }}
                      />
                    </div>
                    <div className="mt-1.5 text-[11px] font-mono-tech text-[#68625c]">
                      {cls.spotsLeft} {t.schedule.spotsLeft}
                    </div>
                  </div>

                  <div className="flex sm:justify-end">
                    <button
                      onClick={() =>
                        onBookClass({
                          className: cls.name,
                          dayText: `${dayObj.dayLabel} ${dayObj.num}`,
                          time: cls.time,
                          category: cls.category,
                        })
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#11100f] hover:bg-[#f0421c] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>{t.schedule.book}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
