import { useState, useEffect, useCallback } from 'react';
import type {
  PlayerData,
  PlayerStats,
  Streaks,
  JournalEntry,
  DailyMeals,
  MysteryTask,
  FastingDay,
  PlayerProfile,
} from '@/types';
import {
  DEFAULT_QUESTS,
  XP_LEVELS,
  BIBLE_VERSES_90,
  NIGERIAN_MEAL_LIBRARY,
  MYSTERY_TASKS,
  SYSTEM_MESSAGES,
  HUNTER_TITLES,
} from '@/types';

const DEFAULT_STATS: PlayerStats = {
  strength: 12,
  endurance: 10,
  faith: 8,
  discipline: 11,
  focus: 9,
};

const DEFAULT_STREAKS: Streaks = {
  bibleReading: 0,
  workout: 0,
  noSoda: 0,
  fasting: 0,
};

const DEFAULT_PROFILE: PlayerProfile = {
  name: 'Hunter',
  title: 'E-Rank Hunter',
  avatar: 1,
  startDay: 1,
  joinedDate: new Date().toISOString(),
};

const generateDailyMeals = (date: string): DailyMeals => {
  const breakfastPool = NIGERIAN_MEAL_LIBRARY.filter(m => m.mealType === 'breakfast');
  const lunchPool = NIGERIAN_MEAL_LIBRARY.filter(m => m.mealType === 'lunch');
  const dinnerPool = NIGERIAN_MEAL_LIBRARY.filter(m => m.mealType === 'dinner');
  
  const randomPick = (pool: typeof breakfastPool) => pool[Math.floor(Math.random() * pool.length)];
  
  return {
    breakfast: randomPick(breakfastPool),
    lunch: randomPick(lunchPool),
    dinner: randomPick(dinnerPool),
    date,
  };
};

const generateMysteryTask = (): MysteryTask => {
  const randomIndex = Math.floor(Math.random() * MYSTERY_TASKS.length);
  return MYSTERY_TASKS[randomIndex];
};

const generateSystemMessage = (): string => {
  const randomIndex = Math.floor(Math.random() * SYSTEM_MESSAGES.length);
  return SYSTEM_MESSAGES[randomIndex];
};

const getHunterTitle = (level: number): string => {
  const index = Math.min(Math.floor((level - 1) / 4), HUNTER_TITLES.length - 1);
  return HUNTER_TITLES[index];
};

const initializeFastingDays = (): FastingDay[] => {
  // Initialize fasting days for the week (Friday fasting - day 5)
  const days: FastingDay[] = [];
  for (let i = 0; i < 7; i++) {
    days.push({
      dayOfWeek: i,
      agenda: [],
      completed: false,
      date: '',
    });
  }
  return days;
};

const DEFAULT_PLAYER_DATA: PlayerData = {
  profile: DEFAULT_PROFILE,
  level: 1,
  xp: 0,
  day: 1,
  totalDays: 90,
  stats: DEFAULT_STATS,
  quests: DEFAULT_QUESTS.map(q => ({ ...q, completed: false })),
  streaks: DEFAULT_STREAKS,
  journal: [],
  lastLogin: new Date().toISOString(),
  fastingDays: initializeFastingDays(),
  noSodaToday: false,
  dailyMeals: null,
  mysteryTask: null,
  mysteryTaskCompleted: false,
  systemMessages: [],
  showProfileSetup: true,
};

const STORAGE_KEY = 'solo-leveling-data';

