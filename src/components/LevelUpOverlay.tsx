import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import type { PlayerStats } from '@/types';

interface LevelUpOverlayProps {
  level: number;
  statBoosts: Partial<PlayerStats>;
  onComplete: () => void;
}

export function LevelUpOverlay({ level, statBoosts, onComplete }: LevelUpOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const text = textRef.current;
    const stats = statsRef.current;

    if (!overlay || !text || !stats) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(onComplete, 500);
      }
    });

    // Flash background
    tl.fromTo(overlay,
      { backgroundColor: 'rgba(123, 97, 255, 0)' },
      { backgroundColor: 'rgba(123, 97, 255, 0.3)', duration: 0.2, ease: 'power2.out' }
    )
    .to(overlay,
      { backgroundColor: 'rgba(5, 6, 11, 0.95)', duration: 0.3, ease: 'power2.in' }
    );

    // Level Up text animation
    tl.fromTo(text,
      { scale: 0.3, opacity: 0, rotateX: -90 },
      { scale: 1, opacity: 1, rotateX: 0, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.2'
    );

    // Stats animation
    const statEntries = Object.entries(statBoosts).filter(([, value]) => value && value > 0);
    if (statEntries.length > 0) {
      tl.fromTo(stats.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.4, ease: 'power2.out' },
        '-=0.2'
      );
    }

    // Hold and fade out
    tl.to([text, stats],
      { opacity: 0, scale: 0.9, duration: 0.4, delay: 1.5, ease: 'power2.in' }
    );

    return () => {
      tl.kill();
    };
  }, [onComplete, statBoosts]);

  const statNames: Record<string, string> = {
    strength: 'Strength',
    endurance: 'Endurance',
    faith: 'Faith',
    discipline: 'Discipline',
    focus: 'Focus',
  };

  const statEntries = Object.entries(statBoosts).filter(([, value]) => value && value > 0);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
      style={{ perspective: '1000px' }}
    >
      <div className="text-center">
        {/* Level Up Text */}
        <div ref={textRef} className="mb-8">
          <p className="text-sm font-heading tracking-[0.3em] text-[#A7B1D8] mb-4">
            LEVEL UP
          </p>
          <h1 className="text-7xl md:text-9xl font-heading font-bold level-up-text">
            {level}
          </h1>
          <p className="text-lg md:text-xl text-[#00F0FF] mt-4 font-heading">
            Your discipline has increased
          </p>
        </div>

        {/* Stat Boosts */}
        {statEntries.length > 0 && (
          <div ref={statsRef} className="flex justify-center gap-6">
            {statEntries.map(([stat, value]) => (
              <div
                key={stat}
                className="px-4 py-2 rounded-lg bg-[#7B61FF]/20 border border-[#7B61FF]/50"
              >
                <p className="text-xs text-[#A7B1D8] uppercase tracking-wider">
                  {statNames[stat]}
                </p>
                <p className="text-2xl font-stats font-bold text-[#27FB5F]">
                  +{value}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
