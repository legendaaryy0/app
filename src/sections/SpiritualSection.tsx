import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, PenLine, Save, Heart, Lightbulb, Shield, ChevronDown, ChevronUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface DailyVerse {
  day: number;
  reference: string;
  verse: string;
}

interface SpiritualSectionProps {
  dailyVerse: DailyVerse;
  onCompleteBibleReading: () => void;
  onCompleteJournal: (entry: {
    learned: string;
    challenged: string;
    growth: string;
    guardedHeart: boolean;
  }) => void;
}

export function SpiritualSection({ dailyVerse, onCompleteBibleReading, onCompleteJournal }: SpiritualSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const versePanelRef = useRef<HTMLDivElement>(null);
  const journalPanelRef = useRef<HTMLDivElement>(null);

  const [showJournal, setShowJournal] = useState(false);
  const [journalEntry, setJournalEntry] = useState({
    learned: '',
    challenged: '',
    growth: '',
    guardedHeart: false,
  });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const versePanel = versePanelRef.current;
    const journalPanel = journalPanelRef.current;

    if (!section || !versePanel || !journalPanel) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(versePanel,
          { y: '-60vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(journalPanel,
          { y: '70vh', scale: 0.98, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, ease: 'none' },
          0.1
        );

      // EXIT (70-100%)
      scrollTl
        .fromTo(versePanel,
          { y: 0, opacity: 1 },
          { y: '-30vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(journalPanel,
          { y: 0, opacity: 1 },
          { y: '50vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSaveJournal = () => {
    if (journalEntry.learned || journalEntry.challenged || journalEntry.growth) {
      onCompleteJournal(journalEntry);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-screen h-screen overflow-hidden z-50"
      style={{ background: '#05060B' }}
    >
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[95vw] md:w-[min(90vw,1000px)] flex flex-col gap-4 md:gap-6 z-10">
        {/* Verse Panel */}
        <div
          ref={versePanelRef}
          className="solo-panel"
        >
          <div className="p-4 md:p-6 lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-3 md:mb-4">
                  <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-[#7B61FF]" />
                  <p className="text-[10px] md:text-xs font-heading tracking-[0.2em] text-[#A7B1D8]">
                    DAILY VERSE • DAY {dailyVerse.day}
                  </p>
                </div>
                <blockquote className="text-base md:text-xl lg:text-2xl font-heading text-[#F2F5FF] leading-relaxed mb-3 md:mb-4">
                  "{dailyVerse.verse}"
                </blockquote>
                <cite className="text-xs md:text-sm text-[#00F0FF] font-stats not-italic">
                  {dailyVerse.reference}
                </cite>
              </div>
              <button
                onClick={onCompleteBibleReading}
                className="solo-btn text-xs md:text-sm flex-shrink-0 hidden sm:flex"
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="w-3 h-3 md:w-4 md:h-4" />
                  Read
                </span>
              </button>
            </div>
            
            {/* Mobile Read Button */}
            <button
              onClick={onCompleteBibleReading}
              className="solo-btn text-xs w-full mt-4 sm:hidden"
            >
              <span className="flex items-center justify-center gap-2">
                <BookOpen className="w-3 h-3" />
                Mark as Read
              </span>
            </button>
          </div>
        </div>

        {/* Journal Panel */}
        <div
          ref={journalPanelRef}
          className="solo-panel"
        >
          <div className="p-4 md:p-6 lg:p-8">
            {/* Journal Header with Toggle */}
            <button
              onClick={() => setShowJournal(!showJournal)}
              className="w-full flex items-center justify-between mb-3 md:mb-4"
            >
              <div className="flex items-center gap-2">
                <PenLine className="w-4 h-4 md:w-5 md:h-5 text-[#7B61FF]" />
                <p className="text-[10px] md:text-xs font-heading tracking-[0.2em] text-[#A7B1D8]">
                  JOURNAL
                </p>
              </div>
              {showJournal ? (
                <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-[#A7B1D8]" />
              ) : (
                <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-[#A7B1D8]" />
              )}
            </button>

            {/* Journal Form */}
            <div className={`overflow-hidden transition-all duration-500 ${showJournal ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                {/* What did I learn? */}
                <div className="space-y-1 md:space-y-2">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-3 h-3 md:w-4 md:h-4 text-[#FFD600]" />
                    <label className="text-[10px] md:text-xs text-[#A7B1D8]">What did I learn today?</label>
                  </div>
                  <textarea
                    value={journalEntry.learned}
                    onChange={(e) => setJournalEntry(prev => ({ ...prev, learned: e.target.value }))}
                    className="solo-input h-20 md:h-24 resize-none text-xs"
                    placeholder="Write your thoughts..."
                  />
                </div>

                {/* What challenged me? */}
                <div className="space-y-1 md:space-y-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-3 h-3 md:w-4 md:h-4 text-[#00F0FF]" />
                    <label className="text-[10px] md:text-xs text-[#A7B1D8]">What challenged me?</label>
                  </div>
                  <textarea
                    value={journalEntry.challenged}
                    onChange={(e) => setJournalEntry(prev => ({ ...prev, challenged: e.target.value }))}
                    className="solo-input h-20 md:h-24 resize-none text-xs"
                    placeholder="Write your thoughts..."
                  />
                </div>

                {/* How did I grow? */}
                <div className="space-y-1 md:space-y-2">
                  <div className="flex items-center gap-2">
                    <Heart className="w-3 h-3 md:w-4 md:h-4 text-[#27FB5F]" />
                    <label className="text-[10px] md:text-xs text-[#A7B1D8]">How did I grow stronger?</label>
                  </div>
                  <textarea
                    value={journalEntry.growth}
                    onChange={(e) => setJournalEntry(prev => ({ ...prev, growth: e.target.value }))}
                    className="solo-input h-20 md:h-24 resize-none text-xs"
                    placeholder="Write your thoughts..."
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-3 md:mt-4 pt-3 md:pt-4 border-t border-[#7B61FF]/20 gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <button
                    onClick={() => setJournalEntry(prev => ({ ...prev, guardedHeart: !prev.guardedHeart }))}
                    className={`solo-checkbox w-4 h-4 md:w-5 md:h-5 ${journalEntry.guardedHeart ? 'checked' : ''}`}
                  >
                    {journalEntry.guardedHeart && <Shield className="w-3 h-3 text-white" />}
                  </button>
                  <span className="text-xs md:text-sm text-[#A7B1D8]">Did I guard my heart today?</span>
                </label>

                <button
                  onClick={handleSaveJournal}
                  className={`solo-btn text-xs ${isSaved ? 'bg-[#27FB5F]/30 border-[#27FB5F]' : ''}`}
                >
                  <span className="flex items-center gap-2">
                    <Save className="w-3 h-3 md:w-4 md:h-4" />
                    {isSaved ? 'Saved!' : 'Save Entry'}
                  </span>
                </button>
              </div>
            </div>

            {/* Collapsed State Message */}
            {!showJournal && (
              <p className="text-xs text-[#A7B1D8] text-center py-2">
                Tap to open journal and reflect on today's verse
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
