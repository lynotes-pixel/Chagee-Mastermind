import React, { useState } from 'react';
import { TeaPeg, UserProfile, EvaluationResult } from '../types';
import { CHAGEE_TEA_PEGS, evaluateGuess, DEFAULT_SECRET_MASTER_CODE, getPegById } from '../constants/chageeData';
import { TeaPegDisplay } from './TeaPegDisplay';
import {
  Lock,
  Unlock,
  Coins,
  Ticket,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  RotateCcw,
  FlaskConical,
  HelpCircle,
  ArrowRight,
  Info
} from 'lucide-react';

interface MastermindBoardProps {
  currentUser: UserProfile;
  isRevealed: boolean;
  secretCode: string[];
  onRedeemToken: () => void;
  onSubmitOfficialGuess: (guess: string[]) => void;
  onOpenRules: () => void;
}

interface PracticeAttempt {
  guess: string[];
  result: EvaluationResult;
}

export const MastermindBoard: React.FC<MastermindBoardProps> = ({
  currentUser,
  isRevealed,
  secretCode,
  onRedeemToken,
  onSubmitOfficialGuess,
  onOpenRules
}) => {
  // Current active 4-slot guess in progress
  const [selectedSlots, setSelectedSlots] = useState<(string | null)[]>([null, null, null, null]);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number>(0);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'official' | 'practice'>('official');

  // Practice trial attempts to let players deduce clues like authentic Mastermind
  const [practiceAttempts, setPracticeAttempts] = useState<PracticeAttempt[]>([
    {
      guess: ['peach', 'jasmine', 'dahongpao', 'osmanthus'],
      result: evaluateGuess(['peach', 'jasmine', 'dahongpao', 'osmanthus'], secretCode)
    }
  ]);

  const [practiceSlots, setPracticeSlots] = useState<(string | null)[]>([null, null, null, null]);
  const [practiceSlotIndex, setPracticeSlotIndex] = useState<number>(0);

  const isUserSubmitted = !!currentUser.submittedGuess;
  const currentWorkingSlots = activeTab === 'official' ? selectedSlots : practiceSlots;
  const setWorkingSlots = activeTab === 'official' ? setSelectedSlots : setPracticeSlots;
  const currentSlotIdx = activeTab === 'official' ? activeSlotIndex : practiceSlotIndex;
  const setCurrentSlotIdx = activeTab === 'official' ? setActiveSlotIndex : setPracticeSlotIndex;

  // Handle clicking a peg in the tea palette
  const handleSelectPeg = (pegId: string) => {
    if (activeTab === 'official' && isUserSubmitted) return;

    const nextSlots = [...currentWorkingSlots];
    // Place in active slot or first empty slot
    let targetIdx = currentSlotIdx;
    if (targetIdx < 0 || targetIdx >= 4) {
      targetIdx = nextSlots.findIndex((s) => s === null);
      if (targetIdx === -1) targetIdx = 3; // replace last slot if full
    }

    nextSlots[targetIdx] = pegId;
    setWorkingSlots(nextSlots);

    // Auto advance to next empty slot
    const nextEmpty = nextSlots.findIndex((s, idx) => idx > targetIdx && s === null);
    if (nextEmpty !== -1) {
      setCurrentSlotIdx(nextEmpty);
    } else {
      const anyEmpty = nextSlots.findIndex((s) => s === null);
      if (anyEmpty !== -1) {
        setCurrentSlotIdx(anyEmpty);
      } else {
        setCurrentSlotIdx(3);
      }
    }
  };

  // Clear slot
  const handleClearSlot = (index: number) => {
    if (activeTab === 'official' && isUserSubmitted) return;
    const nextSlots = [...currentWorkingSlots];
    nextSlots[index] = null;
    setWorkingSlots(nextSlots);
    setCurrentSlotIdx(index);
  };

  // Reset entire selection
  const handleResetSlots = () => {
    if (activeTab === 'official' && isUserSubmitted) return;
    setWorkingSlots([null, null, null, null]);
    setCurrentSlotIdx(0);
  };

  // Check if all 4 slots are filled
  const isAllFilled = currentWorkingSlots.every((s) => s !== null);

  // Submit practice attempt
  const handleAddPracticeGuess = () => {
    if (!isAllFilled) return;
    const validGuess = currentWorkingSlots as string[];
    const result = evaluateGuess(validGuess, secretCode);
    setPracticeAttempts((prev) => [{ guess: validGuess, result }, ...prev]);
    setPracticeSlots([null, null, null, null]);
    setPracticeSlotIndex(0);
  };

  // Lock in official guess
  const handleConfirmOfficialSubmission = () => {
    if (!isAllFilled) return;
    setShowConfirmModal(false);
    onSubmitOfficialGuess(selectedSlots as string[]);
  };

  return (
    <div className="relative rounded-2xl bg-[#091A2C] border-2 border-[#D4AF37]/50 shadow-2xl p-4 sm:p-7 overflow-hidden text-white chagee-deep-shadow">
      {/* Decorative Board Texture & Screws (Inspired by Mastermind Console) */}
      <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-[#D4AF37]/40 border border-[#D4AF37]/60" />
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#D4AF37]/40 border border-[#D4AF37]/60" />
      <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-[#D4AF37]/40 border border-[#D4AF37]/60" />
      <div className="absolute bottom-3 right-3 w-2 h-2 rounded-full bg-[#D4AF37]/40 border border-[#D4AF37]/60" />

      {/* Top: Secret Code Chamber (Embossed Lid like Mastermind) */}
      <div className="relative mb-6 rounded-xl bg-gradient-to-r from-[#0C243D] via-[#143B63] to-[#0C243D] border border-[#D4AF37]/60 p-4 shadow-inner">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {isRevealed ? (
              <Unlock className="w-5 h-5 text-emerald-400" />
            ) : (
              <Lock className="w-5 h-5 text-[#D4AF37]" />
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="font-cinzel text-xs sm:text-sm font-bold tracking-widest text-[#FDE68A] uppercase">
                  MASTERMIND SECRET CODE CHAMBER
                </span>
                <span className="text-[10px] bg-[#BA3224] text-white px-2 py-0.5 rounded font-serif-sc">
                  {isRevealed ? 'REVEALED!' : 'SEALED'}
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                {isRevealed
                  ? 'Grand promo reveal complete! Inspect the official 4-tea winning recipe below.'
                  : '4-Tea Master Code is encrypted. Reveals at the end of the promo period!'}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenRules}
            className="text-xs text-amber-200 hover:text-white flex items-center gap-1 bg-[#0A1B2D]/80 border border-[#D4AF37]/30 px-2.5 py-1 rounded-lg"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Rules</span>
          </button>
        </div>

        {/* The 4 Secret Peg Holes */}
        <div className="mt-4 flex items-center justify-center gap-3 sm:gap-6 py-2">
          {[0, 1, 2, 3].map((idx) => {
            const secretPegId = secretCode[idx];
            return (
              <div key={idx} className="flex flex-col items-center gap-1.5">
                {isRevealed ? (
                  <TeaPegDisplay
                    pegId={secretPegId}
                    size="lg"
                    showLabel
                    showChinese
                  />
                ) : (
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#081524] border-2 border-dashed border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] peg-slot-inset relative overflow-hidden group">
                    <span className="text-xl sm:text-2xl font-serif-sc font-bold opacity-30 select-none">
                      ?
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 via-transparent to-amber-200/10" />
                  </div>
                )}
                <span className="text-[10px] font-mono tracking-wider text-amber-200/60 uppercase">
                  Slot #{idx + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs: Official Submission vs Practice Deduction Lab */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5 gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('official')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'official'
                ? 'bg-gradient-to-r from-[#BA3224] to-[#C93826] text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Official Guess {isUserSubmitted ? '(Locked)' : '(1 Token = 9 Pts)'}</span>
          </button>

          <button
            onClick={() => setActiveTab('practice')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'practice'
                ? 'bg-[#183B60] text-amber-200 border border-[#D4AF37]/40 shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Practice Clue Lab ({practiceAttempts.length} Tested)</span>
          </button>
        </div>

        <span className="text-[11px] text-[#D4AF37] font-medium hidden md:inline">
          {activeTab === 'official'
            ? '1 Submission Attempt Per Member'
            : 'Unlimited Trial Deductions'}
        </span>
      </div>

      {/* Mode 1: OFFICIAL SUBMISSION CONSOLE */}
      {activeTab === 'official' && (
        <div className="space-y-6">
          {/* If already submitted, display locked state message */}
          {isUserSubmitted && (
            <div className="bg-emerald-950/70 border border-emerald-500/40 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-emerald-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Official Guess Locked for this Promo Season!
                  </h4>
                  <p className="text-xs text-emerald-300/90">
                    Ticket <strong className="font-mono text-amber-300">{currentUser.ticketNumber}</strong> registered at {currentUser.submissionTime}. You are in the running for the 50,000 Pts prize pool!
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] bg-emerald-500/20 px-2.5 py-1 rounded-full text-emerald-300 font-mono border border-emerald-500/30 uppercase">
                  1 Attempt Limit Met
                </span>
              </div>
            </div>
          )}

          {/* If not redeemed token yet */}
          {!currentUser.hasRedeemedToken && !isUserSubmitted && (
            <div className="bg-gradient-to-r from-[#172D45] to-[#122438] border border-[#D4AF37]/40 rounded-xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#BA3224] to-[#801B14] border border-[#D4AF37]/50 flex items-center justify-center text-amber-200 shrink-0 shadow-lg">
                  <Coins className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    <span>Redeem 1 Mastermind Game Token</span>
                    <span className="text-xs bg-[#BA3224] text-white px-2 py-0.5 rounded font-mono font-bold">
                      9 Points
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Your balance: <strong className="text-amber-300">{currentUser.pointsBalance} Points</strong>. Redeem 1 token to unlock your official single attempt for this seasonal prize pool!
                  </p>
                </div>
              </div>

              <button
                onClick={onRedeemToken}
                disabled={currentUser.pointsBalance < 9}
                className="w-full md:w-auto px-6 py-2.5 bg-gradient-to-r from-[#BA3224] to-[#D94834] hover:from-[#A82B1E] hover:to-[#C43E2C] text-white font-bold text-sm rounded-xl shadow-lg hover:shadow-[#BA3224]/40 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Redeem for 9 Points</span>
              </button>
            </div>
          )}

          {/* Active 4-Slot Guess Row */}
          <div className="bg-[#0C2035] rounded-xl border border-[#D4AF37]/40 p-4 sm:p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-cinzel font-bold text-amber-300 tracking-wider uppercase">
                  {isUserSubmitted ? 'YOUR SUBMITTED COMBINATION' : 'YOUR 4-TEA MASTERMIND GUESS'}
                </span>
                <p className="text-[11px] text-slate-400">
                  {isUserSubmitted
                    ? 'Sealed until grand answer reveal'
                    : 'Tap a slot then select an ingredient from the palette below'}
                </p>
              </div>

              {!isUserSubmitted && (
                <button
                  onClick={handleResetSlots}
                  className="text-xs text-slate-400 hover:text-amber-200 flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* 4 Peg Slots on Mastermind Board */}
            <div className="grid grid-cols-4 gap-2 sm:gap-6 py-2">
              {[0, 1, 2, 3].map((slotIdx) => {
                const pegId = isUserSubmitted
                  ? currentUser.submittedGuess?.[slotIdx]
                  : selectedSlots[slotIdx];
                const isSelected = !isUserSubmitted && activeSlotIndex === slotIdx;
                const slotLabels = ['1. Base Tea', '2. Aroma Note', '3. Accent', '4. Cloud Layer'];

                return (
                  <div
                    key={slotIdx}
                    onClick={() => {
                      if (!isUserSubmitted) setActiveSlotIndex(slotIdx);
                    }}
                    className={`
                      relative flex flex-col items-center justify-center p-2.5 sm:p-4 rounded-xl transition-all
                      ${
                        isSelected
                          ? 'bg-[#16385B] border-2 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20 scale-105'
                          : 'bg-[#081827] border border-white/10 hover:border-[#D4AF37]/40'
                      }
                      ${!isUserSubmitted ? 'cursor-pointer' : ''}
                    `}
                  >
                    <TeaPegDisplay
                      pegId={pegId || undefined}
                      size="lg"
                      showLabel
                      showChinese
                      selected={isSelected}
                      emptyPlaceholder={`Slot ${slotIdx + 1}`}
                      onClick={() => {
                        if (!isUserSubmitted) {
                          if (pegId) handleClearSlot(slotIdx);
                          else setActiveSlotIndex(slotIdx);
                        }
                      }}
                      interactive={!isUserSubmitted}
                    />
                    <span className="text-[10px] text-slate-400 font-medium mt-1 text-center truncate w-full">
                      {slotLabels[slotIdx]}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Submission Action Bar */}
            {!isUserSubmitted && (
              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-300 flex items-center gap-2">
                  <Info className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>
                    Once submitted, your 4-tea code is permanently locked for this promo period.
                  </span>
                </div>

                <button
                  onClick={() => {
                    if (!currentUser.hasRedeemedToken) {
                      onRedeemToken();
                    } else {
                      setShowConfirmModal(true);
                    }
                  }}
                  disabled={!isAllFilled}
                  className={`
                    w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-xl transition-all
                    ${
                      isAllFilled
                        ? 'bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C59B27] text-[#0A1B2D] hover:scale-105 active:scale-95 shadow-[#D4AF37]/30 cursor-pointer'
                        : 'bg-slate-800 text-slate-500 border border-white/10 cursor-not-allowed'
                    }
                  `}
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {!currentUser.hasRedeemedToken
                      ? 'Redeem (9 Pts) & Lock In Guess'
                      : 'Lock In Official Guess'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mode 2: PRACTICE CLUE LAB (Authentic Mastermind deduction tests) */}
      {activeTab === 'practice' && (
        <div className="space-y-5">
          <div className="bg-[#0C2238] rounded-xl border border-[#D4AF37]/30 p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-amber-300" />
                  <span>Practice Deduction Bench</span>
                </h4>
                <p className="text-xs text-slate-300">
                  Test sample blends to analyze hints! 🔴 <strong>Red Key Peg</strong> = Correct Tea & Position. ⚪ <strong>White Key Peg</strong> = Correct Tea in Wrong Position.
                </p>
              </div>
              <button
                onClick={handleAddPracticeGuess}
                disabled={!practiceSlots.every((s) => s !== null)}
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 disabled:opacity-40 text-white rounded-lg text-xs font-bold shadow transition-all flex items-center gap-1.5"
              >
                <span>Test Blend</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 4 Practice Input Slots */}
            <div className="grid grid-cols-4 gap-2 sm:gap-4 py-2 bg-[#081726] rounded-xl p-3 border border-white/5">
              {[0, 1, 2, 3].map((slotIdx) => {
                const pegId = practiceSlots[slotIdx];
                const isSelected = practiceSlotIndex === slotIdx;
                return (
                  <div
                    key={slotIdx}
                    onClick={() => setPracticeSlotIndex(slotIdx)}
                    className={`flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#183B60] border-2 border-emerald-400'
                        : 'bg-[#0E253C] border border-white/10 hover:border-white/25'
                    }`}
                  >
                    <TeaPegDisplay
                      pegId={pegId || undefined}
                      size="md"
                      showLabel
                      showChinese
                      selected={isSelected}
                      emptyPlaceholder={`#${slotIdx + 1}`}
                      onClick={() => {
                        if (pegId) handleClearSlot(slotIdx);
                        else setPracticeSlotIndex(slotIdx);
                      }}
                      interactive
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Past Practice Rows Table (Like physical Mastermind board rows) */}
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            <h5 className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-cinzel">
              Previous Test Deductions ({practiceAttempts.length})
            </h5>
            {practiceAttempts.map((attempt, idx) => (
              <div
                key={idx}
                className="bg-[#091D31] border border-white/10 rounded-xl p-2.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#D4AF37] w-6">
                    #{practiceAttempts.length - idx}
                  </span>
                  <div className="flex items-center gap-1.5 sm:gap-3">
                    {attempt.guess.map((pegId, pIdx) => (
                      <TeaPegDisplay key={pIdx} pegId={pegId} size="sm" showChinese />
                    ))}
                  </div>
                </div>

                {/* Mastermind Key Pegs Result (2x2 Grid) */}
                <div className="flex items-center gap-3 bg-[#061320] px-3 py-1.5 rounded-lg border border-white/10">
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-500/50" />
                      <span className="text-xs font-bold text-white">
                        {attempt.result.exactMatches}
                      </span>
                      <span className="text-[10px] text-slate-400">Exact</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-200 shadow-sm shadow-white/50" />
                      <span className="text-xs font-bold text-white">
                        {attempt.result.flavorMatches}
                      </span>
                      <span className="text-[10px] text-slate-400">Flavor</span>
                    </div>
                  </div>

                  {attempt.result.isPerfectMatch && (
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded uppercase">
                      Code Cracked!
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom: 6 Tea Pegs Palette / Ingredient Tray */}
      <div className="mt-6 pt-5 border-t border-white/15">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-cinzel font-bold text-[#FDE68A] uppercase tracking-wider">
              TEA INGREDIENT PALETTE (6 ROYAL ELEMENTS)
            </span>
            <span className="text-[10px] text-slate-400 font-serif-sc">
              • 霸王茶姬六大御品茶材
            </span>
          </div>
          <span className="text-[11px] text-slate-400">Tap to place into active slot</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3 bg-[#081827] rounded-xl p-3 sm:p-4 border border-[#D4AF37]/25">
          {CHAGEE_TEA_PEGS.map((peg) => (
            <div
              key={peg.id}
              onClick={() => handleSelectPeg(peg.id)}
              className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#0E253D] hover:bg-[#163657] border border-white/5 hover:border-[#D4AF37]/60 cursor-pointer transition-all hover:scale-105 active:scale-95 group"
            >
              <TeaPegDisplay
                peg={peg}
                size="md"
                showLabel
                showChinese
                interactive
              />
              <p className="text-[9px] text-slate-400 text-center mt-1 truncate w-full group-hover:text-amber-200">
                {peg.teaFamily}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Confirmation Modal before Locking In Official Guess */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0D223A] border-2 border-[#D4AF37] rounded-2xl p-6 max-w-md w-full shadow-2xl text-white space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#BA3224] flex items-center justify-center text-white shrink-0 shadow-lg">
                <AlertCircle className="w-6 h-6 text-amber-200" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-serif-sc">
                  Lock In Official Mastermind Guess?
                </h3>
                <p className="text-xs text-amber-300">
                  Rule 2: Each member is allowed exactly 1 attempt per promo period.
                </p>
              </div>
            </div>

            <div className="bg-[#081524] rounded-xl p-4 border border-white/10">
              <p className="text-xs text-slate-300 mb-2 font-medium">
                Your selected 4-tea secret code:
              </p>
              <div className="flex items-center justify-center gap-3 py-2">
                {selectedSlots.map((pegId, idx) => (
                  <TeaPegDisplay key={idx} pegId={pegId || undefined} size="md" showLabel showChinese />
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Once submitted, your guess will be sealed with an official ticket ID. At the end of the promo period, if your 4-tea code matches the revealed master answer, you will share the <strong>50,000 Points Grand Prize Pool</strong>!
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-xl border border-white/20 text-xs font-semibold text-slate-300 hover:bg-white/5 transition-colors"
              >
                Back & Modify
              </button>
              <button
                type="button"
                onClick={handleConfirmOfficialSubmission}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#BA3224] text-white font-bold text-xs shadow-lg hover:shadow-[#D4AF37]/30 transition-all active:scale-95"
              >
                Confirm & Lock In (1 Attempt)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
