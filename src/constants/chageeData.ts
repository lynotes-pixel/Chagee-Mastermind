import { TeaPeg, UserProfile, SubmissionRecord, LiveActivityItem, EvaluationResult } from '../types';

export const CHAGEE_TEA_PEGS: TeaPeg[] = [
  {
    id: 'jasmine',
    name: 'Bo-Ya Jasmine',
    chineseName: '伯牙绝弦',
    color: '#059669',
    gradient: 'from-emerald-600 to-teal-800',
    borderAccent: '#34D399',
    symbol: '茉',
    tagline: 'Signature Jasmine Green Tea with Fresh Milk',
    teaFamily: 'Green Tea Base',
    notes: 'Jasmine blossom floral aroma, crisp, uplifting finish'
  },
  {
    id: 'peach',
    name: 'White Peach Oolong',
    chineseName: '白桃乌龙',
    color: '#DB2777',
    gradient: 'from-pink-500 to-rose-700',
    borderAccent: '#F472B6',
    symbol: '桃',
    tagline: 'Delicate Highland Floral & Ripe Peach Note',
    teaFamily: 'Oolong Base',
    notes: 'Sweet velvety peach top note, soothing roasted finish'
  },
  {
    id: 'dahongpao',
    name: 'Da Hong Pao',
    chineseName: '大红袍',
    color: '#C2410C',
    gradient: 'from-amber-600 to-orange-800',
    borderAccent: '#FB923C',
    symbol: '袍',
    tagline: 'Imperial Wuyi Mountain Cliff-Grown Rock Tea',
    teaFamily: 'Rock Oolong',
    notes: 'Deep mineral depth, rich roasted caramel aroma'
  },
  {
    id: 'puerh',
    name: 'Yunnan Pu-erh',
    chineseName: '云南普洱',
    color: '#831843',
    gradient: 'from-rose-900 to-amber-950',
    borderAccent: '#F43F5E',
    symbol: '普',
    tagline: 'Centuries-Old Fermented Royal Ancient Tree Tea',
    teaFamily: 'Aged Dark Tea',
    notes: 'Earthy, mellow, woody with long-lasting sweetness'
  },
  {
    id: 'osmanthus',
    name: 'Golden Osmanthus',
    chineseName: '桂花乌龙',
    color: '#D97706',
    gradient: 'from-amber-400 to-yellow-600',
    borderAccent: '#FCD34D',
    symbol: '桂',
    tagline: 'Fragrant Autumn Osmanthus Infused Oolong',
    teaFamily: 'Scented Oolong',
    notes: 'Warm honey notes, gentle golden floral fragrance'
  },
  {
    id: 'glacier_milk',
    name: 'Glacier Fresh Milk',
    chineseName: '雪山鲜奶',
    color: '#F8FAFC',
    gradient: 'from-slate-100 to-slate-300',
    borderAccent: '#94A3B8',
    symbol: '奶',
    tagline: 'Ultra-Pure Pasture Fresh Milk Cloud',
    teaFamily: 'Dairy Blend',
    notes: 'Silky smooth, balanced natural sweetness without artificial creamer'
  }
];

// Default secret recipe for this promo season (e.g. Jasmine + Da Hong Pao + Osmanthus + Glacier Milk)
export const DEFAULT_SECRET_MASTER_CODE = ['jasmine', 'dahongpao', 'osmanthus', 'glacier_milk'];

export const INITIAL_USER: UserProfile = {
  id: 'usr_me',
  name: 'Leeyen (Me)',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  loyaltyTier: 'Imperial Gold VIP',
  pointsBalance: 45, // Plenty of points to test 9-point token redemption
  hasRedeemedToken: false,
  submittedGuess: null,
  submissionTime: null,
  ticketNumber: null,
  location: 'Pavilion KL Flagship'
};

export const MOCK_USERS_LIST: UserProfile[] = [
  INITIAL_USER,
  {
    id: 'usr_sophia',
    name: 'Sophia Chen',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    loyaltyTier: 'Platinum Connoisseur',
    pointsBalance: 88,
    hasRedeemedToken: true,
    submittedGuess: ['jasmine', 'dahongpao', 'osmanthus', 'glacier_milk'], // Exact match winner!
    submissionTime: '2026-08-23 14:15',
    ticketNumber: 'CG-MM-1024',
    location: 'Orchard Central SG'
  },
  {
    id: 'usr_marcus',
    name: 'Marcus Tan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    loyaltyTier: 'Silver Member',
    pointsBalance: 18,
    hasRedeemedToken: true,
    submittedGuess: ['peach', 'jasmine', 'dahongpao', 'osmanthus'], // 3 right flavors, wrong order
    submissionTime: '2026-08-23 15:40',
    ticketNumber: 'CG-MM-1892',
    location: 'Mid Valley Megamall'
  },
  {
    id: 'usr_aisha',
    name: 'Aisha Razak',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    loyaltyTier: 'Imperial Gold VIP',
    pointsBalance: 120,
    hasRedeemedToken: true,
    submittedGuess: ['jasmine', 'dahongpao', 'osmanthus', 'glacier_milk'], // Exact match winner!
    submissionTime: '2026-08-23 16:02',
    ticketNumber: 'CG-MM-2241',
    location: 'Sunway Pyramid'
  }
];

