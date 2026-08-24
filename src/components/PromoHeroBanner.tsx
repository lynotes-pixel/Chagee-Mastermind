import React from 'react';
import { PromoPeriod } from '../types';
import { Sparkles, Trophy, Clock, Users, ShieldAlert, Gift, Flame } from 'lucide-react';

interface PromoHeroBannerProps {
  promo: PromoPeriod;
  totalSubmissionsCount: number;
  timeLeft: { days: number; hours: number; minutes: number; seconds: number };
  onFastForwardReveal: () => void;
  onOpenRules: () => void;
}

export const PromoHeroBanner: React.FC<PromoHeroBannerProps> = ({
  promo,
  totalSubmissionsCount,
  timeLeft,
  onFastForwardReveal,
  onOpenRules
}) => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#0A1B2D] via-[#102A45] to-[#0A1B2D] border border-[#D4AF37]/35 shadow-2xl text-white">
      {/* Decorative imperial Chinese pattern background overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#BA3224]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Tag */}
      <div className="relative z-10 px-5 sm:px-8 pt-6 pb-2 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-[#BA3224] text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            <Flame className="w-3.5 h-3.5 fill-current" />
            Limited Promo Period
          </span>
          <span className="text-xs text-[#D4AF37] font-serif-sc font-medium hidden sm:inline">
            • 霸王茶姬限定秘方破译令
          </span>
        </div>

        {/* Live Participants Counter */}
        <div className="flex items-center gap-2 bg-[#122A44] border border-[#D4AF37]/30 px-3 py-1 rounded-full text-xs text-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>
            <strong className="text-white font-semibold">{totalSubmissionsCount.toLocaleString()}</strong> Players Joined
          </span>
        </div>
      </div>

      {/* Main Promo Headline & Prize Showcase */}
      <div className="relative z-10 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Campaign Concept & Title */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase font-cinzel">
              MASTERMIND × CHAGEE ROYAL TEA LABORATORY
            </p>
            <h1 className="text-2xl sm:text-4xl font-serif-sc font-bold tracking-tight text-white mt-1 leading-tight">
              Crack the <span className="chagee-gold-text">4-Tea Master Code</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed max-w-xl">
              Deduce the secret seasonal recipe using 6 signature tea elements. Redeem your token for <strong>9 points</strong>, lock in your deduction, and share the grand prize pool when the answer is revealed!
            </p>
          </div>

          {/* 5 Core Campaign Rules Tags */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
            <div className="bg-[#0D223A]/90 border border-[#D4AF37]/25 rounded-xl p-2.5 flex items-start gap-2">
              <div className="w-6 h-6 rounded-lg bg-[#BA3224]/20 border border-[#BA3224]/40 flex items-center justify-center shrink-0 text-[#FCA5A5] font-bold text-xs">
                9p
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-tight">9 Points Token</p>
                <p className="text-[10px] text-slate-400">1 game attempt</p>
              </div>
            </div>

            <div className="bg-[#0D223A]/90 border border-[#D4AF37]/25 rounded-xl p-2.5 flex items-start gap-2">
              <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 text-[#FDE68A] font-bold text-xs">
                1x
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-tight">1 Attempt / User</p>
                <p className="text-[10px] text-slate-400">Locked upon submit</p>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 bg-[#0D223A]/90 border border-[#D4AF37]/25 rounded-xl p-2.5 flex items-start gap-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-300 font-bold text-xs">
                ÷
              </div>
              <div>
                <p className="text-[11px] font-bold text-white leading-tight">Split Prize Pool</p>
                <p className="text-[10px] text-slate-400">Equal share to winners</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Grand Prize Pool Card & Countdown */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#132E4C] to-[#0A1A2A] border border-[#D4AF37]/40 rounded-xl p-5 shadow-xl relative">
          <div className="absolute -top-3 right-4 bg-[#BA3224] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-[#D4AF37]/40 flex items-center gap-1 shadow">
            <Gift className="w-3 h-3 text-amber-200" />
            Seasonal Grand Pool
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8E7322] flex items-center justify-center text-[#0A1B2D] shadow-lg shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-amber-300 font-medium uppercase tracking-wider">
                Total Grand Prize
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black chagee-gold-text tracking-tight font-cinzel">
                  {promo.grandPrizePoolPoints.toLocaleString()}
                </span>
                <span className="text-xs text-amber-200 font-semibold">PTS</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-300 mt-2 font-serif-sc border-t border-white/10 pt-2">
            + 1-Year Free CHAGEE Fresh Milk Tea Pass ({promo.grandPrizeCashEquivalent})
          </p>

          {/* Countdown timer */}
          <div className="mt-4 bg-[#081524] rounded-lg p-3 border border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
              <span className="flex items-center gap-1 text-[#D4AF37] font-semibold">
                <Clock className="w-3.5 h-3.5" />
                Promo Period Ends In:
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Reveals Secret Code</span>
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-center font-mono">
              <div className="bg-[#122A44] rounded p-1 border border-white/5">
                <span className="text-sm sm:text-base font-bold text-white">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="block text-[9px] text-slate-400 font-sans">Days</span>
              </div>
              <div className="bg-[#122A44] rounded p-1 border border-white/5">
                <span className="text-sm sm:text-base font-bold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="block text-[9px] text-slate-400 font-sans">Hours</span>
              </div>
              <div className="bg-[#122A44] rounded p-1 border border-white/5">
                <span className="text-sm sm:text-base font-bold text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="block text-[9px] text-slate-400 font-sans">Mins</span>
              </div>
              <div className="bg-[#122A44] rounded p-1 border border-white/5">
                <span className="text-sm sm:text-base font-bold text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="block text-[9px] text-slate-400 font-sans">Secs</span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              onClick={onOpenRules}
              className="text-xs text-slate-300 hover:text-amber-300 underline underline-offset-2 flex items-center gap-1"
            >
              <ShieldAlert className="w-3 h-3" />
              How prize splitting works
            </button>
            <button
              onClick={onFastForwardReveal}
              className="text-[11px] bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-amber-200 border border-[#D4AF37]/40 px-2.5 py-1 rounded font-medium transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              Simulate Reveal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
