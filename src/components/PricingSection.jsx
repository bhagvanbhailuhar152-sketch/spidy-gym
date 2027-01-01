import { ArrowRight, Plus } from 'lucide-react';
import { PRICING_DATA } from '../data/gymData';
import OdometerNumber from './OdometerNumber';

export default function PricingSection({ t, onSelectPlan }) {
  const formatINR = (num) => Number(num).toLocaleString('en-IN');

  return (
    <section id="pricing" className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#f2efe9] text-[#11100f]">
      <div className="max-w-7xl mx-auto">
        <div>
          <div className="inline-flex items-center gap-2.5 mb-5 text-xs font-mono-tech tracking-widest uppercase text-[#68625c]">
            <span className="w-5 h-[2px] bg-[#f0421c]" />
            <span>{t.pricing.eyebrow}</span>
          </div>

          <h2 className="font-display font-black uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-tight text-[#11100f]">
            {t.pricing.titleLine1}
            <br />
            {t.pricing.titleLine2}
            <br />
            <span className="text-[#f0421c]">{t.pricing.titleLine3}</span>
          </h2>
        </div>

        {/* 3 Separate Membership Cards Side-by-Side (Monthly ₹1,999 | Yearly ₹8,999 | Pro ₹12,999) */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-6 items-stretch max-w-md mx-auto md:max-w-none">
          {PRICING_DATA.map((tier) => {
            const isDark = tier.featured;

            return (
              <article
                key={tier.id}
                className={`relative rounded-3xl p-6 sm:p-7 md:p-5 lg:p-9 flex flex-col justify-between transition-transform duration-300 ${
                  isDark
                    ? 'bg-[#0d0b0a] text-white shadow-[0_28px_70px_rgba(17,16,15,0.28)] md:-translate-y-2 lg:-translate-y-3 border border-black'
                    : 'bg-white text-[#11100f] border border-black/10 shadow-sm'
                }`}
              >
                {isDark && (
                  <span className="absolute -top-3 right-7 px-3 py-1 rounded-full bg-[#f0421c] text-white text-[10px] font-mono-tech font-bold tracking-[0.18em] uppercase shadow-lg">
                    {tier.badge}
                  </span>
                )}

                <div>
                  {!isDark && (
                    <div className="text-[10px] font-mono-tech font-bold tracking-[0.2em] uppercase text-[#8f8881]">
                      {tier.badge}
                    </div>
                  )}

                  <h3 className={`font-display font-black uppercase text-2xl sm:text-3xl tracking-tight ${!isDark ? 'mt-2' : ''}`}>
                    {tier.name}
                  </h3>

                  <p className={`mt-1.5 text-xs sm:text-sm ${isDark ? 'text-[#9b948c]' : 'text-[#68625c]'}`}>
                    {tier.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mt-7 flex items-baseline gap-2 flex-wrap">
                    <span className="font-display font-black text-3xl sm:text-4xl tracking-tight">
                      ₹<OdometerNumber value={formatINR(tier.price)} trigger={true} />
                    </span>
                    <span className={`text-xs ${isDark ? 'text-[#9b948c]' : 'text-[#68625c]'}`}>
                      {tier.unit}
                    </span>
                  </div>

                  <div className="mt-1.5 text-[11px] font-mono-tech font-semibold text-[#f0421c]">
                    {tier.note}
                  </div>

                  <ul className={`mt-6 pt-6 border-t space-y-3 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
                    {tier.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <Plus className="w-4 h-4 text-[#f0421c] shrink-0 mt-0.5" />
                        <span className={isDark ? 'text-[#d9d2cb]' : 'text-[#3c3834]'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectPlan(`${tier.name} (₹${formatINR(tier.price)} ${tier.unit})`)}
                  className={`mt-8 w-full py-3.5 px-5 rounded-full text-xs sm:text-sm font-bold inline-flex items-center justify-between transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#f0421c] hover:bg-[#ff532c] text-white shadow-[0_12px_28px_rgba(240,66,28,0.4)]'
                      : 'bg-[#f5f2ed] hover:bg-[#11100f] text-[#11100f] hover:text-white border border-black/10'
                  }`}
                >
                  <span>{t.pricing.cta}</span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      isDark ? 'bg-[#080706] text-white' : 'bg-white text-[#11100f]'
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