export const INITIAL_SUBMISSIONS: SubmissionRecord[] = [
  {
    id: 'sub_1',
    userId: 'usr_sophia',
    userName: 'Sophia Chen',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    guess: ['jasmine', 'dahongpao', 'osmanthus', 'glacier_milk'],
    timestamp: '2 hours ago',
    ticketNumber: 'CG-MM-1024',
    location: 'Orchard Central SG'
  },
  {
    id: 'sub_2',
    userId: 'usr_marcus',
    userName: 'Marcus Tan',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    guess: ['peach', 'jasmine', 'dahongpao', 'osmanthus'],
    timestamp: '3 hours ago',
    ticketNumber: 'CG-MM-1892',
    location: 'Mid Valley Megamall'
  },
  {
    id: 'sub_3',
    userId: 'usr_aisha',
    userName: 'Aisha Razak',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    guess: ['jasmine', 'dahongpao', 'osmanthus', 'glacier_milk'],
    timestamp: '4 hours ago',
    ticketNumber: 'CG-MM-2241',
    location: 'Sunway Pyramid'
  },
  {
    id: 'sub_4',
    userId: 'usr_kenji',
    userName: 'Kenji Takahashi',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    guess: ['puerh', 'dahongpao', 'peach', 'glacier_milk'],
    timestamp: '5 hours ago',
    ticketNumber: 'CG-MM-3109',
    location: 'Tokyo Ginza Store'
  },
  {
    id: 'sub_5',
    userId: 'usr_chloe',
    userName: 'Chloe Lim',
    userAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    guess: ['jasmine', 'peach', 'osmanthus', 'puerh'],
    timestamp: '6 hours ago',
    ticketNumber: 'CG-MM-4402',
    location: '1 Utama Damansara'
  }
];

export const INITIAL_LIVE_ACTIVITIES: LiveActivityItem[] = [
  {
    id: 'act_1',
    type: 'redeem',
    userName: 'David L.',
    location: 'Pavilion KL',
    timeAgo: '1m ago',
    detail: 'Redeemed 1 Mastermind Token for 9 Points'
  },
  {
    id: 'act_2',
    type: 'lockin',
    userName: 'Jessica T.',
    location: 'Takashimaya SG',
    timeAgo: '3m ago',
    detail: 'Locked in 4-Tea Secret Combination (#CG-MM-5819)'
  },
  {
    id: 'act_3',
    type: 'submission',
    userName: 'Wei Ming',
    location: 'Gurney Plaza Penang',
    timeAgo: '7m ago',
    detail: 'Joined the Grand Prize Pool with 9 Points'
  },
  {
    id: 'act_4',
    type: 'redeem',
    userName: 'Nurul H.',
    location: 'KLCC Twin Towers',
    timeAgo: '11m ago',
    detail: 'Redeemed token & analyzing tea aroma profile'
  }
];

export function evaluateGuess(guess: string[], secret: string[]): EvaluationResult {
  let exactMatches = 0;
  let flavorMatches = 0;

  const secretUnmatched: (string | null)[] = [...secret];
  const guessUnmatched: (string | null)[] = [...guess];

  // Step 1: Count exact matches (correct tea in correct position)
  for (let i = 0; i < 4; i++) {
    if (guess[i] === secret[i]) {
      exactMatches++;
      secretUnmatched[i] = null;
      guessUnmatched[i] = null;
    }
  }

  // Step 2: Count color/tea flavor matches in different position
  for (let i = 0; i < 4; i++) {
    if (guessUnmatched[i] !== null) {
      const foundIdx = secretUnmatched.findIndex((item) => item !== null && item === guessUnmatched[i]);
      if (foundIdx !== -1) {
        flavorMatches++;
        secretUnmatched[foundIdx] = null;
      }
    }
  }

  return {
    exactMatches,
    flavorMatches,
    isPerfectMatch: exactMatches === 4
  };
}

export function getPegById(id: string): TeaPeg | undefined {
  return CHAGEE_TEA_PEGS.find((p) => p.id === id);
}
