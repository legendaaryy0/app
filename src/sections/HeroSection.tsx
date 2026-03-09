import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Zap, Heart, Target, Brain, Dumbbell, TrendingUp } from 'lucide-react';
import type { PlayerData } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  playerData: PlayerData;
  progressPercentage: number;
}

export function HeroSection({ playerData, progressPercentage }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const levelBadgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const avatar = avatarRef.current;
    const stats = statsRef.current;
    const levelBadge = levelBadgeRef.current;
    const cta = ctaRef.current;

    if (!section || !card || !avatar || !stats || !levelBadge || !cta) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ delay: 0.2 });
      
      loadTl
        .fromTo(card, 
          { y: 40, scale: 0.98, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' }
        )
        .fromTo(avatar,
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.6)' },
          '-=0.4'
        )
        .fromTo(levelBadge,
          { y: -20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(stats.children,
          { width: 0, opacity: 0 },
          { width: '100%', opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo(cta,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.3'
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([card, avatar, stats, levelBadge, cta], { 
              opacity: 1, 
              x: 0, 
              y: 0,
              scale: 1 
            });
          }
        }
      });

      scrollTl
        .fromTo(card,
          { y: 0, opacity: 1 },
          { y: '-22vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(avatar,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(stats,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(levelBadge,
          { y: 0, opacity: 1 },
          { y: '-10vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(cta,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const statIcons = {
    strength: Dumbbell,
    endurance: Zap,
    faith: Heart,
    discipline: Target,
    focus: Brain,
  };

  const getXpProgress = () => {
    const levels: Record<number, number> = {
      1: 0, 2: 100, 3: 250, 4: 500, 5: 850,
      6: 1300, 7: 1850, 8: 2500, 9: 3250, 10: 4100,
    };
    const currentLevelXp = levels[playerData.level] || 0;
    const nextLevelXp = levels[playerData.level + 1] || levels[10];
    const xpInLevel = playerData.xp - currentLevelXp;
    const xpNeeded = nextLevelXp - currentLevelXp;
    return Math.min((xpInLevel / xpNeeded) * 100, 100);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-screen h-screen overflow-hidden z-10"
      style={{ background: 'linear-gradient(180deg, #05060B 0%, #0B0E14 100%)' }}
    >
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#7B61FF] opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Level Badge */}
      <div
        ref={levelBadgeRef}
        className="absolute left-1/2 top-[8%] md:top-[10%] -translate-x-1/2 z-20"
      >
        <div className="level-badge text-glow-violet text-xs md:text-sm">
          {playerData.profile.title} • LEVEL {playerData.level}
        </div>
      </div>

      {/* Main Player Card */}
      <div
        ref={cardRef}
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[92vw] md:w-[min(84vw,1100px)] h-auto md:h-[min(72vh,560px)] solo-panel z-10"
      >
        <div className="flex flex-col md:flex-row h-full p-4 md:p-8 lg:p-12">
          {/* Avatar Section */}
          <div ref={avatarRef} className="flex-shrink-0 flex items-center justify-center md:justify-start mb-6 md:mb-0">
            <div className="relative">
              {/* Rotating Ring */}
              <div className="absolute inset-0 animate-rotate-slow">
                <svg className="w-[160px] h-[160px] md:w-[220px] md:h-[220px] lg:w-[260px] lg:h-[260px]" viewBox="0 0 260 260">
                  <circle
                    cx="130"
                    cy="130"
                    r="125"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    strokeDasharray="20 10"
                    opacity="0.6"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7B61FF" />
                      <stop offset="100%" stopColor="#00F0FF" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              
              {/* Avatar Circle */}
              <div className="relative w-[120px] h-[120px] md:w-[180px] md:h-[180px] lg:w-[220px] lg:h-[220px] rounded-full bg-gradient-to-br from-[#7B61FF]/30 to-[#00F0FF]/20 flex items-center justify-center border-2 border-[#7B61FF]/50 m-5 md:m-10">
                <User className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 text-[#7B61FF]" />
              </div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-[#7B61FF]/20 blur-3xl -z-10" />
            </div>
          </div>

          {/* Player Info Section */}
          <div className="flex-1 md:ml-8 lg:ml-12 flex flex-col justify-between">
            {/* Header */}
            <div className="text-center md:text-left">
              <p className="text-[10px] md:text-xs font-heading tracking-[0.2em] text-[#A7B1D8] mb-1 md:mb-2">
                HUNTER PROFILE
              </p>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-[#F2F5FF] mb-1 md:mb-2">
                {playerData.profile.name}
              </h1>
              <p className="text-xs md:text-sm text-[#A7B1D8]">
                90-Day Ascension • Day {playerData.day}/{playerData.totalDays}
              </p>
              
              {/* Progress */}
              <div className="mt-3 md:mt-4 flex items-center gap-2 justify-center md:justify-start">
                <TrendingUp className="w-4 h-4 text-[#27FB5F]" />
                <div className="flex-1 max-w-[200px] h-2 bg-[#0B0E14] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#7B61FF] to-[#00F0FF]"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <span className="text-xs text-[#A7B1D8]">{progressPercentage}%</span>
              </div>
            </div>

            {/* XP Bar */}
            <div className="my-4 md:my-6">
              <div className="flex justify-between text-xs md:text-sm mb-2">
                <span className="text-[#A7B1D8] font-heading">EXPERIENCE</span>
                <span className="text-[#00F0FF] font-stats font-semibold">{playerData.xp} XP</span>
              </div>
              <div className="xp-bar h-2 md:h-3">
                <div 
                  className="xp-bar-fill"
                  style={{ width: `${getXpProgress()}%` }}
                />
              </div>
            </div>

            {/* Stats Grid */}
            <div ref={statsRef} className="grid grid-cols-5 gap-2 md:gap-3 lg:gap-4">
              {Object.entries(playerData.stats).map(([stat, value]) => {
                const Icon = statIcons[stat as keyof typeof statIcons];
                return (
                  <div key={stat} className="text-center">
                    <div className="flex items-center justify-center mb-1 md:mb-2">
                      <Icon className="w-3 h-3 md:w-4 md:h-4 text-[#7B61FF]" />
                    </div>
                    <p className="text-[8px] md:text-xs text-[#A7B1D8] uppercase tracking-wider mb-0.5 md:mb-1">
                      {stat.slice(0, 4)}
                    </p>
                    <p className="text-lg md:text-xl lg:text-2xl font-stats font-bold text-[#F2F5FF]">
                      {value}
                    </p>
                    <div className="stat-bar h-1 md:h-2 mt-1 md:mt-2">
                      <div 
                        className="stat-bar-fill"
                        style={{ width: `${Math.min((value / 50) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div
        ref={ctaRef}
        className="absolute left-1/2 top-[88%] md:top-[90%] -translate-x-1/2 text-center z-20"
      >
        <button className="solo-btn text-xs md:text-sm mb-2 md:mb-4">
          Enter the System
        </button>
        <p className="text-[10px] md:text-xs text-[#A7B1D8]">
          Scroll to begin today's quests
        </p>
      </div>
    </section>
  );
}
