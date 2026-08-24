import React, { useState, useEffect } from 'react';
import { UserProfile, SubmissionRecord, LiveActivityItem, PromoPeriod } from './types';
import {
  CHAGEE_TEA_PEGS,
  DEFAULT_SECRET_MASTER_CODE,
  INITIAL_USER,
  MOCK_USERS_LIST,
  INITIAL_SUBMISSIONS,
  INITIAL_LIVE_ACTIVITIES
} from './constants/chageeData';
import { ChageeHeader } from './components/ChageeHeader';
import { PromoHeroBanner } from './components/PromoHeroBanner';
import { MastermindBoard } from './components/MastermindBoard';
import { SubmissionReceipt } from './components/SubmissionReceipt';
import { MultiplayerPoolView } from './components/MultiplayerPoolView';
import { RevealCeremonyModal } from './components/RevealCeremonyModal';
import { RulesModal } from './components/RulesModal';
import { DemoToolbar } from './components/DemoToolbar';

export default function App() {
  // State management
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USER);
  const [allUsers, setAllUsers] = useState<UserProfile[]>(MOCK_USERS_LIST);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(INITIAL_SUBMISSIONS);
  const [liveActivities, setLiveActivities] = useState<LiveActivityItem[]>(INITIAL_LIVE_ACTIVITIES);
  const [secretCode] = useState<string[]>(DEFAULT_SECRET_MASTER_CODE);
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [isRulesOpen, setIsRulesOpen] = useState<boolean>(false);
  const [isCeremonyOpen, setIsCeremonyOpen] = useState<boolean>(false);

  // Promo period definition
  const [promo, setPromo] = useState<PromoPeriod>({
    id: 'season_autumn_2026',
    seasonName: 'Autumn Imperial Season 2026',
    title: 'Secret Master Recipe Deduction Quest',
    subtitle: '6 Royal Teas • 4-Slot Mystery • Split the 50,000 Pts Pool',
    status: 'active',
    endsAt: '2026-08-31T23:59:59Z',
    tokenCostPoints: 9,
    grandPrizePoolPoints: 50000,
    grandPrizeCashEquivalent: '$5,000 Value',
    secretMasterCode: DEFAULT_SECRET_MASTER_CODE,
    totalParticipants: 1482
  });

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 42,
    seconds: 18
  });

  // Tick down timer every second
  useEffect(() => {
    if (isRevealed) {
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRevealed]);

  // Action: Redeem Token for 9 Points (Rule 1)
  const handleRedeemToken = () => {
    if (currentUser.pointsBalance < 9) return;

    const updatedUser: UserProfile = {
      ...currentUser,
      pointsBalance: currentUser.pointsBalance - 9,
      hasRedeemedToken: true
    };

    setCurrentUser(updatedUser);
    setAllUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));

    // Add to activity stream
    const newActivity: LiveActivityItem = {
      id: `act_${Date.now()}`,
      type: 'redeem',
      userName: currentUser.name,
      location: currentUser.location,
      timeAgo: 'Just now',
      detail: 'Redeemed 1 Mastermind Token for 9 Points'
    };
    setLiveActivities((prev) => [newActivity, ...prev]);
  };

  // Action: Lock in Official Guess (Rule 2)
  const handleSubmitOfficialGuess = (guess: string[]) => {
    const ticketNo = `CG-MM-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const updatedUser: UserProfile = {
      ...currentUser,
      hasRedeemedToken: true,
      submittedGuess: guess,
      submissionTime: `Today ${nowStr}`,
      ticketNumber: ticketNo
    };

    setCurrentUser(updatedUser);
    setAllUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));

    // Record submission
    const newSub: SubmissionRecord = {
      id: `sub_${Date.now()}`,
      userId: updatedUser.id,
      userName: updatedUser.name,
      userAvatar: updatedUser.avatar,
      guess,
      timestamp: 'Just now',
      ticketNumber: ticketNo,
      location: updatedUser.location
    };

    setSubmissions((prev) => [newSub, ...prev]);
    setPromo((prev) => ({ ...prev, totalParticipants: prev.totalParticipants + 1 }));

    // Add activity
    const newActivity: LiveActivityItem = {
      id: `act_${Date.now()}`,
      type: 'lockin',
      userName: currentUser.name,
      location: currentUser.location,
      timeAgo: 'Just now',
      detail: `Locked in 4-Tea Secret Combination (#${ticketNo})`
    };
    setLiveActivities((prev) => [newActivity, ...prev]);
  };

  // Action: Switch User Profile
  const handleSelectUser = (user: UserProfile) => {
    setCurrentUser(user);
  };

  // Action: Toggle Promo Reveal (Rule 4 & 5)
  const handleToggleReveal = () => {
    const nextState = !isRevealed;
    setIsRevealed(nextState);
    if (nextState) {
      setIsCeremonyOpen(true);
    }
  };

  // Action: Add Simulated Multiplayer Participants
  const handleAddSimulatedPlayers = () => {
    const mockNames = [
      { name: 'Elena Rostova', loc: 'Pavilion Bukit Jalil', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { name: 'Zackary Wong', loc: 'Marina Bay Sands', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
      { name: 'Fatimah Idris', loc: 'Queensbay Mall', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' }
    ];

    const newSubs: SubmissionRecord[] = mockNames.map((p, idx) => {
      // Randomize or make some winners
      const isLuckyWinner = idx === 0;
      const guess = isLuckyWinner
        ? [...secretCode]
        : [
            CHAGEE_TEA_PEGS[Math.floor(Math.random() * 6)].id,
            CHAGEE_TEA_PEGS[Math.floor(Math.random() * 6)].id,
            CHAGEE_TEA_PEGS[Math.floor(Math.random() * 6)].id,
            CHAGEE_TEA_PEGS[Math.floor(Math.random() * 6)].id
          ];

      return {
        id: `sub_sim_${Date.now()}_${idx}`,
        userId: `usr_sim_${Date.now()}_${idx}`,
        userName: p.name,
        userAvatar: p.img,
        guess,
        timestamp: 'Just now',
        ticketNumber: `CG-MM-${Math.floor(1000 + Math.random() * 9000)}`,
        location: p.loc
      };
    });

    setSubmissions((prev) => [...newSubs, ...prev]);
    setPromo((prev) => ({ ...prev, totalParticipants: prev.totalParticipants + 3 }));
  };

  // Top up points
  const handleTopUpPoints = () => {
    const updatedUser: UserProfile = {
      ...currentUser,
      pointsBalance: currentUser.pointsBalance + 18
    };
    setCurrentUser(updatedUser);
    setAllUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  };

  // Reset demo
  const handleResetDemo = () => {
    setCurrentUser(INITIAL_USER);
    setAllUsers(MOCK_USERS_LIST);
    setSubmissions(INITIAL_SUBMISSIONS);
    setLiveActivities(INITIAL_LIVE_ACTIVITIES);
    setIsRevealed(false);
    setIsCeremonyOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#071320] flex flex-col justify-between text-slate-100 selection:bg-[#BA3224] selection:text-white">
      {/* Top Header */}
      <ChageeHeader
        currentUser={currentUser}
        allUsers={allUsers}
        onSelectUser={handleSelectUser}
        onOpenRules={() => setIsRulesOpen(true)}
        onQuickRedeem={handleRedeemToken}
      />

      {/* Main Campaign Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-7">
        {/* Campaign Hero Banner with Live Pool & Countdown */}
        <PromoHeroBanner
          promo={promo}
          totalSubmissionsCount={promo.totalParticipants + submissions.length - INITIAL_SUBMISSIONS.length}
          timeLeft={timeLeft}
          onFastForwardReveal={handleToggleReveal}
          onOpenRules={() => setIsRulesOpen(true)}
        />

        {/* Mastermind Board Console */}
        <MastermindBoard
          currentUser={currentUser}
          isRevealed={isRevealed}
          secretCode={secretCode}
          onRedeemToken={handleRedeemToken}
          onSubmitOfficialGuess={handleSubmitOfficialGuess}
          onOpenRules={() => setIsRulesOpen(true)}
        />

        {/* If user has locked in submission, show luxury sealed ticket */}
        {currentUser.submittedGuess && (
          <SubmissionReceipt
            user={currentUser}
            isRevealed={isRevealed}
            onViewCeremony={() => setIsCeremonyOpen(true)}
          />
        )}

        {/* Multiplayer Live Arena & Prize Split Matrix */}
        <MultiplayerPoolView
          promo={promo}
          submissions={submissions}
          liveActivities={liveActivities}
          isRevealed={isRevealed}
          onViewCeremony={() => setIsCeremonyOpen(true)}
        />
      </main>

      {/* Bottom Testing Controls */}
      <footer className="sticky bottom-0 z-30">
        <DemoToolbar
          isRevealed={isRevealed}
          onToggleReveal={handleToggleReveal}
          onAddSimulatedPlayers={handleAddSimulatedPlayers}
          onResetDemo={handleResetDemo}
          onTopUpPoints={handleTopUpPoints}
          currentUser={currentUser}
        />
      </footer>

      {/* Grand Reveal Ceremony Modal */}
      {isCeremonyOpen && (
        <RevealCeremonyModal
          promo={promo}
          secretCode={secretCode}
          currentUser={currentUser}
          allSubmissions={submissions}
          onClose={() => setIsCeremonyOpen(false)}
        />
      )}

      {/* Rules & Mechanics Modal */}
      <RulesModal
        isOpen={isRulesOpen}
        onClose={() => setIsRulesOpen(false)}
      />
    </div>
  );
}
