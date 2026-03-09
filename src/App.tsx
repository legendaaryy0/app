import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { usePlayerData } from '@/hooks/usePlayerData';
import { PersistentNav } from '@/components/PersistentNav';
import { LevelUpOverlay } from '@/components/LevelUpOverlay';
import { ProfileSetup } from '@/components/ProfileSetup';
import { HeroSection } from '@/sections/HeroSection';
import { DailyQuestsSection } from '@/sections/DailyQuestsSection';
import { WorkoutSection } from '@/sections/WorkoutSection';
import { DietSection } from '@/sections/DietSection';
import { SpiritualSection } from '@/sections/SpiritualSection';
import { FastingSection } from '@/sections/FastingSection';
import { FinalCTASection } from '@/sections/FinalCTASection';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const {
    playerData,
    isLoaded,
    showLevelUp,
    levelUpStats,
    systemMessage,
    completeQuest,
    completeMysteryTask,
    completeFasting,
    addJournalEntry,
    setupProfile,
    resetData,
    getDailyVerse,
    getProgressPercentage,
    isFastingDay,
    getTodayFastingStatus,
  } = usePlayerData();

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    if (!isLoaded) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, [isLoaded]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#05060B] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-[#7B61FF] border-t-transparent animate-spin" />
          <p className="text-[#A7B1D8] font-heading">The System is initializing...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Vignette */}
      <div className="vignette" />

      {/* Profile Setup Modal */}
      {playerData.showProfileSetup && (
        <ProfileSetup onComplete={setupProfile} />
      )}

      {/* System Message Toast */}
      {systemMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[95] px-6 py-3 rounded-lg bg-[#0B0E14] border border-[#7B61FF]/50 shadow-lg animate-fade-in">
          <p className="text-sm text-[#00F0FF] font-heading">{systemMessage}</p>
        </div>
      )}

      {/* Persistent Navigation */}
      {!playerData.showProfileSetup && (
        <PersistentNav
          profile={playerData.profile}
          day={playerData.day}
          totalDays={playerData.totalDays}
          onReset={resetData}
        />
      )}

      {/* Level Up Overlay */}
      {showLevelUp && (
        <LevelUpOverlay
          level={playerData.level}
          statBoosts={levelUpStats}
          onComplete={() => {}}
        />
      )}

      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero */}
        <HeroSection 
          playerData={playerData}
          progressPercentage={getProgressPercentage()}
        />

        {/* Section 2: Daily Quests */}
        <DailyQuestsSection
          quests={playerData.quests}
          mysteryTask={playerData.mysteryTask}
          mysteryTaskCompleted={playerData.mysteryTaskCompleted}
          onCompleteQuest={completeQuest}
          onCompleteMysteryTask={completeMysteryTask}
        />

        {/* Section 3: Workout */}
        <WorkoutSection
          onCompleteWorkout={() => completeQuest('workout')}
        />

        {/* Section 4: Diet */}
        <DietSection
          dailyMeals={playerData.dailyMeals}
          onCompleteMeal={() => completeQuest('eat-clean')}
        />

        {/* Section 5: Spiritual */}
        <SpiritualSection
          dailyVerse={getDailyVerse()}
          onCompleteBibleReading={() => completeQuest('bible-reading')}
          onCompleteJournal={(entry) => {
            addJournalEntry(entry);
            completeQuest('journal');
          }}
        />

        {/* Section 6: Fasting + Streaks */}
        <FastingSection
          streaks={playerData.streaks}
          isFastingDay={isFastingDay()}
          fastingStatus={getTodayFastingStatus()}
          onCompleteFasting={() => completeFasting(5)}
        />

        {/* Section 7: Final CTA */}
        <FinalCTASection />
      </main>
    </>
  );
}

export default App;
