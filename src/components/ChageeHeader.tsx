import React from 'react';
import { UserProfile } from '../types';
import { Coins, Ticket, HelpCircle, Users, Sparkles, ChevronDown } from 'lucide-react';

interface ChageeHeaderProps {
  currentUser: UserProfile;
  allUsers: UserProfile[];
  onSelectUser: (user: UserProfile) => void;
  onOpenRules: () => void;
  onQuickRedeem: () => void;
}

export const ChageeHeader: React.FC<ChageeHeaderProps> = ({
  currentUser,
  allUsers,
  onSelectUser,
  onOpenRules,
  onQuickRedeem
}) => {
  const [showUserDropdown, setShowUserDropdown] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0A1B2D]/95 backdrop-blur-md border-b border-[#D4AF37]/25 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Left: CHAGEE Brand Crest */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#BA3224] to-[#801B14] border border-[#D4AF37]/50 shadow-md">
            <span className="font-serif-sc font-black text-lg sm:text-xl text-[#FDE68A] tracking-wider">
              茶
            </span>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#D4AF37] border border-[#0A1B2D] flex items-center justify-center text-[7px] font-bold text-[#0A1B2D]">
              姬
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-cinzel tracking-widest text-sm sm:text-base font-bold text-white uppercase">
                CHAGEE
              </span>
              <span className="font-serif-sc text-xs text-[#D4AF37] tracking-widest font-semibold border-l border-[#D4AF37]/40 pl-2">
                霸王茶姬
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-300 font-medium tracking-wide">
              Mastermind Tea Code Quest • 秘方大师
            </p>
          </div>
        </div>

        {/* Right: Points, Token Status, User Switcher, Rules */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* User Points Badge */}
          <div className="flex items-center gap-1.5 bg-[#142C48] border border-[#D4AF37]/30 px-2.5 py-1.5 rounded-lg text-xs">
            <Coins className="w-3.5 h-3.5 text-[#FBBF24]" />
            <span className="font-semibold text-amber-200">{currentUser.pointsBalance}</span>
            <span className="text-[10px] text-slate-400">PTS</span>
          </div>

          {/* Token Status Badge */}
          {currentUser.hasRedeemedToken ? (
            <div className="hidden sm:flex items-center gap-1.5 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-2.5 py-1.5 rounded-lg text-xs font-semibold">
              <Ticket className="w-3.5 h-3.5 text-emerald-400" />
              <span>Token Ready</span>
            </div>
          ) : (
            <button
              onClick={onQuickRedeem}
              disabled={currentUser.pointsBalance < 9}
              className="flex items-center gap-1 bg-gradient-to-r from-[#BA3224] to-[#D94834] hover:from-[#A82B1E] hover:to-[#C43E2C] text-white px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95 disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span className="hidden xs:inline">Redeem (9 Pts)</span>
              <span className="xs:hidden">9 Pts</span>
            </button>
          )}

          {/* User Profile Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2 bg-[#12273F] hover:bg-[#1A3859] border border-white/10 px-2 sm:px-2.5 py-1.5 rounded-lg transition-colors text-xs"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover ring-1 ring-[#D4AF37]"
                referrerPolicy="no-referrer"
              />
              <span className="hidden md:inline font-medium text-slate-200 max-w-[80px] truncate">
                {currentUser.name}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-56 bg-[#0E243A] border border-[#D4AF37]/30 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-2 py-1.5 border-b border-white/10 text-[11px] text-[#D4AF37] font-semibold flex items-center justify-between">
                  <span>Switch Demo Profile</span>
                  <Users className="w-3 h-3" />
                </div>
                <div className="py-1 space-y-1">
                  {allUsers.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => {
                        onSelectUser(user);
                        setShowUserDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                        user.id === currentUser.id
                          ? 'bg-[#BA3224]/30 text-amber-200 border border-[#BA3224]/50'
                          : 'hover:bg-white/5 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-left truncate">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-5 h-5 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="truncate">
                          <p className="font-medium text-white truncate">{user.name}</p>
                          <p className="text-[10px] text-slate-400">{user.pointsBalance} pts • {user.submittedGuess ? 'Submitted' : 'Pending'}</p>
                        </div>
                      </div>
                      {user.submittedGuess && (
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono">
                          Locked
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Rules Button */}
          <button
            onClick={onOpenRules}
            title="Campaign Rules & FAQ"
            className="p-1.5 text-slate-300 hover:text-white bg-[#142C48] hover:bg-[#1A3859] rounded-lg transition-colors border border-white/10"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
