import React from 'react';
import { PromoPeriod, UserProfile } from '../types';
import { Sparkles, Users, RotateCcw, Plus, Coins, Zap } from 'lucide-react';

interface DemoToolbarProps {
  isRevealed: boolean;
  onToggleReveal: () => void;
  onAddSimulatedPlayers: () => void;
  onResetDemo: () => void;
  onTopUpPoints: () => void;
  currentUser: UserProfile;
}

export const DemoToolbar: React.FC<DemoToolbarProps> = ({
  isRevealed,
  onToggleReveal,
  onAddSimulatedPlayers,
  onResetDemo,
  onTopUpPoints,
  currentUser
}) => {
  return (
    <div className="bg-[#071320]/95 backdrop-blur-md border-t border-[#D4AF37]/30 py-3 px-4 sm:px-8 text-white">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 bg-[#D4AF37]/20 text-amber-300 font-mono font-bold px-2 py-0.5 rounded border border-[#D4AF37]/30 text-[11px]">
            <Zap className="w-3 h-3" />
            Promo Test Controls
          </span>
          <span className="text-slate-400 hidden md:inline">
            Active: <strong className="text-white">{currentUser.name}</strong> ({currentUser.pointsBalance} pts)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Top up points */}
          <button
            onClick={onTopUpPoints}
            className="flex items-center gap-1 bg-[#122A44] hover:bg-[#1A3859] border border-white/10 px-2.5 py-1.5 rounded-lg text-slate-200 transition-colors"
          >
            <Coins className="w-3.5 h-3.5 text-amber-300" />
            <span>+18 Pts</span>
          </button>

          {/* Add simulated players */}
          <button
            onClick={onAddSimulatedPlayers}
            className="flex items-center gap-1 bg-[#122A44] hover:bg-[#1A3859] border border-white/10 px-2.5 py-1.5 rounded-lg text-slate-200 transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-emerald-400" />
            <span>+3 Players</span>
          </button>

          {/* Simulate Reveal / Toggle */}
          <button
            onClick={onToggleReveal}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
              isRevealed
                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                : 'bg-gradient-to-r from-[#D4AF37] to-[#BA3224] text-white shadow-md hover:scale-105'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>{isRevealed ? 'Reset to Active Promo' : 'Simulate Promo End & Reveal'}</span>
          </button>

          {/* Reset All */}
          <button
            onClick={onResetDemo}
            title="Reset whole state"
            className="p-1.5 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
