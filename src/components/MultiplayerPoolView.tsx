import React, { useState } from 'react';
import { SubmissionRecord, LiveActivityItem, PromoPeriod } from '../types';
import { CHAGEE_TEA_PEGS, getPegById } from '../constants/chageeData';
import { TeaPegDisplay } from './TeaPegDisplay';
import {
  Users,
  Trophy,
  Calculator,
  Activity,
  Sparkles,
  Flame,
  CheckCircle2,
  TrendingUp,
  MapPin,
  Clock
} from 'lucide-react';

interface MultiplayerPoolViewProps {
  promo: PromoPeriod;
  submissions: SubmissionRecord[];
  liveActivities: LiveActivityItem[];
  isRevealed: boolean;
  onViewCeremony: () => void;
}

export const MultiplayerPoolView: React.FC<MultiplayerPoolViewProps> = ({
  promo,
  submissions,
  liveActivities,
  isRevealed,
  onViewCeremony
}) => {
  const [activeTab, setActiveTab] = useState<'submissions' | 'calculator' | 'activity'>('submissions');
  const [customWinnerCount, setCustomWinnerCount] = useState<number>(3);

  const totalPool = promo.grandPrizePoolPoints;
  const simulatedSplit = Math.floor(totalPool / Math.max(1, customWinnerCount));

  // Count distribution of ingredients chosen across submissions
  const pegPopularity = CHAGEE_TEA_PEGS.map((peg) => {
    let count = 0;
    submissions.forEach((sub) => {
      if (sub.guess.includes(peg.id)) count++;
    });
    return {
      peg,
      count,
      percentage: Math.round((count / Math.max(1, submissions.length * 4)) * 100)
    };
  }).sort((a, b) => b.count - a.count);

  return (
    <div className="rounded-2xl bg-[#091A2C] border border-[#D4AF37]/35 p-5 sm:p-7 shadow-xl text-white space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-cinzel text-xs text-amber-300 font-bold uppercase tracking-widest">
              COMMUNITY MULTIPLAYER ARENA
            </span>
            <span className="flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Live Sync
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif-sc font-bold text-white mt-1">
            Global Player Pool & Prize Split Matrix
          </h2>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center bg-[#071524] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab('submissions')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'submissions'
                ? 'bg-[#183858] text-white shadow border border-[#D4AF37]/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Players ({submissions.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'calculator'
                ? 'bg-[#183858] text-white shadow border border-[#D4AF37]/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Prize Split Engine</span>
          </button>

          <button
            onClick={() => setActiveTab('activity')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'activity'
                ? 'bg-[#183858] text-white shadow border border-[#D4AF37]/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Live Ticker</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PLAYER SUBMISSIONS LIST */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>
              Real-time locked submissions across CHAGEE outlets:
            </span>
            <span className="text-[11px] text-amber-200/80 font-mono">
              Each user only 1 attempt allowed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
            {submissions.map((sub) => (
              <div
                key={sub.id}
                className="bg-[#0D223A] hover:bg-[#122A46] border border-white/10 rounded-xl p-3.5 transition-all flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={sub.userAvatar}
                    alt={sub.userName}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-[#D4AF37]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="font-bold text-sm text-white">{sub.userName}</p>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#D4AF37]" />
                        {sub.location}
                      </span>
                      <span>•</span>
                      <span className="font-mono text-amber-300/80">{sub.ticketNumber}</span>
                    </div>
                  </div>
                </div>

                {/* 4 Guessed Pegs */}
                <div className="flex items-center gap-1.5 bg-[#081524] p-1.5 rounded-lg border border-white/5">
                  {sub.guess.map((pegId, idx) => (
                    <TeaPegDisplay key={idx} pegId={pegId} size="sm" showChinese />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Popular Ingredient Trend Bar */}
          <div className="mt-4 pt-4 border-t border-white/10">
            <h4 className="text-xs font-cinzel font-bold text-amber-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              Community Tea Ingredient Trends (Guess Frequency)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {pegPopularity.map(({ peg, count }) => (
                <div
                  key={peg.id}
                  className="bg-[#081524] rounded-lg p-2 border border-white/5 flex items-center gap-2"
                >
                  <div
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: peg.color }}
                  />
                  <div className="truncate">
                    <p className="text-[11px] font-semibold text-slate-200 truncate">{peg.chineseName}</p>
                    <p className="text-[10px] text-slate-400">{count} picks</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRIZE SPLIT CALCULATOR (Rule 4 & 5 showcase) */}
      {activeTab === 'calculator' && (
        <div className="space-y-5">
          <div className="bg-gradient-to-r from-[#112A45] to-[#0A1B2D] border border-[#D4AF37]/40 rounded-xl p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white font-serif-sc flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-300" />
                  <span>Rule #5: Equal Prize Pool Distribution Engine</span>
                </h3>
                <p className="text-xs text-slate-300 mt-1 max-w-xl">
                  If multiple connoisseurs crack the 4-tea Master Recipe, the total <strong>{totalPool.toLocaleString()} Points Grand Prize Pool</strong> is divided equally among all verified winning tickets.
                </p>
              </div>

              <div className="bg-[#081524] p-3 rounded-xl border border-[#D4AF37]/30 text-center shrink-0">
                <span className="text-[10px] text-slate-400 font-mono block">TOTAL CAMPAIGN POOL</span>
                <span className="text-xl sm:text-2xl font-black chagee-gold-text font-cinzel">
                  {totalPool.toLocaleString()} PTS
                </span>
              </div>
            </div>

            {/* Split Scenario Interactive Sliders/Buttons */}
            <div className="mt-6 pt-4 border-t border-white/10 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                  <label className="font-semibold text-amber-200">
                    Simulate Number of Correct Winners: <strong className="text-white text-sm font-mono">{customWinnerCount}</strong>
                  </label>
                  <span className="text-xs text-[#D4AF37] font-semibold">
                    Each Winner Gets: <strong className="text-white text-sm font-mono">{simulatedSplit.toLocaleString()} Points</strong>
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="10"
                  value={customWinnerCount}
                  onChange={(e) => setCustomWinnerCount(Number(e.target.value))}
                  className="w-full h-2 bg-[#081524] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />
              </div>

              {/* Quick Split Matrix Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                {[1, 2, 4, 5].map((count) => {
                  const share = Math.floor(totalPool / count);
                  const isSelected = customWinnerCount === count;
                  return (
                    <button
                      key={count}
                      onClick={() => setCustomWinnerCount(count)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-[#193F68] border-[#D4AF37] shadow-lg ring-1 ring-[#D4AF37]'
                          : 'bg-[#081726] border-white/10 hover:border-white/25'
                      }`}
                    >
                      <span className="text-[10px] text-slate-400 font-semibold block">
                        {count === 1 ? 'Solo Sole Winner' : `${count} Winners Split`}
                      </span>
                      <span className="text-base font-bold text-amber-300 font-cinzel">
                        {share.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-slate-400 block">PTS / person</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LIVE ACTIVITY STREAM */}
      {activeTab === 'activity' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Recent token redemptions and guess lock-ins:</span>
            <span className="text-[11px] text-emerald-400 font-mono">● Realtime Activity</span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {liveActivities.map((act) => (
              <div
                key={act.id}
                className="bg-[#0D223A] border border-white/5 rounded-xl p-3 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#153457] border border-[#D4AF37]/30 flex items-center justify-center text-amber-300 font-bold text-xs">
                    {act.type === 'redeem' ? '9P' : '🔒'}
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      {act.userName}{' '}
                      <span className="font-normal text-slate-300">({act.location})</span>
                    </p>
                    <p className="text-[11px] text-slate-400">{act.detail}</p>
                  </div>
                </div>

                <div className="text-right shrink-0 flex items-center gap-1 text-[11px] text-slate-400">
                  <Clock className="w-3 h-3" />
                  <span>{act.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
