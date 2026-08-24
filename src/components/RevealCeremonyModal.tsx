import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserProfile, SubmissionRecord, PromoPeriod } from '../types';
import { evaluateGuess } from '../constants/chageeData';
import { TeaPegDisplay } from './TeaPegDisplay';
import {
  Trophy,
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Gift,
  Coins,
  Crown,
  Share2,
  Users,
  Divide
} from 'lucide-react';

interface RevealCeremonyModalProps {
  promo: PromoPeriod;
  secretCode: string[];
  currentUser: UserProfile;
  allSubmissions: SubmissionRecord[];
  onClose: () => void;
}

export const RevealCeremonyModal: React.FC<RevealCeremonyModalProps> = ({
  promo,
  secretCode,
  currentUser,
  allSubmissions,
  onClose
}) => {
  // Evaluate all submissions
  const evaluatedSubmissions = allSubmissions.map((sub) => {
    const evalResult = evaluateGuess(sub.guess, secretCode);
    return {
      ...sub,
      exactMatches: evalResult.exactMatches,
      flavorMatches: evalResult.flavorMatches,
      isCorrect: evalResult.isPerfectMatch
    };
  });

  const winners = evaluatedSubmissions.filter((s) => s.isCorrect);
  const winnerCount = Math.max(1, winners.length);
  const totalPrizePool = promo.grandPrizePoolPoints;
  const splitAmountPerWinner = Math.floor(totalPrizePool / winnerCount);

  // Evaluate current user
  const currentUserEval = currentUser.submittedGuess
    ? evaluateGuess(currentUser.submittedGuess, secretCode)
    : null;

  const isCurrentUserWinner = currentUserEval?.isPerfectMatch ?? false;

  useEffect(() => {
    // Launch celebratory confetti when reveal opens
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#BA3224', '#10B981', '#F59E0B', '#FFFFFF']
      });
    } catch {
      // ignore in environments without canvas
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-[#0A1B2D] border-2 border-[#D4AF37] rounded-2xl max-w-3xl w-full text-white p-5 sm:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-200 my-auto">
        {/* Modal Top Header */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#BA3224] flex items-center justify-center text-white shadow-lg shrink-0">
              <Trophy className="w-7 h-7 text-amber-200" />
            </div>
            <div>
              <span className="text-xs font-cinzel font-bold text-amber-300 tracking-widest uppercase">
                PROMO PERIOD GRAND REVEAL CEREMONY
              </span>
              <h2 className="text-xl sm:text-2xl font-serif-sc font-bold text-white leading-tight">
                The Secret 4-Tea Master Code Revealed!
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-slate-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* The Official Master Answer Chamber */}
        <div className="bg-gradient-to-r from-[#122A44] via-[#1A3E66] to-[#122A44] rounded-2xl border-2 border-[#D4AF37] p-5 shadow-inner text-center relative overflow-hidden">
          <div className="absolute top-2 left-3 text-[10px] text-amber-300 font-cinzel tracking-wider uppercase">
            CHAGEE OFFICIAL WINNING FORMULA
          </div>
          <div className="flex items-center justify-center gap-3 sm:gap-6 py-4">
            {secretCode.map((pegId, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <TeaPegDisplay pegId={pegId} size="lg" showLabel showChinese />
                <span className="text-[10px] text-amber-300 font-mono mt-1 font-bold">
                  Slot #{idx + 1}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-amber-100/90 max-w-lg mx-auto font-serif-sc">
            ✨ Bo-Ya Jasmine + Da Hong Pao + Golden Osmanthus + Glacier Fresh Milk
          </p>
        </div>

        {/* Current User Outcome Card */}
        {currentUser.submittedGuess ? (
          <div
            className={`p-4 sm:p-5 rounded-2xl border ${
              isCurrentUserWinner
                ? 'bg-gradient-to-r from-emerald-950/80 to-[#0A261E] border-emerald-400 shadow-lg shadow-emerald-500/20'
                : 'bg-[#0D223A] border-white/15'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    isCurrentUserWinner ? 'bg-emerald-500 text-slate-900' : 'bg-[#153352] text-amber-300'
                  }`}
                >
                  {isCurrentUserWinner ? <Crown className="w-7 h-7" /> : <Sparkles className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span>{isCurrentUserWinner ? 'Congratulations! You Cracked The Master Code!' : 'Your Mastermind Attempt Result'}</span>
                    {isCurrentUserWinner && (
                      <span className="bg-emerald-400 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                        Winner!
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Ticket: <span className="font-mono text-amber-300">{currentUser.ticketNumber}</span> • Exact Matches: <strong className="text-white">{currentUserEval?.exactMatches}/4</strong> • Flavor Matches: <strong className="text-white">{currentUserEval?.flavorMatches}</strong>
                  </p>
                </div>
              </div>

              {isCurrentUserWinner && (
                <div className="bg-[#051A13] border border-emerald-500/50 p-3 rounded-xl text-center shrink-0">
                  <span className="text-[10px] text-emerald-300 font-medium block uppercase">
                    Your Split Prize
                  </span>
                  <span className="text-xl font-bold text-amber-300 font-cinzel">
                    +{splitAmountPerWinner.toLocaleString()} PTS
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-[#0E2034] p-4 rounded-xl border border-white/10 text-xs text-slate-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>You had not submitted a guess before this promo period ended. Switch to another demo user profile to see their winning ticket!</span>
          </div>
        )}

        {/* Prize Pool Split Breakdown (Rule 4 & 5 Execution) */}
        <div className="bg-[#081524] rounded-2xl border border-[#D4AF37]/40 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <span className="text-xs font-cinzel font-bold text-[#FDE68A] uppercase tracking-wider">
                PRIZE POOL SPLIT CALCULATION (RULE 5)
              </span>
              <h4 className="text-sm font-bold text-white">
                {totalPrizePool.toLocaleString()} Total Points ÷ {winners.length} Verified Perfect Winners
              </h4>
            </div>

            <div className="flex items-center gap-2 bg-[#122A44] border border-[#D4AF37]/30 px-3 py-1.5 rounded-lg text-xs">
              <Divide className="w-3.5 h-3.5 text-amber-300" />
              <span>
                Equal Share: <strong className="text-amber-300 font-mono">{splitAmountPerWinner.toLocaleString()} Points</strong> / winner
              </span>
            </div>
          </div>

          {/* List of Winners */}
          <div className="space-y-2">
            <p className="text-xs text-slate-300 font-medium">
              Winning Members Sharing The Grand Prize:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-1">
              {winners.map((win) => (
                <div
                  key={win.id}
                  className="bg-[#0E243A] border border-emerald-500/40 rounded-xl p-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <img
                      src={win.userAvatar}
                      alt={win.userName}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-400"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-xs text-white">{win.userName}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{win.location}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-amber-300 font-mono block">
                      +{splitAmountPerWinner.toLocaleString()} PTS
                    </span>
                    <span className="text-[9px] text-emerald-300 uppercase">1-Yr Milk Tea</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#BA3224] hover:from-[#C59B27] hover:to-[#A82B1E] text-white font-bold text-xs rounded-xl shadow-lg transition-all"
          >
            Close Ceremony
          </button>
        </div>
      </div>
    </div>
  );
};
