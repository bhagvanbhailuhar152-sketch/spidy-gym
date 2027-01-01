import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Download, Minus, Plus, Ticket } from 'lucide-react';
import { FAQ_DATA, GYM_CONFIG } from '../data/gymData';

export default function FaqAndBookingSection({ t, bookingDraft }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [goal, setGoal] = useState('Build muscle');
  const [bestTime, setBestTime] = useState(t.booking.times[0]);
  const [message, setMessage] = useState(
    `Hi ${GYM_CONFIG.brand}, I would like to book my free 60-minute assessment session.`
  );
  const [submitted, setSubmitted] = useState(false);

  // Sync automatically whenever user picks a class, lab target, blueprint phase, or pricing tier
  useEffect(() => {
    if (!bookingDraft) return;
    if (bookingDraft.goal) setGoal(bookingDraft.goal);
    if (bookingDraft.message) setMessage(bookingDraft.message);
    setSubmitted(false);
  }, [bookingDraft]);

  const passId = `SPIDY-${String((name.trim().length * 137 + goal.length * 41) % 9000 + 1000)}`;

  const handleDownloadPass = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 520;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dark obsidian card base
    ctx.fillStyle = '#080706';
    ctx.fillRect(0, 0, 960, 520);

    // Subtle accent border
    ctx.strokeStyle = '#f0421c';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 920, 480);

    // Top orange bar
    ctx.fillStyle = '#f0421c';
    ctx.fillRect(20, 20, 920, 72);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 34px Arial, sans-serif';
    ctx.fillText('SPIDY PERFORMANCE GYM', 54, 68);

    ctx.font = 'bold 20px monospace';
    ctx.fillText(passId, 750, 65);

    ctx.fillStyle = '#f0421c';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('FREE 60-MIN TRIAL + HEART-RATE CHECK', 54, 150);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 48px Arial, sans-serif';
    ctx.fillText((name.trim() || 'GUEST ATHLETE').toUpperCase(), 54, 224);

    ctx.fillStyle = '#b8b1a9';
    ctx.font = '24px Arial, sans-serif';
    ctx.fillText(`Goal: ${goal}  ·  Preferred Window: ${bestTime}`, 54, 280);

    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(54, 340);
    ctx.lineTo(906, 340);
    ctx.stroke();

    ctx.fillStyle = '#8f8881';
    ctx.font = '18px monospace';
    ctx.fillText(`LOCATION: ${GYM_CONFIG.address}`, 54, 392);
    ctx.fillText(`HOURS: ${GYM_CONFIG.hours}`, 54, 428);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('VALID FOR 1 FREE SESSION · ₹0 DUE', 54, 470);

    const link = document.createElement('a');
    link.download = `SPIDY-Free-Pass-${passId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const compiled = [
      message,
      `Pass ID: ${passId}`,
      name ? `Name: ${name}` : '',
      phone.trim().length > 4 ? `Phone: ${phone}` : '',
      `Goal: ${goal}`,
      `Preferred time: ${bestTime}`,
    ]
      .filter(Boolean)
      .join(' | ');

    const waUrl = `https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${encodeURIComponent(compiled)}`;
    setSubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* 07 FAQ Section */}
      <section id="faq" className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#080706]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-5 text-xs font-mono-tech tracking-widest uppercase text-[#a8a199]">
              <span className="w-5 h-[2px] bg-[#f0421c]" />
              <span>{t.faq.eyebrow}</span>
            </div>

            <h2 className="font-display font-black uppercase text-4xl sm:text-5xl md:text-[3.5rem] leading-[0.94] tracking-tight text-white">
              {t.faq.titleLine1}
              <br />
              <span className="text-[#f0421c]">{t.faq.titleLine2}</span>
            </h2>

            <p className="mt-4 text-sm text-[#8f8881] max-w-sm leading-relaxed">
              {t.faq.desc}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_DATA.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl transition-all duration-300 border ${
                    isOpen
                      ? 'bg-[#1a100c] border-[#f0421c]/45 shadow-lg'
                      : 'bg-[#120f0d] border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-white">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                        isOpen ? 'bg-[#f0421c] text-white' : 'bg-white/5 text-[#8f8881]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-[#c5bfb8] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08 One-Tap WhatsApp Booking & Live Guest Pass Section */}
      <section
        id="booking"
        className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#080706] border-t border-white/[0.06] overflow-hidden"
      >
        {/* Ambient background glow */}
        <div className="absolute -bottom-32 right-0 w-[520px] h-[520px] rounded-full bg-[#f0421c]/[0.07] blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start relative z-10">
          {/* Left Copy, Live Digital Guest Pass & Studio Details */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 mb-5 text-xs font-mono-tech tracking-widest uppercase text-[#a8a199]">
              <span className="w-5 h-[2px] bg-[#f0421c]" />
              <span>{t.booking.eyebrow}</span>
            </div>

            <h2 className="font-display font-black uppercase text-4xl sm:text-5xl xl:text-[3.75rem] leading-[0.94] tracking-tight text-white">
              {t.booking.title1}
              <br />
              {t.booking.title2}
              <br />
              {t.booking.title3}
              <br />
              <span className="text-[#f0421c]">{t.booking.title4}</span>
              <br />
              <span className="text-[#f0421c]">{t.booking.title5}</span>
            </h2>

            <p className="mt-5 text-sm text-[#9b948c] max-w-md leading-relaxed">
              {t.booking.desc}
            </p>

            {/* Live Digital Free Trial Pass Preview */}
            <div className="mt-7 max-w-md rounded-2xl overflow-hidden bg-gradient-to-br from-[#1b120e] to-[#0d0b0a] border border-[#f0421c]/45 shadow-2xl">
              <div className="px-4 py-2.5 bg-[#f0421c] flex items-center justify-between text-white">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono-tech font-bold uppercase tracking-widest">
                  <Ticket className="w-3.5 h-3.5" />
                  <span>SPIDY FREE GUEST PASS</span>
                </div>
                <span className="text-[11px] font-mono-tech font-bold">{passId}</span>
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[10px] font-mono-tech uppercase text-[#8f8881]">ATHLETE PASS HOLDER</div>
                  <div className="mt-0.5 font-display font-black uppercase text-lg sm:text-xl text-white truncate">
                    {name.trim() || 'YOUR NAME HERE'}
                  </div>
                  <div className="mt-1 text-[11px] font-mono-tech text-[#f0421c]">
                    {goal} · {bestTime} · ₹0 Trial
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadPass}
                  title="Download Guest Pass PNG"
                  className="shrink-0 min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save<span className="hidden sm:inline"> Pass</span></span>
                </button>
              </div>
            </div>

            <div className="mt-9 pt-8 border-t border-white/10 space-y-4 text-xs sm:text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8">
                <span className="w-32 text-[10px] font-mono-tech uppercase tracking-widest text-[#8f8881]">
                  {t.booking.whereLabel}
                </span>
                <span className="text-white font-semibold">{GYM_CONFIG.address}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8">
                <span className="w-32 text-[10px] font-mono-tech uppercase tracking-widest text-[#8f8881]">
                  {t.booking.hoursLabel}
                </span>
                <span className="text-white font-semibold">{GYM_CONFIG.hours}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8">
                <span className="w-32 text-[10px] font-mono-tech uppercase tracking-widest text-[#8f8881]">
                  {t.booking.callLabel}
                </span>
                <span className="text-white font-semibold font-mono-tech">{GYM_CONFIG.phoneDisplay}</span>
              </div>
            </div>
          </div>

          {/* Right One-Tap Booking Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#120f0d] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-4"
            >
              <div className="text-[11px] font-mono-tech text-[#f0421c] flex items-center gap-2">
                <span>↳</span>
                <span>{t.booking.formTag}</span>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#8f8881] mb-1.5">
                  {t.booking.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.booking.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#080706] border border-white/10 focus:border-[#f0421c] focus:outline-none text-base sm:text-sm text-white placeholder:text-white/25 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#8f8881] mb-1.5">
                  {t.booking.phoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#080706] border border-white/10 focus:border-[#f0421c] focus:outline-none text-base sm:text-sm text-white font-mono-tech transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#8f8881] mb-1.5">
                    {t.booking.goalLabel}
                  </label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#080706] border border-white/10 focus:border-[#f0421c] focus:outline-none text-base sm:text-sm text-white transition-colors"
                  >
                    <option value="Lose fat">Lose fat</option>
                    <option value="Build muscle">Build muscle</option>
                    <option value="Get fit & strong">Get fit &amp; strong</option>
                    <option value="Learn to box">Learn to box</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#8f8881] mb-1.5">
                    {t.booking.timeLabel}
                  </label>
                  <select
                    value={bestTime}
                    onChange={(e) => setBestTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#080706] border border-white/10 focus:border-[#f0421c] focus:outline-none text-base sm:text-sm text-white transition-colors"
                  >
                    {t.booking.times.map((tm) => (
                      <option key={tm} value={tm}>
                        {tm}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#8f8881] mb-1.5">
                  {t.booking.msgLabel}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#080706] border border-white/10 focus:border-[#f0421c] focus:outline-none text-base sm:text-sm text-white resize-none transition-colors"
                />
              </div>

              {submitted && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-xs text-emerald-300 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t.booking.sentBanner}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-between gap-4 pl-6 pr-2 py-2.5 rounded-full bg-[#f0421c] hover:bg-[#ff532c] text-white text-sm font-bold shadow-[0_12px_32px_rgba(240,66,28,0.4)] transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span>{t.booking.submit}</span>
                <span className="w-7 h-7 rounded-full bg-[#080706] text-white flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <p className="text-[11px] text-[#8f8881]">{t.booking.privacy}</p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
