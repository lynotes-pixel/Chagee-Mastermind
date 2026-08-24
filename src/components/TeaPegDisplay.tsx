import React from 'react';
import { TeaPeg } from '../types';
import { getPegById } from '../constants/chageeData';
import { Sparkles } from 'lucide-react';

interface TeaPegDisplayProps {
  pegId?: string;
  peg?: TeaPeg;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  showChinese?: boolean;
  selected?: boolean;
  onClick?: () => void;
  interactive?: boolean;
  emptyPlaceholder?: string;
}

export const TeaPegDisplay: React.FC<TeaPegDisplayProps> = ({
  pegId,
  peg: propPeg,
  size = 'md',
  showLabel = false,
  showChinese = true,
  selected = false,
  onClick,
  interactive = false,
  emptyPlaceholder
}) => {
  const peg = propPeg || (pegId ? getPegById(pegId) : undefined);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-20 h-20 text-lg'
  };

  const chineseTextSizes = {
    sm: 'text-[10px]',
    md: 'text-xs',
    lg: 'text-sm font-bold',
    xl: 'text-base font-bold'
  };

  if (!peg) {
    return (
      <div className="flex flex-col items-center gap-1.5">
        <div
          onClick={interactive ? onClick : undefined}
          className={`
            ${sizeClasses[size]}
            rounded-full bg-[#1A334E]/80 border-2 border-dashed border-[#D4AF37]/40
            flex items-center justify-center text-[#D4AF37]/60 peg-slot-inset
            ${interactive ? 'cursor-pointer hover:border-[#D4AF37] hover:bg-[#1A334E] transition-all' : ''}
          `}
        >
          {emptyPlaceholder ? (
            <span className="text-[10px] font-cinzel text-amber-200/50">{emptyPlaceholder}</span>
          ) : (
            <div className="w-2.5 h-2.5 rounded-full bg-black/40" />
          )}
        </div>
        {showLabel && (
          <span className="text-[11px] text-slate-400 font-medium">Empty Slot</span>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1.5 group">
      <button
        type="button"
        onClick={onClick}
        disabled={!interactive && !onClick}
        className={`
          ${sizeClasses[size]}
          rounded-full relative flex items-center justify-center font-serif-sc
          transition-all duration-300 transform select-none
          ${interactive ? 'cursor-pointer hover:scale-110 active:scale-95' : ''}
          ${selected ? 'ring-4 ring-[#D4AF37] ring-offset-2 ring-offset-[#0D223A] scale-105 shadow-lg shadow-[#D4AF37]/30' : ''}
          peg-3d-sheen
        `}
        style={{
          background: `radial-gradient(circle at 35% 35%, ${peg.borderAccent} 0%, ${peg.color} 70%, #000 100%)`,
          boxShadow: selected
            ? `0 0 15px ${peg.borderAccent}80, inset 0 2px 4px rgba(255,255,255,0.7), inset 0 -3px 6px rgba(0,0,0,0.6)`
            : `0 4px 10px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.6), inset 0 -3px 5px rgba(0,0,0,0.5)`
        }}
      >
        {/* Glossy top-left reflection highlight */}
        <div className="absolute top-1 left-2 w-1/3 h-1/4 bg-white/50 rounded-full blur-[0.5px] -rotate-45 pointer-events-none" />

        {/* Chinese character seal inside the peg */}
        {showChinese && (
          <span
            className={`
              ${chineseTextSizes[size]}
              font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]
              ${peg.id === 'glacier_milk' ? 'text-slate-800 drop-shadow-none font-extrabold' : ''}
            `}
          >
            {peg.symbol}
          </span>
        )}

        {selected && (
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D4AF37] text-[#0D223A] flex items-center justify-center shadow">
            <Sparkles className="w-2.5 h-2.5" />
          </div>
        )}
      </button>

      {showLabel && (
        <div className="text-center max-w-[84px]">
          <p className="text-[11px] font-semibold text-slate-200 truncate leading-tight">{peg.name}</p>
          <p className="text-[9px] text-[#D4AF37] font-serif-sc truncate">{peg.chineseName}</p>
        </div>
      )}
    </div>
  );
};
