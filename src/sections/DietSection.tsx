import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Utensils, Flame, Beef, Wheat, Droplets } from 'lucide-react';
import type { DailyMeals } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface DietSectionProps {
  dailyMeals: DailyMeals | null;
  onCompleteMeal: () => void;
}

export function DietSection({ dailyMeals }: DietSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const macroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;
    const macro = macroRef.current;

    if (!section || !header || !cards || !macro) return;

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
        .fromTo(header,
          { y: -30, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(cards.children[0],
          { y: '70vh', rotate: -2, opacity: 0 },
          { y: 0, rotate: 0, opacity: 1, ease: 'none' },
          0.08
        )
        .fromTo(cards.children[1],
          { y: '80vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .fromTo(cards.children[2],
          { y: '70vh', rotate: 2, opacity: 0 },
          { y: 0, rotate: 0, opacity: 1, ease: 'none' },
          0.12
        )
        .fromTo(macro,
          { y: '20vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.18
        );

      // EXIT (70-100%)
      scrollTl
        .fromTo(header,
          { y: 0, opacity: 1 },
          { y: -20, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(cards.children,
          { y: 0, opacity: 1 },
          { y: '-50vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.7
        )
        .fromTo(macro,
          { y: 0, opacity: 1 },
          { y: '15vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const meals = dailyMeals ? [
    { type: 'Breakfast', meal: dailyMeals.breakfast },
    { type: 'Lunch', meal: dailyMeals.lunch },
    { type: 'Dinner', meal: dailyMeals.dinner },
  ] : [];

  const totalMacros = dailyMeals ? {
    protein: meals.reduce((sum, m) => sum + m.meal.protein, 0),
    carbs: meals.reduce((sum, m) => sum + m.meal.carbs, 0),
    fats: meals.reduce((sum, m) => sum + m.meal.fats, 0),
    calories: meals.reduce((sum, m) => sum + m.meal.calories, 0),
  } : { protein: 0, carbs: 0, fats: 0, calories: 0 };

  return (
    <section
      ref={sectionRef}
      className="relative w-screen h-screen overflow-hidden z-40"
      style={{ background: '#05060B' }}
    >
      {/* Header */}
      <div
        ref={headerRef}
        className="absolute left-1/2 top-[8%] md:top-[10%] -translate-x-1/2 text-center z-20"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-[#F2F5FF] text-glow-violet">
          DAILY FUEL
        </h2>
        <p className="text-xs md:text-sm text-[#A7B1D8] mt-1">NIGERIAN BUDGET MEALS</p>
      </div>

      {/* Meal Cards */}
      <div
        ref={cardsRef}
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 flex flex-col md:flex-row gap-3 md:gap-4 lg:gap-6 z-10 w-[95vw] md:w-[min(90vw,1200px)] items-center"
      >
        {meals.map(({ type, meal }) => (
          <div
            key={type}
            className="meal-card w-full md:w-[30%] max-w-[400px]"
          >
            {/* Meal Image Placeholder */}
            <div className="h-24 md:h-32 lg:h-40 bg-gradient-to-br from-[#7B61FF]/20 to-[#00F0FF]/10 flex items-center justify-center border-b border-[#7B61FF]/20">
              <Utensils className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-[#7B61FF]/50" />
            </div>
            
            <div className="p-3 md:p-4 lg:p-6">
              <p className="text-[10px] md:text-xs font-heading tracking-wider text-[#A7B1D8] mb-1">
                {type}
              </p>
              <h3 className="text-sm md:text-base lg:text-lg font-heading font-bold text-[#F2F5FF] mb-2 md:mb-3">
                {meal.name}
              </h3>
              
              {/* Foods List */}
              <ul className="space-y-0.5 md:space-y-1 mb-3 md:mb-4">
                {meal.foods.slice(0, 3).map((food, i) => (
                  <li key={i} className="text-[10px] md:text-xs text-[#A7B1D8] flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#7B61FF] flex-shrink-0" />
                    <span className="truncate">{food}</span>
                  </li>
                ))}
              </ul>
              
              {/* Macros */}
              <div className="flex items-center justify-between pt-2 md:pt-3 border-t border-[#7B61FF]/20">
                <div className="flex items-center gap-1">
                  <Flame className="w-3 h-3 text-[#FFD600]" />
                  <span className="text-[10px] md:text-xs font-stats text-[#A7B1D8]">{meal.calories}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Beef className="w-3 h-3 text-[#27FB5F]" />
                  <span className="text-[10px] md:text-xs font-stats text-[#A7B1D8]">{meal.protein}g</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Macro Summary */}
      <div
        ref={macroRef}
        className="absolute left-1/2 top-[88%] md:top-[86%] -translate-x-1/2 solo-panel px-4 md:px-8 py-3 md:py-4 z-20 w-[95vw] md:w-auto"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-8">
          <div className="flex items-center gap-1 md:gap-2">
            <Flame className="w-3 h-3 md:w-4 md:h-4 text-[#FFD600]" />
            <span className="text-xs md:text-sm text-[#A7B1D8]">
              <span className="font-stats font-semibold text-[#F2F5FF]">{totalMacros.calories}</span> kcal
            </span>
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <Beef className="w-3 h-3 md:w-4 md:h-4 text-[#27FB5F]" />
            <span className="text-xs md:text-sm text-[#A7B1D8]">
              <span className="font-stats font-semibold text-[#F2F5FF]">{totalMacros.protein}g</span> protein
            </span>
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <Wheat className="w-3 h-3 md:w-4 md:h-4 text-[#7B61FF]" />
            <span className="text-xs md:text-sm text-[#A7B1D8]">
              <span className="font-stats font-semibold text-[#F2F5FF]">{totalMacros.carbs}g</span> carbs
            </span>
          </div>
          <div className="flex items-center gap-1 md:gap-2">
            <Droplets className="w-3 h-3 md:w-4 md:h-4 text-[#00F0FF]" />
            <span className="text-xs md:text-sm text-[#A7B1D8]">
              <span className="font-stats font-semibold text-[#F2F5FF]">{totalMacros.fats}g</span> fats
            </span>
          </div>
        </div>
        
        <p className="text-[10px] text-[#A7B1D8] mt-2 md:mt-3 text-center">
          The System has selected these meals for optimal nutrition
        </p>
      </div>
    </section>
  );
}
