import React from 'react';
import { X, Coins, ShieldCheck, Users, Sparkles, Trophy, Divide, Check } from 'lucide-react';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0A1B2D] border-2 border-[#D4AF37] rounded-2xl max-w-2xl w-full text-white p-6 sm:p-8 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-150 my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#BA3224] to-[#801B14] flex items-center justify-center text-amber-200 font-serif-sc font-bold text-lg">
              规
            </div>
            <div>
              <span className="text-xs font-cinzel text-amber-300 font-bold tracking-wider uppercase">
                CAMPAIGN TERMS & MECHANICS
              </span>
              <h2 className="text-xl font-serif-sc font-bold text-white">
                CHAGEE Mastermind Official Rules
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Core Rules List */}
        <div className="space-y-4">
          {/* Rule 1 */}
          <div className="bg-[#0D223A] border border-[#D4AF37]/30 rounded-xl p-4 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-[#BA3224] flex items-center justify-center text-white font-bold text-xs shrink-0 mt-0.5">
              1
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-300" />
                <span>9 Points Token Redemption</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Members use exactly <strong>9 CHAGEE Loyalty Points</strong> from their account balance to redeem 1 official Mastermind Game Token for the current active promo period.
              </p>
            </div>
          </div>

          {/* Rule 2 */}
          <div className="bg-[#0D223A] border border-[#D4AF37]/30 rounded-xl p-4 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37] flex items-center justify-center text-[#0A1B2D] font-bold text-xs shrink-0 mt-0.5">
              2
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Single Attempt Per Promo Period</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Each member account is strictly permitted <strong>one submission attempt per seasonal campaign</strong>. Once you confirm and lock in your 4-tea sequence, your entry is permanently sealed with a ticket ID.
              </p>
            </div>
          </div>

          {/* Rule 3 */}
          <div className="bg-[#0D223A] border border-[#D4AF37]/30 rounded-xl p-4 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-[#143B63] flex items-center justify-center text-amber-200 font-bold text-xs shrink-0 mt-0.5">
              3
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-400" />
                <span>Mass Concurrent Multiplayer</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Any number of registered members across all participating stores can participate at the same time in real time. The community pool tracks live activity and guess distributions.
              </p>
            </div>
          </div>

          {/* Rule 4 */}
          <div className="bg-[#0D223A] border border-[#D4AF37]/30 rounded-xl p-4 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center text-white font-bold text-xs shrink-0 mt-0.5">
              4
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>End-of-Period Secret Answer Reveal</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                At the designated expiration of the promo countdown, the encrypted Mastermind code chamber unlocks. All submitted player tickets are automatically verified against the revealed secret recipe.
              </p>
            </div>
          </div>

          {/* Rule 5 */}
          <div className="bg-[#0D223A] border border-[#D4AF37]/30 rounded-xl p-4 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-[#991B1B] flex items-center justify-center text-white font-bold text-xs shrink-0 mt-0.5">
              5
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Divide className="w-4 h-4 text-amber-300" />
                <span>Split Prize Pool Distribution</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                If multiple players make the exact correct 4-tea guess, the <strong>50,000 Points Grand Prize Pool + 1-Year Free Milk Tea Pass</strong> is divided equally among all winning members.
              </p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#BA3224] text-white font-bold text-xs rounded-xl shadow-lg"
          >
            I Understand the Rules
          </button>
        </div>
      </div>
    </div>
  );
};
