import { RotateCcw, User } from 'lucide-react';
import type { PlayerProfile } from '@/types';

interface PersistentNavProps {
  profile: PlayerProfile;
  day: number;
  totalDays: number;
  onReset: () => void;
}

export function PersistentNav({ profile, day, totalDays, onReset }: PersistentNavProps) {
  return (
    <>
      {/* Logo */}
      <div className="fixed top-4 left-4 md:top-6 md:left-6 z-[90]">
        <h1 className="text-sm md:text-lg font-heading font-bold text-[#F2F5FF] tracking-wider">
          SOLO <span className="text-[#7B61FF]">LEVELING</span>
        </h1>
      </div>

      {/* Profile & Day Counter */}
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-[90] flex items-center gap-2 md:gap-4">
        {/* Profile */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B0E14] border border-[#7B61FF]/30">
          <div className="w-6 h-6 rounded-full bg-[#7B61FF]/30 flex items-center justify-center">
            <User className="w-3 h-3 text-[#7B61FF]" />
          </div>
          <div className="text-left">
            <p className="text-xs font-heading text-[#F2F5FF]">{profile.name}</p>
            <p className="text-[10px] text-[#A7B1D8]">{profile.title}</p>
          </div>
        </div>

        {/* Day Badge */}
        <div className="level-badge text-xs md:text-sm py-1.5 px-3">
          Day {String(day).padStart(2, '0')}/{totalDays}
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="p-2 rounded-lg bg-[#0B0E14] border border-[#7B61FF]/30 text-[#A7B1D8] hover:text-[#F2F5FF] hover:border-[#7B61FF]/60 transition-all"
          title="Reset Progress"
        >
          <RotateCcw className="w-3 h-3 md:w-4 md:h-4" />
        </button>
      </div>
    </>
  );
}
