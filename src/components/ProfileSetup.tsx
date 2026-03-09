import { useState } from 'react';
import { User, ChevronRight, Sword } from 'lucide-react';
import type { PlayerProfile } from '@/types';

interface ProfileSetupProps {
  onComplete: (profile: Partial<PlayerProfile>) => void;
}

export function ProfileSetup({ onComplete }: ProfileSetupProps) {
  const [name, setName] = useState('');
  const [startDay, setStartDay] = useState(1);
  const [step, setStep] = useState(1);

  const handleSubmit = () => {
    onComplete({
      name: name || 'Hunter',
      startDay,
      joinedDate: new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05060B]/95 backdrop-blur-xl p-4">
      <div className="w-full max-w-md solo-panel p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#7B61FF]/30 to-[#00F0FF]/20 flex items-center justify-center border-2 border-[#7B61FF]/50">
            <Sword className="w-8 h-8 text-[#7B61FF]" />
          </div>
          <h2 className="text-2xl font-heading font-bold text-[#F2F5FF] mb-2">
            AWAKENING
          </h2>
          <p className="text-sm text-[#A7B1D8]">
            The System has chosen you
          </p>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-heading tracking-wider text-[#A7B1D8] mb-2">
                YOUR NAME
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7B61FF]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="solo-input pl-12"
                  maxLength={20}
                />
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!name.trim()}
              className="w-full solo-btn disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="flex items-center justify-center gap-2">
                Continue
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-heading tracking-wider text-[#A7B1D8] mb-2">
                STARTING DAY
              </label>
              <p className="text-sm text-[#A7B1D8] mb-4">
                If you\'ve already made progress, select your current day
              </p>
              <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: 18 }, (_, i) => i * 5 + 1).map((day) => (
                  <button
                    key={day}
                    onClick={() => setStartDay(day)}
                    className={`p-3 rounded-lg text-sm font-stats font-semibold transition-all ${
                      startDay === day
                        ? 'bg-[#7B61FF] text-white'
                        : 'bg-[#0B0E14] text-[#A7B1D8] hover:bg-[#7B61FF]/20'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={1}
                max={90}
                value={startDay}
                onChange={(e) => setStartDay(Number(e.target.value))}
                className="w-full mt-4 accent-[#7B61FF]"
              />
              <p className="text-center text-[#00F0FF] font-stats font-bold mt-2">
                Day {startDay}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 rounded-lg border border-[#7B61FF]/30 text-[#A7B1D8] hover:bg-[#7B61FF]/10 transition-all"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 solo-btn-cyan"
              >
                Begin Journey
              </button>
            </div>
          </div>
        )}

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[1, 2].map((s) => (
            <div
              key={s}
              className={`w-2 h-2 rounded-full transition-all ${
                s === step ? 'bg-[#7B61FF] w-6' : 'bg-[#7B61FF]/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
