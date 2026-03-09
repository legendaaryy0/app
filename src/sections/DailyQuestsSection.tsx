import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Dumbbell, Utensils, PenLine, Droplets, Check, Star, Sparkles } from 'lucide-react';
import type { Quest, MysteryTask } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface DailyQuestsSectionProps {
  quests: Quest[];
  mysteryTask: MysteryTask | null;
  mysteryTaskCompleted: boolean;
  onCompleteQuest: (questId: string) => void;
  onCompleteMysteryTask: () => void;
}

export function DailyQuestsSection({ 
  quests, 
  mysteryTask, 
  mysteryTaskCompleted,
  onCompleteQuest, 
  onCompleteMysteryTask 
}: DailyQuestsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const questItemsRef = useRef<HTMLDivElement>(null);
  const mysteryRef = useRef<HTMLDivElement>(null);
  const bonusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const panel = panelRef.current;
    const questItems = questItemsRef.current;
    const mystery = mysteryRef.current;
    const bonus = bonusRef.current;

    if (!section || !header || !panel || !questItems || !bonus) return;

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
        .fromTo(panel,
          { y: '90vh', scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(header,
          { y: -40, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.05
        )
        .fromTo(questItems.children,
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.08
        );

      if (mystery) {
        scrollTl.fromTo(mystery,
          { x: '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.15
        );
      }

      scrollTl.fromTo(bonus,
        { y: '30vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // EXIT (70-100%)
      scrollTl
        .fromTo(panel,
          { y: 0, opacity: 1 },
          { y: '-70vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(header,
          { y: 0, opacity: 1 },
          { y: -20, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(questItems.children,
          { x: 0, opacity: 1 },
          { x: '60vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        );

      if (mystery) {
        scrollTl.fromTo(mystery,
          { x: 0, opacity: 1 },
          { x: '-40vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
      }

      scrollTl.fromTo(bonus,
        { y: 0, opacity: 1 },
        { y: '20vh', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const questIcons: Record<string, React.ElementType> = {
    'bible-reading': BookOpen,
    'workout': Dumbbell,
    'eat-clean': Utensils,
    'journal': PenLine,
    'no-soda': Droplets,
  };

  const completedCount = quests.filter(q => q.completed).length;
  const totalXp = quests.reduce((sum, q) => sum + q.xpReward, 0);
  const allCompleted = completedCount === quests.length;

  return (
    <section
      ref={sectionRef}
      className="relative w-screen h-screen overflow-hidden z-20"
      style={{ background: '#05060B' }}
    >
      {/* Header */}
      <div
        ref={headerRef}
        className="absolute left-1/2 top-[8%] md:top-[10%] -translate-x-1/2 text-center z-20"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-[#F2F5FF] text-glow-violet">
          DAILY QUESTS
        </h2>
        <p className="text-xs md:text-sm text-[#A7B1D8] mt-1 md:mt-2">
          {completedCount}/{quests.length} Completed • {totalXp} XP Available
        </p>
      </div>

      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[95vw] md:w-[min(90vw,1200px)] flex flex-col md:flex-row gap-4 md:gap-6 z-10">
        {/* Quest Panel */}
        <div
          ref={panelRef}
          className="flex-1 solo-panel max-h-[55vh] md:max-h-[65vh] overflow-auto"
        >
          <div ref={questItemsRef} className="p-4 md:p-6 lg:p-8 space-y-2 md:space-y-3">
            {quests.map((quest) => {
              const Icon = questIcons[quest.id] || Star;
              return (
                <div
                  key={quest.id}
                  className={`quest-item ${quest.completed ? 'completed' : ''} p-3 md:p-4`}
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      quest.completed 
                        ? 'bg-[#27FB5F]/20' 
                        : 'bg-[#7B61FF]/20'
                    }`}>
                      <Icon className={`w-4 h-4 md:w-5 md:h-5 ${
                        quest.completed ? 'text-[#27FB5F]' : 'text-[#7B61FF]'
                      }`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className={`font-heading font-semibold text-xs md:text-sm ${
                        quest.completed ? 'text-[#27FB5F] line-through' : 'text-[#F2F5FF]'
                      }`}>
                        {quest.title}
                      </h3>
                      <p className="text-[10px] md:text-xs text-[#A7B1D8] truncate">{quest.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
                    <span className="text-[#00F0FF] font-stats font-semibold text-xs md:text-sm">
                      +{quest.xpReward}
                    </span>
                    <button
                      onClick={() => !quest.completed && onCompleteQuest(quest.id)}
                      disabled={quest.completed}
                      className={`solo-checkbox w-5 h-5 md:w-6 md:h-6 ${quest.completed ? 'checked' : ''}`}
                    >
                      {quest.completed && <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* XP Total */}
          <div className="px-4 md:px-8 pb-4 md:pb-6 text-right">
            <p className="text-[10px] md:text-xs text-[#A7B1D8] uppercase tracking-wider">Daily Total</p>
            <p className="text-xl md:text-2xl font-stats font-bold text-[#00F0FF]">
              +{quests.filter(q => q.completed).reduce((sum, q) => sum + q.xpReward, 0)} XP
            </p>
          </div>
        </div>

        {/* Mystery Task Panel */}
        {mysteryTask && (
          <div
            ref={mysteryRef}
            className="w-full md:w-[280px] lg:w-[320px] solo-panel-cyan p-4 md:p-6"
          >
            <div className="flex items-center gap-2 mb-3 md:mb-4">
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-[#00F0FF]" />
              <p className="text-xs md:text-sm font-heading tracking-wider text-[#00F0FF]">
                MYSTERY TASK
              </p>
            </div>
            
            <div className={`p-3 md:p-4 rounded-lg border ${
              mysteryTaskCompleted 
                ? 'bg-[#27FB5F]/10 border-[#27FB5F]/30' 
                : 'bg-[#0B0E14] border-[#00F0FF]/30'
            }`}>
              <h3 className={`font-heading font-semibold text-sm md:text-base mb-1 md:mb-2 ${
                mysteryTaskCompleted ? 'text-[#27FB5F] line-through' : 'text-[#F2F5FF]'
              }`}>
                {mysteryTask.title}
              </h3>
              <p className="text-xs text-[#A7B1D8] mb-3 md:mb-4">{mysteryTask.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-[#00F0FF] font-stats font-semibold text-sm">
                  +{mysteryTask.xpReward} XP
                </span>
                <button
                  onClick={() => !mysteryTaskCompleted && onCompleteMysteryTask()}
                  disabled={mysteryTaskCompleted}
                  className={`solo-checkbox w-5 h-5 md:w-6 md:h-6 ${mysteryTaskCompleted ? 'checked' : ''}`}
                >
                  {mysteryTaskCompleted && <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />}
                </button>
              </div>
            </div>
            
            <p className="text-[10px] text-[#A7B1D8] mt-3 md:mt-4 text-center">
              The System has issued a special challenge
            </p>
          </div>
        )}
      </div>

      {/* Bonus Banner */}
      <div
        ref={bonusRef}
        className={`absolute left-1/2 top-[88%] md:top-[86%] -translate-x-1/2 px-4 md:px-8 py-3 md:py-4 rounded-xl transition-all duration-500 w-[90vw] md:w-auto text-center ${
          allCompleted
            ? 'bg-gradient-to-r from-[#27FB5F]/30 to-[#00F0FF]/30 border border-[#27FB5F]/50'
            : 'solo-panel'
        }`}
      >
        <div className="flex items-center justify-center gap-2 md:gap-3">
          <Star className={`w-4 h-4 md:w-5 md:h-5 ${allCompleted ? 'text-[#27FB5F]' : 'text-[#7B61FF]'}`} />
          <span className={`font-heading font-semibold text-xs md:text-sm ${
            allCompleted ? 'text-[#27FB5F]' : 'text-[#F2F5FF]'
          }`}>
            {allCompleted 
              ? 'BONUS UNLOCKED: +50 XP!' 
              : 'Complete All Quests → Bonus +50 XP'}
          </span>
        </div>
      </div>
    </section>
  );
}