export function usePlayerData() {
  const [playerData, setPlayerData] = useState<PlayerData>(DEFAULT_PLAYER_DATA);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpStats, setLevelUpStats] = useState<Partial<PlayerStats>>({});
  const [systemMessage, setSystemMessage] = useState<string>('');

  // Load data from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const lastLogin = new Date(parsed.lastLogin);
        const today = new Date();
        const isNewDay = lastLogin.toDateString() !== today.toDateString();
        
        if (isNewDay) {
          // Generate new daily content
          const todayStr = today.toISOString();
          parsed.quests = DEFAULT_QUESTS.map(q => ({ ...q, completed: false }));
          parsed.noSodaToday = false;
          parsed.mysteryTask = generateMysteryTask();
          parsed.mysteryTaskCompleted = false;
          parsed.dailyMeals = generateDailyMeals(todayStr);
          parsed.day = Math.min(parsed.day + 1, parsed.totalDays);
          parsed.lastLogin = todayStr;
          
          // Add system message
          const newMessage: typeof parsed.systemMessages[0] = {
            id: Date.now().toString(),
            message: generateSystemMessage(),
            type: 'info',
            timestamp: todayStr,
          };
          parsed.systemMessages = [newMessage, ...(parsed.systemMessages || [])].slice(0, 10);
          
          // Reset fasting for the new week if needed
          const dayOfWeek = today.getDay();
          if (dayOfWeek === 5 && !parsed.fastingDays[5].completed) { // Friday
            parsed.fastingDays[5].agenda = [];
          }
        }
        
        // Ensure profile exists for old data
        if (!parsed.profile) {
          parsed.profile = DEFAULT_PROFILE;
        }
        
        // Ensure daily meals exist
        if (!parsed.dailyMeals) {
          parsed.dailyMeals = generateDailyMeals(parsed.lastLogin);
        }
        
        // Ensure mystery task exists
        if (!parsed.mysteryTask) {
          parsed.mysteryTask = generateMysteryTask();
        }
        
        // Ensure fasting days exist
        if (!parsed.fastingDays) {
          parsed.fastingDays = initializeFastingDays();
        }
        
        // Update title based on level
        parsed.profile.title = getHunterTitle(parsed.level);
        
        setPlayerData(parsed);
        
        // Show system message on load
        if (parsed.systemMessages && parsed.systemMessages.length > 0) {
          setSystemMessage(parsed.systemMessages[0].message);
          setTimeout(() => setSystemMessage(''), 3000);
        }
      } catch (e) {
        console.error('Failed to parse player data:', e);
        // Initialize with default but generate daily content
        const today = new Date();
        const todayStr = today.toISOString();
        setPlayerData({
          ...DEFAULT_PLAYER_DATA,
          dailyMeals: generateDailyMeals(todayStr),
          mysteryTask: generateMysteryTask(),
          lastLogin: todayStr,
        });
      }
    } else {
      // First time user - initialize with daily content
      const today = new Date();
      const todayStr = today.toISOString();
      setPlayerData({
        ...DEFAULT_PLAYER_DATA,
        dailyMeals: generateDailyMeals(todayStr),
        mysteryTask: generateMysteryTask(),
        lastLogin: todayStr,
      });
    }
    setIsLoaded(true);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(playerData));
    }
  }, [playerData, isLoaded]);

  const getXpForNextLevel = useCallback((level: number): number => {
    return XP_LEVELS[level + 1] || XP_LEVELS[30];
  }, []);

  const getXpForCurrentLevel = useCallback((level: number): number => {
    return XP_LEVELS[level] || 0;
  }, []);

  const checkLevelUp = useCallback((newXp: number, currentLevel: number): { leveledUp: boolean; newLevel: number } => {
    let level = currentLevel;
    let leveledUp = false;
    
    while (newXp >= getXpForNextLevel(level) && level < 30) {
      newXp -= getXpForNextLevel(level) - getXpForCurrentLevel(level);
      level++;
      leveledUp = true;
    }
    
    return { leveledUp, newLevel: level };
  }, [getXpForNextLevel, getXpForCurrentLevel]);

  const setupProfile = useCallback((profile: Partial<PlayerProfile>) => {
    setPlayerData(prev => {
      const newProfile = { ...prev.profile, ...profile };
      const startDay = profile.startDay || 1;
      
      return {
        ...prev,
        profile: newProfile,
        day: startDay,
        showProfileSetup: false,
      };
    });
  }, []);

  const addXp = useCallback((amount: number, statBoosts?: Partial<PlayerStats>) => {
    setPlayerData(prev => {
      const newXp = prev.xp + amount;
      const { leveledUp, newLevel } = checkLevelUp(newXp, prev.level);
      
      if (leveledUp) {
        setShowLevelUp(true);
        setLevelUpStats(statBoosts || {});
        setTimeout(() => setShowLevelUp(false), 3000);
      }
      
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        profile: {
          ...prev.profile,
          title: getHunterTitle(newLevel),
        },
        stats: statBoosts ? {
          strength: prev.stats.strength + (statBoosts.strength || 0),
          endurance: prev.stats.endurance + (statBoosts.endurance || 0),
          faith: prev.stats.faith + (statBoosts.faith || 0),
          discipline: prev.stats.discipline + (statBoosts.discipline || 0),
          focus: prev.stats.focus + (statBoosts.focus || 0),
        } : prev.stats,
      };
    });
  }, [checkLevelUp]);

  const completeQuest = useCallback((questId: string) => {
    setPlayerData(prev => {
      const quest = prev.quests.find(q => q.id === questId);
      if (!quest || quest.completed) return prev;
      
      const updatedQuests = prev.quests.map(q =>
        q.id === questId ? { ...q, completed: true } : q
      );
      
      const statBoosts: Partial<PlayerStats> = {};
      if (quest.statBoost) {
        statBoosts[quest.statBoost.stat] = quest.statBoost.amount;
      }
      
      // Update streaks
      const updatedStreaks = { ...prev.streaks };
      if (questId === 'bible-reading') updatedStreaks.bibleReading++;
      if (questId === 'workout') updatedStreaks.workout++;
      if (questId === 'no-soda') updatedStreaks.noSoda++;
      
      // Check if all quests completed for bonus
      const allCompleted = updatedQuests.every(q => q.completed);
      const bonusXp = allCompleted ? 50 : 0;
      
      const newXp = prev.xp + quest.xpReward + bonusXp;
      const { leveledUp, newLevel } = checkLevelUp(newXp, prev.level);
      
      if (leveledUp) {
        setShowLevelUp(true);
        setLevelUpStats(statBoosts);
        setTimeout(() => setShowLevelUp(false), 3000);
      }
      
      return {
        ...prev,
        quests: updatedQuests,
        xp: newXp,
        level: newLevel,
        streaks: updatedStreaks,
        profile: {
          ...prev.profile,
          title: getHunterTitle(newLevel),
        },
        stats: quest.statBoost ? {
          ...prev.stats,
          [quest.statBoost.stat]: prev.stats[quest.statBoost.stat] + quest.statBoost.amount,
        } : prev.stats,
      };
    });
  }, [checkLevelUp]);

  const completeMysteryTask = useCallback(() => {
    setPlayerData(prev => {
      if (!prev.mysteryTask || prev.mysteryTaskCompleted) return prev;
      
      const task = prev.mysteryTask;
      const xpGain = task.xpReward;
      const newXp = prev.xp + xpGain;
      const { leveledUp, newLevel } = checkLevelUp(newXp, prev.level);
      
      const statBoosts = { [task.statBoost.stat]: task.statBoost.amount };
      
      if (leveledUp) {
        setShowLevelUp(true);
        setLevelUpStats(statBoosts);
        setTimeout(() => setShowLevelUp(false), 3000);
      }
      
      // Add system message
      const newMessage = {
        id: Date.now().toString(),
        message: `Mystery task completed: ${task.title}`,
        type: 'reward' as const,
        timestamp: new Date().toISOString(),
      };
      
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        mysteryTaskCompleted: true,
        systemMessages: [newMessage, ...prev.systemMessages].slice(0, 10),
        profile: {
          ...prev.profile,
          title: getHunterTitle(newLevel),
        },
        stats: {
          ...prev.stats,
          [task.statBoost.stat]: prev.stats[task.statBoost.stat] + task.statBoost.amount,
        },
      };
    });
  }, [checkLevelUp]);

  const completeFasting = useCallback((dayOfWeek: number) => {
    setPlayerData(prev => {
      const fastingDay = prev.fastingDays[dayOfWeek];
      if (!fastingDay || fastingDay.completed) return prev;
      
      const updatedFastingDays = [...prev.fastingDays];
      updatedFastingDays[dayOfWeek] = {
        ...fastingDay,
        completed: true,
        date: new Date().toISOString(),
      };
      
      const xpGain = 80;
      const newXp = prev.xp + xpGain;
      const { leveledUp, newLevel } = checkLevelUp(newXp, prev.level);
      
      const statBoosts = { discipline: 3, faith: 3 };
      
      if (leveledUp) {
        setShowLevelUp(true);
        setLevelUpStats(statBoosts);
        setTimeout(() => setShowLevelUp(false), 3000);
      }
      
      // Add system message
      const newMessage = {
        id: Date.now().toString(),
        message: 'Spiritual breakthrough achieved through fasting.',
        type: 'reward' as const,
        timestamp: new Date().toISOString(),
      };
      
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        fastingDays: updatedFastingDays,
        streaks: {
          ...prev.streaks,
          fasting: prev.streaks.fasting + 1,
        },
        systemMessages: [newMessage, ...prev.systemMessages].slice(0, 10),
        profile: {
          ...prev.profile,
          title: getHunterTitle(newLevel),
        },
        stats: {
          ...prev.stats,
          discipline: prev.stats.discipline + 3,
          faith: prev.stats.faith + 3,
        },
      };
    });
  }, [checkLevelUp]);

  const addJournalEntry = useCallback((entry: Omit<JournalEntry, 'date'>) => {
    setPlayerData(prev => {
      const newEntry: JournalEntry = {
        ...entry,
        date: new Date().toISOString(),
      };
      
      // Give XP for journaling
      const xpGain = 25;
      const newXp = prev.xp + xpGain;
      const { leveledUp, newLevel } = checkLevelUp(newXp, prev.level);
      
      const statBoosts = { focus: 1, faith: 1 };
      
      if (leveledUp) {
        setShowLevelUp(true);
        setLevelUpStats(statBoosts);
        setTimeout(() => setShowLevelUp(false), 3000);
      }
      
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        journal: [newEntry, ...prev.journal],
        profile: {
          ...prev.profile,
          title: getHunterTitle(newLevel),
        },
        stats: {
          ...prev.stats,
          focus: prev.stats.focus + 1,
          faith: prev.stats.faith + 1,
        },
      };
    });
  }, [checkLevelUp]);

  const resetData = useCallback(() => {
    if (confirm('Are you sure? This will reset ALL your progress!')) {
      const today = new Date();
      const todayStr = today.toISOString();
      setPlayerData({
        ...DEFAULT_PLAYER_DATA,
        dailyMeals: generateDailyMeals(todayStr),
        mysteryTask: generateMysteryTask(),
        lastLogin: todayStr,
      });
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const getDailyVerse = useCallback(() => {
    const dayIndex = Math.min(playerData.day - 1, 89);
    return BIBLE_VERSES_90[dayIndex];
  }, [playerData.day]);

  const getProgressPercentage = useCallback(() => {
    return Math.round((playerData.day / playerData.totalDays) * 100);
  }, [playerData.day, playerData.totalDays]);

  const getCompletedQuestsCount = useCallback(() => {
    return playerData.quests.filter(q => q.completed).length;
  }, [playerData.quests]);

  const getTotalDailyXp = useCallback(() => {
    return playerData.quests.reduce((total, q) => total + q.xpReward, 0);
  }, [playerData.quests]);

  const isFastingDay = useCallback(() => {
    const today = new Date();
    return today.getDay() === 5; // Friday
  }, []);

  const getTodayFastingStatus = useCallback(() => {
    const today = new Date();
    return playerData.fastingDays[today.getDay()];
  }, [playerData.fastingDays]);

  return {
    playerData,
    isLoaded,
    showLevelUp,
    levelUpStats,
    systemMessage,
    addXp,
    completeQuest,
    completeMysteryTask,
    completeFasting,
    addJournalEntry,
    setupProfile,
    resetData,
    getDailyVerse,
    getProgressPercentage,
    getCompletedQuestsCount,
    getTotalDailyXp,
    getXpForNextLevel,
    getXpForCurrentLevel,
    isFastingDay,
    getTodayFastingStatus,
  };
}
