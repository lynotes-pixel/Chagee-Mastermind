import React from 'react';
import { UserProfile } from '../types';
import { TeaPegDisplay } from './TeaPegDisplay';
import { CheckCircle2, ShieldCheck, Ticket, Calendar, Award, Share2, Sparkles } from 'lucide-react';

interface SubmissionReceiptProps {
  user: UserProfile;
  isRevealed: boolean;
  onViewCeremony: () => void;
}

export const SubmissionReceipt: React.FC<SubmissionReceiptProps> = ({
  user,
  isRevealed,
  onViewCeremony
}) => {
  if (!user.submittedGuess) return null;

  return (
    <div className="relative rounded-2xl bg-gradient-to-br from-[#122A44] via-[#0E2034] to-[#0A1726] border-2 border-[#D4AF37]/60 p-5 sm:p-7 shadow-2xl text-white overflow-hidden">
      {/* Gold Seal Pattern */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#BA3224]/10 rounded-full blur-2xl pointer-events-none" />

      {/* Official Certificate Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#99771A] flex items-center justify-center text-[#0A1B2D] shadow-lg shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-cinzel text-xs text-amber-300 font-bold tracking-widest uppercase">
                OFFICIAL ENTRY CERTIFICATE
              </span>
              <span className="inline-flex items-center gap-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                Sealed
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-serif-sc font-bold text-white">
              CHAGEE Mastermind Promo Entry
            </h3>
          </div>
        </div>

        <div className="bg-[#081524] px-3.5 py-1.5 rounded-xl border border-[#D4AF37]/30 text-right">
          <span className="text-[10px] text-slate-400 font-medium block">TICKET ID</span>
          <span className="text-xs sm:text-sm font-mono font-bold text-amber-300">
            {user.ticketNumber || 'CG-MM-9021'}
          </span>
        </div>
      </div>

      {/* Member Details & Locked Pegs */}
      <div className="my-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Left: Player Info */}
        <div className="md:col-span-4 space-y-2 text-xs text-slate-300 border-r border-white/10 pr-4">
          <div className="flex items-center gap-2">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-[#D4AF37]"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="font-bold text-white">{user.name}</p>
              <p className="text-[11px] text-[#D4AF37] font-serif-sc">{user.loyaltyTier}</p>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 pt-1">
            Registered at: <strong className="text-slate-200">{user.location}</strong>
          </p>
          <p className="text-[11px] text-slate-400">
            Submitted on: <strong className="text-slate-200">{user.submissionTime || 'Aug 23, 2026'}</strong>
          </p>
        </div>

        {/* Right: The 4 Locked Pegs */}
        <div className="md:col-span-8 bg-[#081726]/90 rounded-xl p-3.5 sm:p-4 border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-amber-200/80 font-cinzel font-semibold tracking-wider">
              YOUR LOCKED 4-TEA CODE COMBINATION
            </span>
            <span className="text-[10px] text-slate-400 font-mono">1 ATTEMPT / PROMO</span>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 py-1">
            {user.submittedGuess.map((pegId, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <TeaPegDisplay pegId={pegId} size="md" showLabel showChinese />
                <span className="text-[9px] text-slate-400 font-mono mt-0.5">Slot #{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Status Banner */}
      <div className="bg-[#081524] rounded-xl p-3.5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {isRevealed
              ? 'The promo period has concluded! The Master Recipe has been revealed.'
              : 'Your entry is verified. The grand answer will be revealed at promo period end!'}
          </span>
        </div>

        {isRevealed ? (
          <button
            onClick={onViewCeremony}
            className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#BA3224] text-white font-bold rounded-lg shadow-md hover:scale-105 transition-all flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>Check My Result & Winners</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 text-amber-300 font-mono text-[11px]">
            <Calendar className="w-3.5 h-3.5" />
            <span>Status: Awaiting Grand Reveal</span>
          </div>
        )}
      </div>
    </div>
  );
};
