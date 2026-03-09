import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Dumbbell, Target, ArrowUp, Sparkles, Sword } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function FinalCTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const cards = cardsRef.current;

    if (!section || !headline || !subheadline || !cta || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(headline,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 1,
          }
        }
      );

      gsap.fromTo(subheadline,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 1,
          }
        }
      );

      gsap.fromTo(cta,
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 1,
          }
        }
      );

      gsap.fromTo(cards.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 50%',
            end: 'top 20%',
            scrub: 1,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden z-[70] py-16 md:py-20"
      style={{ background: '#05060B' }}
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[800px] md:h-[800px] rounded-full bg-[#7B61FF]/10 blur-[100px] md:blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 flex flex-col items-center justify-center min-h-screen">
        {/* Icon */}
        <div className="w-12 h-12 md:w-16 md:h-16 mb-4 md:mb-6 rounded-full bg-gradient-to-br from-[#7B61FF]/30 to-[#00F0FF]/20 flex items-center justify-center border-2 border-[#7B61FF]/50">
          <Sword className="w-6 h-6 md:w-8 md:h-8 text-[#7B61FF]" />
        </div>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="text-2xl md:text-4xl lg:text-6xl font-heading font-bold text-center text-[#F2F5FF] text-glow-violet mb-3 md:mb-4 px-4"
        >
          90 DAYS. ONE SYSTEM.
          <br />
          <span className="text-[#00F0FF]">A NEW YOU.</span>
        </h2>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-sm md:text-lg lg:text-xl text-[#A7B1D8] text-center max-w-2xl mb-6 md:mb-10 px-4"
        >
          Track quests, level up your stats, and finish what you start.
          <br className="hidden md:block" />
          The System is watching your progress.
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          onClick={scrollToTop}
          className="solo-btn-cyan text-sm md:text-lg px-6 md:px-10 py-3 md:py-5 mb-10 md:mb-16 animate-pulse-glow"
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
            CONTINUE ASCENSION
          </span>
        </button>

        {/* Summary Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 w-full max-w-4xl px-4"
        >
          {/* Spiritual Growth */}
          <div className="solo-panel p-4 md:p-6 text-center">
            <div className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-3 md:mb-4 rounded-full bg-[#7B61FF]/20 flex items-center justify-center">
              <BookOpen className="w-5 h-5 md:w-7 md:h-7 text-[#7B61FF]" />
            </div>
            <h3 className="text-sm md:text-lg font-heading font-bold text-[#F2F5FF] mb-1 md:mb-2">
              Spiritual Growth
            </h3>
            <p className="text-xs md:text-sm text-[#A7B1D8]">
              Bible + journal + fasting
            </p>
          </div>

          {/* Physical Strength */}
          <div className="solo-panel p-4 md:p-6 text-center">
            <div className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-3 md:mb-4 rounded-full bg-[#00F0FF]/20 flex items-center justify-center">
              <Dumbbell className="w-5 h-5 md:w-7 md:h-7 text-[#00F0FF]" />
            </div>
            <h3 className="text-sm md:text-lg font-heading font-bold text-[#F2F5FF] mb-1 md:mb-2">
              Physical Strength
            </h3>
            <p className="text-xs md:text-sm text-[#A7B1D8]">
              Calisthenics + clean diet
            </p>
          </div>

          {/* Unbreakable Discipline */}
          <div className="solo-panel p-4 md:p-6 text-center">
            <div className="w-10 h-10 md:w-14 md:h-14 mx-auto mb-3 md:mb-4 rounded-full bg-[#FFD600]/20 flex items-center justify-center">
              <Target className="w-5 h-5 md:w-7 md:h-7 text-[#FFD600]" />
            </div>
            <h3 className="text-sm md:text-lg font-heading font-bold text-[#F2F5FF] mb-1 md:mb-2">
              Unbreakable Discipline
            </h3>
            <p className="text-xs md:text-sm text-[#A7B1D8]">
              No soda + daily streaks
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 md:mt-20 text-center px-4">
          <p className="text-[10px] md:text-xs text-[#A7B1D8] mb-3 md:mb-4">
            Built for hunters. Inspired by Solo Leveling.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 mx-auto text-xs md:text-sm text-[#7B61FF] hover:text-[#00F0FF] transition-colors"
          >
            <ArrowUp className="w-3 h-3 md:w-4 md:h-4" />
            Back to Top
          </button>
        </div>
      </div>
    </section>
  );
}
