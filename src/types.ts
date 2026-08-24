export interface TeaPeg {
  id: string;
  name: string;
  chineseName: string;
  color: string;
  gradient: string;
  borderAccent: string;
  symbol: string;
  tagline: string;
  teaFamily: string;
  notes: string;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  loyaltyTier: string;
  pointsBalance: number;
  hasRedeemedToken: boolean;
  submittedGuess: string[] | null;
  submissionTime: string | null;
  ticketNumber: string | null;
  location: string;
}

export interface SubmissionRecord {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  guess: string[];
  timestamp: string;
  ticketNumber: string;
  location: string;
  isCorrect?: boolean;
  exactMatches?: number;
  flavorMatches?: number;
  shareAmount?: number;
}

export interface PromoPeriod {
  id: string;
  seasonName: string;
  title: string;
  subtitle: string;
  status: 'active' | 'revealed';
  endsAt: string;
  tokenCostPoints: number; // 9 points
  grandPrizePoolPoints: number; // 50,000 Points
  grandPrizeCashEquivalent: string; // "$5,000 Value"
  secretMasterCode: string[];
  totalParticipants: number;
}

export interface EvaluationResult {
  exactMatches: number; // Correct tea in correct slot (Red/Black peg in Mastermind)
  flavorMatches: number; // Correct tea in wrong slot (White peg in Mastermind)
  isPerfectMatch: boolean;
}

export interface LiveActivityItem {
  id: string;
  type: 'redeem' | 'submission' | 'lockin';
  userName: string;
  location: string;
  timeAgo: string;
  detail: string;
}
