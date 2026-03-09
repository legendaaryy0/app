import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Flame, Check, BookOpen, Dumbbell, Droplets, Moon, Sun, Coffee, BookMarked, Utensils, Church } from 'lucide-react';
import { FASTING_AGENDA } from '@/types';
import type { Streaks, FastingDay } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface FastingSectionProps {
  streaks: Streaks;
  isFastingDay: boolean;
  fastingStatus: FastingDay | undefined;
  onCompleteFasting: () => void;
}

export function FastingSection({ streaks, isFastingDay, fastingStatus, onCompleteFasting }: FastingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const fastingCardRef = useRef<HTMLDivElement>(null);
  const streaksCardRef = useRef<HTMLDivElement>(null);

  const [fastingHours, setFastingHours] = useState(5);
  const [fastingMinutes, setFastingMinutes] = useState(42);
  const [fastingSeconds, setFastingSeconds] = useState(18);
  const [showAgenda, setShowAgenda] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const fastingCard = fastingCardRef.current;
    const streaksCard = streaksCardRef.current;

    if (!section || !fastingCard || !streaksCard) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(fastingCard,
          { x: '-70vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(streaksCard,
          { x: '70vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(streaksCard.querySelectorAll('.streak-row'),
          { x: '10vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.1
        );

      // EXIT (70-100%)
      scrollTl
        .fromTo(fastingCard,
          { x: 0, opacity: 1 },
          { x: '-40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(streaksCard,
          { x: 0, opacity: 1 },
          { x: '40vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  // Timer countdown effect
  useEffect(() => {
    if (fastingStatus?.completed) return;
    
    const interval = setInterval(() => {
      setFastingSeconds(prev => {
        if (prev > 0) return prev - 1;
        setFastingMinutes(m => {
          if (m > 0) return m - 1;
          setFastingHours(h => (h > 0 ? h - 1 : 0));
          return 59;
        });
        return 59;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [fastingStatus?.completed]);

  const streakData = [
    { id: 'bible', label: 'Bible Reading', value: streaks.bibleReading, icon: BookOpen, color: '#7B61FF' },
    { id: 'workout', label: 'Workout', value: streaks.workout, icon: Dumbbell, color: '#00F0FF' },
    { id: 'nosoda', label: 'No Soda', value: streaks.noSoda, icon: Droplets, color: '#27FB5F' },
    { id: 'fasting', label: 'Fasting', value: streaks.fasting, icon: Moon, color: '#FFD600' },
  ];

  const agendaIcons = [Sun, Coffee, BookOpen, BookMarked, Clock, Utensils, Church];

  return (
    <section
      ref={sectionRef}
      className="relative w-screen h-screen overflow-hidden z-[60]"
      style={{ background: '#05060B' }}
    >
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[95vw] md:w-[min(90vw,1100px)] flex flex-col md:flex-row gap-4 md:gap-6 z-10">
        {/* Fasting Card */}
        <div
          ref={fastingCardRef}
          className="flex-1 solo-panel max-h-[55vh] md:max-h-[70vh] overflow-auto"
        >
          <div className="p-4 md:p-6 lg:p-8">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
              <Moon className="w-4 h-4 md:w-5 md:h-5 text-[#FFD600]" />
              <p className="text-[10px] md:text-xs font-heading tracking-[0.2em] text-[#A7B1D8]">
                WEEKLY FAST
              </p>
              {isFastingDay && (
                <span className="ml-auto px-2 py-0.5 rounded-full bg-[#FFD600]/20 text-[#FFD600] text-[10px] md:text-xs">
                  Today
                </span>
              )}
            </div>

            <div className="flex flex-col items-center justify-center">
              {/* Timer */}
              <div className="text-center mb-4 md:mb-6">
                <div className="text-4xl md:text-5xl lg:text-6xl font-stats font-bold text-[#F2F5FF] text-glow-cyan tracking-wider">
                  {String(fastingHours).padStart(2, '0')}:
                  {String(fastingMinutes).padStart(2, '0')}:
                  {String(fastingSeconds).padStart(2, '0')}
                </div>
                <p className="text-xs md:text-sm text-[#A7B1D8] mt-1 md:mt-2">
                  Sunrise to Sunset
                </p>
              </div>

              {/* Fasting Agenda */}
              <div className="w-full mb-4 md:mb-6">
                <button
                  onClick={() => setShowAgenda(!showAgenda)}
                  className="w-full flex items-center justify-between p-2 md:p-3 rounded-lg bg-[#0B0E14] border border-[#7B61FF]/20 mb-2"
                >
                  <span className="text-xs md:text-sm text-[#A7B1D8]">Fasting Agenda</span>
                  <span className="text-[#7B61FF] text-xs">
                    {showAgenda ? 'Hide' : 'Show'}
                  </span>
                </button>
                
                {showAgenda && (
                  <div className="space-y-1 md:space-y-2">
                    {FASTING_AGENDA.map((item, index) => {
                      const Icon = agendaIcons[index] || Clock;
                      return (
                        <div 
                          key={index}
                          className="flex items-center gap-2 md:gap-3 p-2 rounded-lg bg-[#0B0E14]/50"
                        >
                          <Icon className="w-3 h-3 md:w-4 md:h-4 text-[#7B61FF] flex-shrink-0" />
                          <span className="text-[10px] md:text-xs text-[#F2F5FF]">{item}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Complete Button */}
              <button
                onClick={() => onCompleteFasting()}
                disabled={!isFastingDay || fastingStatus?.completed}
                className={`w-full py-3 md:py-4 rounded-lg font-heading font-semibold text-xs md:text-sm tracking-wider uppercase transition-all duration-300 ${
                  fastingStatus?.completed
                    ? 'bg-[#27FB5F]/30 border border-[#27FB5F] text-[#27FB5F]'
                    : !isFastingDay
                    ? 'bg-[#0B0E14] border border-[#7B61FF]/20 text-[#A7B1D8] opacity-50 cursor-not-allowed'
                    : 'solo-btn-cyan'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  {fastingStatus?.completed ? (
                    <>
                      <Check className="w-4 h-4" />
                      Fasting Complete
                    </>
                  ) : !isFastingDay ? (
                    <>
                      <Moon className="w-4 h-4" />
                      Next Fast: Friday
                    </>
                  ) : (
                    <>
                      <Clock className="w-4 h-4" />
                      Mark Complete
                    </>
                  )}
                </span>
              </button>

              {/* Reward Info */}
              <div className="mt-3 md:mt-4 text-center">
                <p className="text-[10px] md:text-xs text-[#A7B1D8] mb-1">Reward</p>
                <p className="text-xs md:text-sm">
                  <span className="text-[#00F0FF] font-stats font-semibold">+80 XP</span>
                  {' • '}
                  <span className="text-[#7B61FF] font-stats font-semibold">+3 Discipline</span>
                  {' • '}
                  <span className="text-[#FFD600] font-stats font-semibold">+3 Faith</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Streaks Card */}
        <div
          ref={streaksCardRef}
          className="flex-1 solo-panel max-h-[55vh] md:max-h-[70vh] overflow-auto"
        >
          <div className="p-4 md:p-6 lg:p-8">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
              <Flame className="w-4 h-4 md:w-5 md:h-5 text-[#FFD600]" />
              <p className="text-[10px] md:text-xs font-heading tracking-[0.2em] text-[#A7B1D8]">
                STREAKS
              </p>
            </div>

            <div className="space-y-2 md:space-y-3">
              {streakData.map((streak) => {
                const Icon = streak.icon;
                return (
                  <div
                    key={streak.id}
                    className="streak-row flex items-center justify-between p-3 md:p-4 rounded-lg bg-[#0B0E14] border border-[#7B61FF]/20"
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <div
                        className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${streak.color}20` }}
                      >
                        <Icon className="w-4 h-4 md:w-5 md:h-5" style={{ color: streak.color }} />
                      </div>
                      <span className="font-heading font-semibold text-xs md:text-sm text-[#F2F5FF]">
                        {streak.label}
                      </span>
                    </div>
                    <div className="streak-flame flex items-center gap-1">
                      <Flame className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="font-stats font-bold text-base md:text-lg">
                        {streak.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total Streak */}
            <div className="mt-4 md:mt-6 pt-3 md:pt-4 border-t border-[#7B61FF]/20 text-center">
              <p className="text-[10px] md:text-xs text-[#A7B1D8]">Total Active Streaks</p>
              <p className="text-2xl md:text-3xl font-stats font-bold text-[#FFD600]">
                {streakData.reduce((sum, s) => sum + s.value, 0)} days
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
