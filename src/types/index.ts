// Solo Leveling - Type Definitions

export interface PlayerStats {
  strength: number;
  endurance: number;
  faith: number;
  discipline: number;
  focus: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  statBoost?: {
    stat: keyof PlayerStats;
    amount: number;
  };
  completed: boolean;
  category: 'spiritual' | 'physical' | 'diet' | 'mental' | 'mystery';
  isMystery?: boolean;
}

export interface Streaks {
  bibleReading: number;
  workout: number;
  noSoda: number;
  fasting: number;
}

export interface JournalEntry {
  date: string;
  learned: string;
  challenged: string;
  growth: string;
  guardedHeart: boolean;
}

export interface MealPlan {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  foods: string[];
  mealType: 'breakfast' | 'lunch' | 'dinner';
  budget: '1000' | '2000';
}

export interface DailyMeals {
  breakfast: MealPlan;
  lunch: MealPlan;
  dinner: MealPlan;
  date: string;
}

export interface WorkoutExercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  duration?: number;
  completed: boolean;
}

export interface WorkoutRoutine {
  id: string;
  name: string;
  type: 'push' | 'pull' | 'legs' | 'full';
  exercises: WorkoutExercise[];
  xpReward: number;
  statBoost: {
    stat: keyof PlayerStats;
    amount: number;
  };
}

export interface FastingDay {
  dayOfWeek: number; // 0 = Sunday, 6 = Saturday
  agenda: string[];
  completed: boolean;
  date: string;
}

export interface MysteryTask {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  statBoost: {
    stat: keyof PlayerStats;
    amount: number;
  };
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface SystemMessage {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'reward' | 'mystery';
  timestamp: string;
}

export interface PlayerProfile {
  name: string;
  title: string;
  avatar: number;
  startDay: number;
  joinedDate: string;
}

export interface PlayerData {
  profile: PlayerProfile;
  level: number;
  xp: number;
  day: number;
  totalDays: number;
  stats: PlayerStats;
  quests: Quest[];
  streaks: Streaks;
  journal: JournalEntry[];
  lastLogin: string;
  fastingDays: FastingDay[];
  noSodaToday: boolean;
  dailyMeals: DailyMeals | null;
  mysteryTask: MysteryTask | null;
  mysteryTaskCompleted: boolean;
  systemMessages: SystemMessage[];
  showProfileSetup: boolean;
}

export const XP_LEVELS: Record<number, number> = {
  1: 0, 2: 100, 3: 250, 4: 500, 5: 850,
  6: 1300, 7: 1850, 8: 2500, 9: 3250, 10: 4100,
  11: 5050, 12: 6100, 13: 7250, 14: 8500, 15: 9850,
  16: 11300, 17: 12850, 18: 14500, 19: 16250, 20: 18100,
  21: 20000, 22: 22000, 23: 24100, 24: 26300, 25: 28600,
  26: 31000, 27: 33500, 28: 36100, 29: 38800, 30: 41600,
};

export const HUNTER_TITLES = [
  'E-Rank Hunter',
  'D-Rank Hunter',
  'C-Rank Hunter',
  'B-Rank Hunter',
  'A-Rank Hunter',
  'S-Rank Hunter',
  'National Level Hunter',
  'Shadow Monarch',
];

export const DEFAULT_QUESTS: Quest[] = [
  {
    id: 'bible-reading',
    title: 'Read Bible (30 min)',
    description: 'Spend 30 minutes in Scripture',
    xpReward: 40,
    statBoost: { stat: 'faith', amount: 2 },
    completed: false,
    category: 'spiritual',
  },
  {
    id: 'workout',
    title: 'Workout (Calisthenics)',
    description: 'Complete today\'s bodyweight routine',
    xpReward: 50,
    statBoost: { stat: 'strength', amount: 1 },
    completed: false,
    category: 'physical',
  },
  {
    id: 'eat-clean',
    title: 'Eat Clean (Nigerian Budget)',
    description: 'Follow the meal plan for today',
    xpReward: 30,
    statBoost: { stat: 'endurance', amount: 1 },
    completed: false,
    category: 'diet',
  },
  {
    id: 'journal',
    title: 'Journal Reflection',
    description: 'Write your daily reflections',
    xpReward: 25,
    statBoost: { stat: 'focus', amount: 1 },
    completed: false,
    category: 'mental',
  },
  {
    id: 'no-soda',
    title: 'No Soda Challenge',
    description: 'Avoid soda and sugary drinks today',
    xpReward: 20,
    statBoost: { stat: 'discipline', amount: 1 },
    completed: false,
    category: 'diet',
  },
];

// Expanded Nigerian Meal Library - Realistic Budget Options
export const NIGERIAN_MEAL_LIBRARY: MealPlan[] = [
  // BREAKFAST OPTIONS (₦1000 budget)
  {
    id: 'bf-1',
    name: 'Pap + Akara',
    calories: 380,
    protein: 14,
    carbs: 58,
    fats: 10,
    foods: ['Pap (ogi) - ₦150', 'Akara (5 pieces) - ₦200', 'Small palm oil - ₦50'],
    mealType: 'breakfast',
    budget: '1000',
  },
  {
    id: 'bf-2',
    name: 'Bread + Fried Eggs',
    calories: 450,
    protein: 18,
    carbs: 52,
    fats: 16,
    foods: ['Agege bread - ₦200', '2 Fried eggs - ₦150', 'Butter/margarine - ₦100'],
    mealType: 'breakfast',
    budget: '1000',
  },
  {
    id: 'bf-3',
    name: 'Oats + Milk',
    calories: 320,
    protein: 12,
    carbs: 48,
    fats: 8,
    foods: ['Quaker oats - ₦200', 'Powdered milk - ₦150', 'Sugar - ₦50'],
    mealType: 'breakfast',
    budget: '1000',
  },
  {
    id: 'bf-4',
    name: 'Moi Moi + Pap',
    calories: 420,
    protein: 16,
    carbs: 55,
    fats: 12,
    foods: ['Moi moi (2 wraps) - ₦250', 'Pap - ₦150', 'Palm oil - ₦50'],
    mealType: 'breakfast',
    budget: '1000',
  },
  {
    id: 'bf-5',
    name: 'Indomie + Egg',
    calories: 480,
    protein: 15,
    carbs: 62,
    fats: 18,
    foods: ['Indomie noodles - ₦150', '1 Boiled egg - ₦100', 'Vegetables - ₦100'],
    mealType: 'breakfast',
    budget: '1000',
  },
  // BREAKFAST OPTIONS (₦2000 budget)
  {
    id: 'bf-6',
    name: 'Yam + Egg Sauce',
    calories: 520,
    protein: 18,
    carbs: 68,
    fats: 18,
    foods: ['Boiled yam (3 slices) - ₦300', 'Egg sauce (2 eggs) - ₦250', 'Vegetable oil - ₦100'],
    mealType: 'breakfast',
    budget: '2000',
  },
  {
    id: 'bf-7',
    name: 'Plantain + Beans',
    calories: 580,
    protein: 16,
    carbs: 85,
    fats: 16,
    foods: ['Fried plantain - ₦300', 'Beans - ₦250', 'Palm oil - ₦100'],
    mealType: 'breakfast',
    budget: '2000',
  },

  // LUNCH OPTIONS (₦1000 budget)
  {
    id: 'ln-1',
    name: 'Rice + Beans + Egg',
    calories: 720,
    protein: 26,
    carbs: 95,
    fats: 22,
    foods: ['White rice - ₦250', 'Beans - ₦200', 'Hard-boiled egg - ₦100', 'Stew - ₦150'],
    mealType: 'lunch',
    budget: '1000',
  },
  {
    id: 'ln-2',
    name: 'Eba + Egusi Soup',
    calories: 680,
    protein: 18,
    carbs: 88,
    fats: 26,
    foods: ['Eba (garri) - ₦200', 'Egusi soup - ₦400', 'Palm oil - ₦100'],
    mealType: 'lunch',
    budget: '1000',
  },
  {
    id: 'ln-3',
    name: 'Amala + Ewedu',
    calories: 620,
    protein: 16,
    carbs: 92,
    fats: 18,
    foods: ['Amala - ₦200', 'Ewedu soup - ₦300', 'Stew - ₦150'],
    mealType: 'lunch',
    budget: '1000',
  },
  {
    id: 'ln-4',
    name: 'Spaghetti + Stew',
    calories: 650,
    protein: 14,
    carbs: 98,
    fats: 20,
    foods: ['Spaghetti - ₦200', 'Tomato stew - ₦350', 'Vegetable oil - ₦100'],
    mealType: 'lunch',
    budget: '1000',
  },
  {
    id: 'ln-5',
    name: 'Semo + Vegetable Soup',
    calories: 580,
    protein: 14,
    carbs: 82,
    fats: 22,
    foods: ['Semovita - ₦200', 'Vegetable soup - ₦400', 'Palm oil - ₦100'],
    mealType: 'lunch',
    budget: '1000',
  },
  // LUNCH OPTIONS (₦2000 budget)
  {
    id: 'ln-6',
    name: 'Fufu + Afang Soup',
    calories: 720,
    protein: 20,
    carbs: 95,
    fats: 24,
    foods: ['Fufu - ₦300', 'Afang soup - ₦600', 'Palm oil - ₦150'],
    mealType: 'lunch',
    budget: '2000',
  },
  {
    id: 'ln-7',
    name: 'Pounded Yam + Ogbono',
    calories: 780,
    protein: 16,
    carbs: 105,
    fats: 28,
    foods: ['Pounded yam - ₦400', 'Ogbono soup - ₦600', 'Palm oil - ₦150'],
    mealType: 'lunch',
    budget: '2000',
  },
  {
    id: 'ln-8',
    name: 'Jollof Rice + Chicken',
    calories: 850,
    protein: 32,
    carbs: 95,
    fats: 32,
    foods: ['Jollof rice - ₦400', 'Chicken piece - ₦500', 'Plantain - ₦200'],
    mealType: 'lunch',
    budget: '2000',
  },

  // DINNER OPTIONS (₦1000 budget)
  {
    id: 'dn-1',
    name: 'Garri + Groundnuts',
    calories: 560,
    protein: 18,
    carbs: 72,
    fats: 24,
    foods: ['Garri (cassava flakes) - ₦200', 'Roasted groundnuts - ₦150', 'Sugar - ₦100', 'Water - ₦0'],
    mealType: 'dinner',
    budget: '1000',
  },
  {
    id: 'dn-2',
    name: 'Beans + Plantain',
    calories: 640,
    protein: 20,
    carbs: 88,
    fats: 20,
    foods: ['Beans porridge - ₦350', 'Fried plantain - ₦250', 'Palm oil - ₦100'],
    mealType: 'dinner',
    budget: '1000',
  },
  {
    id: 'dn-3',
    name: 'Boiled Yam + Sauce',
    calories: 520,
    protein: 12,
    carbs: 78,
    fats: 18,
    foods: ['Boiled yam - ₦250', 'Tomato sauce - ₦300', 'Vegetable oil - ₦100'],
    mealType: 'dinner',
    budget: '1000',
  },
  {
    id: 'dn-4',
    name: 'Potato Pottage',
    calories: 480,
    protein: 10,
    carbs: 72,
    fats: 16,
    foods: ['Irish potatoes - ₦300', 'Vegetables - ₦200', 'Palm oil - ₦150'],
    mealType: 'dinner',
    budget: '1000',
  },
  {
    id: 'dn-5',
    name: 'Cocoyam + Soup',
    calories: 540,
    protein: 12,
    carbs: 82,
    fats: 16,
    foods: ['Boiled cocoyam - ₦250', 'Bitterleaf soup - ₦350', 'Palm oil - ₦100'],
    mealType: 'dinner',
    budget: '1000',
  },
  // DINNER OPTIONS (₦2000 budget)
  {
    id: 'dn-6',
    name: 'Wheat + Okra Soup',
    calories: 620,
    protein: 18,
    carbs: 88,
    fats: 18,
    foods: ['Wheat meal - ₦300', 'Okra soup - ₦600', 'Palm oil - ₦150'],
    mealType: 'dinner',
    budget: '2000',
  },
  {
    id: 'dn-7',
    name: 'Tuwo Shinkafa + Miyan Kuka',
    calories: 680,
    protein: 14,
    carbs: 102,
    fats: 22,
    foods: ['Tuwo shinkafa - ₦350', 'Miyan kuka - ₦550', 'Palm oil - ₦150'],
    mealType: 'dinner',
    budget: '2000',
  },
];

export const WORKOUT_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'push-day',
    name: 'PUSH DAY',
    type: 'push',
    xpReward: 50,
    statBoost: { stat: 'strength', amount: 1 },
    exercises: [
      { id: 'pushups', name: 'Push-Ups', sets: 3, reps: 15, completed: false },
      { id: 'squats', name: 'Squats', sets: 3, reps: 20, completed: false },
      { id: 'plank', name: 'Plank', sets: 3, reps: 1, duration: 45, completed: false },
      { id: 'lunges', name: 'Lunges', sets: 3, reps: 12, completed: false },
      { id: 'jumping-jacks', name: 'Jumping Jacks', sets: 3, reps: 30, completed: false },
    ],
  },
  {
    id: 'pull-day',
    name: 'PULL DAY',
    type: 'pull',
    xpReward: 50,
    statBoost: { stat: 'strength', amount: 1 },
    exercises: [
      { id: 'pullups', name: 'Pull-Ups (or Door Rows)', sets: 3, reps: 8, completed: false },
      { id: 'dips', name: 'Chair Dips', sets: 3, reps: 12, completed: false },
      { id: 'superman', name: 'Superman Holds', sets: 3, reps: 1, duration: 30, completed: false },
      { id: 'inverted-rows', name: 'Inverted Rows', sets: 3, reps: 10, completed: false },
      { id: 'arm-circles', name: 'Arm Circles', sets: 3, reps: 20, completed: false },
    ],
  },
  {
    id: 'legs-day',
    name: 'LEGS DAY',
    type: 'legs',
    xpReward: 50,
    statBoost: { stat: 'endurance', amount: 1 },
    exercises: [
      { id: 'jump-squats', name: 'Jump Squats', sets: 3, reps: 15, completed: false },
      { id: 'calf-raises', name: 'Calf Raises', sets: 3, reps: 25, completed: false },
      { id: 'wall-sit', name: 'Wall Sit', sets: 3, reps: 1, duration: 45, completed: false },
      { id: 'glute-bridges', name: 'Glute Bridges', sets: 3, reps: 20, completed: false },
      { id: 'high-knees', name: 'High Knees', sets: 3, reps: 30, completed: false },
    ],
  },
];

// Mystery Tasks - Random daily challenges
export const MYSTERY_TASKS: MysteryTask[] = [
  { id: 'm1', title: 'Cold Shower', description: 'Take a cold shower for discipline', xpReward: 30, statBoost: { stat: 'discipline', amount: 2 }, rarity: 'common' },
  { id: 'm2', title: 'Wake Up Early', description: 'Wake up at 5 AM', xpReward: 25, statBoost: { stat: 'discipline', amount: 1 }, rarity: 'common' },
  { id: 'm3', title: 'Meditation', description: 'Meditate for 15 minutes', xpReward: 20, statBoost: { stat: 'focus', amount: 2 }, rarity: 'common' },
  { id: 'm4', title: 'Read Extra', description: 'Read an extra chapter of the Bible', xpReward: 35, statBoost: { stat: 'faith', amount: 2 }, rarity: 'common' },
  { id: 'm5', title: 'Help Someone', description: 'Do a random act of kindness', xpReward: 40, statBoost: { stat: 'faith', amount: 2 }, rarity: 'rare' },
  { id: 'm6', title: 'Double Workout', description: 'Complete two workout sessions', xpReward: 60, statBoost: { stat: 'strength', amount: 2 }, rarity: 'rare' },
  { id: 'm7', title: 'No Phone', description: 'No social media for 24 hours', xpReward: 45, statBoost: { stat: 'focus', amount: 3 }, rarity: 'rare' },
  { id: 'm8', title: 'Prayer Walk', description: 'Walk and pray for 30 minutes', xpReward: 50, statBoost: { stat: 'faith', amount: 3 }, rarity: 'epic' },
  { id: 'm9', title: 'Fast Intermittently', description: '16:8 intermittent fasting', xpReward: 55, statBoost: { stat: 'discipline', amount: 3 }, rarity: 'epic' },
  { id: 'm10', title: 'Shadow Training', description: 'Train in complete silence for 1 hour', xpReward: 80, statBoost: { stat: 'focus', amount: 4 }, rarity: 'legendary' },
  { id: 'm11', title: 'Memory Verse', description: 'Memorize a new Bible verse', xpReward: 30, statBoost: { stat: 'faith', amount: 1 }, rarity: 'common' },
  { id: 'm12', title: 'Water Challenge', description: 'Drink 3 liters of water', xpReward: 20, statBoost: { stat: 'endurance', amount: 1 }, rarity: 'common' },
];

// 90 Bible Verses - One for each day
export const BIBLE_VERSES_90 = [
  { day: 1, reference: 'Proverbs 4:23', verse: 'Guard your heart above all else, for it determines the course of your life.' },
  { day: 2, reference: 'Philippians 4:13', verse: 'I can do all things through Christ who strengthens me.' },
  { day: 3, reference: '1 Corinthians 6:19-20', verse: 'Do you not know that your bodies are temples of the Holy Spirit? Honor God with your bodies.' },
  { day: 4, reference: 'Romans 12:1', verse: 'Offer your bodies as a living sacrifice, holy and pleasing to God.' },
  { day: 5, reference: 'Galatians 6:9', verse: 'Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.' },
  { day: 6, reference: '1 Timothy 4:8', verse: 'Physical training is of some value, but godliness has value for all things.' },
  { day: 7, reference: 'Colossians 3:23', verse: 'Whatever you do, work at it with all your heart, as working for the Lord.' },
  { day: 8, reference: 'Isaiah 40:31', verse: 'Those who hope in the Lord will renew their strength. They will soar on wings like eagles.' },
  { day: 9, reference: 'James 1:4', verse: 'Let perseverance finish its work so that you may be mature and complete.' },
  { day: 10, reference: '2 Timothy 2:5', verse: 'Similarly, anyone who competes as an athlete does not receive the victor\'s crown except by competing according to the rules.' },
  { day: 11, reference: '1 Peter 5:10', verse: 'The God of all grace will restore you and make you strong, firm and steadfast after you have suffered a little while.' },
  { day: 12, reference: 'Hebrews 12:11', verse: 'No discipline seems pleasant at the time, but painful. Later on, however, it produces a harvest of righteousness and peace.' },
  { day: 13, reference: 'Proverbs 24:5', verse: 'The wise prevail through great power, and those who have knowledge muster their strength.' },
  { day: 14, reference: 'Psalm 18:32', verse: 'It is God who arms me with strength and keeps my way secure.' },
  { day: 15, reference: 'Nehemiah 8:10', verse: 'Do not grieve, for the joy of the Lord is your strength.' },
  { day: 16, reference: 'Ephesians 6:10', verse: 'Finally, be strong in the Lord and in his mighty power.' },
  { day: 17, reference: 'Deuteronomy 31:6', verse: 'Be strong and courageous. Do not be afraid or terrified, for the Lord your God goes with you.' },
  { day: 18, reference: 'Joshua 1:9', verse: 'Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged.' },
  { day: 19, reference: 'Psalm 27:1', verse: 'The Lord is my light and my salvation—whom shall I fear?' },
  { day: 20, reference: 'Romans 8:37', verse: 'In all these things we are more than conquerors through him who loved us.' },
  { day: 21, reference: '1 John 4:4', verse: 'The one who is in you is greater than the one who is in the world.' },
  { day: 22, reference: 'Psalm 31:24', verse: 'Be strong and take heart, all you who hope in the Lord.' },
  { day: 23, reference: '2 Chronicles 15:7', verse: 'But as for you, be strong and do not give up, for your work will be rewarded.' },
  { day: 24, reference: '1 Corinthians 15:58', verse: 'Always give yourselves fully to the work of the Lord, because you know that your labor is not in vain.' },
  { day: 25, reference: 'Psalm 73:26', verse: 'My flesh and my heart may fail, but God is the strength of my heart and my portion forever.' },
  { day: 26, reference: 'Isaiah 41:10', verse: 'So do not fear, for I am with you; do not be dismayed, for I am your God.' },
  { day: 27, reference: 'Matthew 19:26', verse: 'With man this is impossible, but with God all things are possible.' },
  { day: 28, reference: 'Mark 9:23', verse: 'Everything is possible for one who believes.' },
  { day: 29, reference: 'Luke 1:37', verse: 'For no word from God will ever fail.' },
  { day: 30, reference: 'Jeremiah 32:27', verse: 'I am the Lord, the God of all mankind. Is anything too hard for me?' },
  { day: 31, reference: 'Psalm 46:1', verse: 'God is our refuge and strength, an ever-present help in trouble.' },
  { day: 32, reference: 'Exodus 15:2', verse: 'The Lord is my strength and my defense; he has become my salvation.' },
  { day: 33, reference: 'Psalm 28:7', verse: 'The Lord is my strength and my shield; my heart trusts in him, and he helps me.' },
  { day: 34, reference: 'Psalm 118:14', verse: 'The Lord is my strength and my defense; he has become my salvation.' },
  { day: 35, reference: 'Habakkuk 3:19', verse: 'The Sovereign Lord is my strength; he makes my feet like the feet of a deer.' },
  { day: 36, reference: 'Zechariah 4:6', verse: 'Not by might nor by power, but by my Spirit, says the Lord Almighty.' },
  { day: 37, reference: '2 Corinthians 12:9', verse: 'My grace is sufficient for you, for my power is made perfect in weakness.' },
  { day: 38, reference: 'Romans 15:13', verse: 'May the God of hope fill you with all joy and peace as you trust in him.' },
  { day: 39, reference: 'John 16:33', verse: 'In this world you will have trouble. But take heart! I have overcome the world.' },
  { day: 40, reference: 'Romans 5:3-4', verse: 'We glory in our sufferings, because suffering produces perseverance; perseverance, character.' },
  { day: 41, reference: 'James 1:2-3', verse: 'Consider it pure joy whenever you face trials, because the testing of your faith produces perseverance.' },
  { day: 42, reference: '1 Peter 1:6-7', verse: 'These have come so that your faith may be refined like gold.' },
  { day: 43, reference: 'Romans 8:18', verse: 'Our present sufferings are not worth comparing with the glory that will be revealed in us.' },
  { day: 44, reference: '2 Corinthians 4:17', verse: 'Our light and momentary troubles are achieving for us an eternal glory that far outweighs them all.' },
  { day: 45, reference: 'Hebrews 10:36', verse: 'You need to persevere so that when you have done the will of God, you will receive what he has promised.' },
  { day: 46, reference: 'Revelation 3:11', verse: 'I am coming soon. Hold on to what you have, so that no one will take your crown.' },
  { day: 47, reference: 'Luke 21:19', verse: 'Stand firm, and you will win life.' },
  { day: 48, reference: 'Ephesians 3:16', verse: 'Out of his glorious riches he may strengthen you with power through his Spirit in your inner being.' },
  { day: 49, reference: 'Colossians 1:11', verse: 'Being strengthened with all power according to his glorious might so that you may have great endurance and patience.' },
  { day: 50, reference: 'Psalm 29:11', verse: 'The Lord gives strength to his people; the Lord blesses his people with peace.' },
  { day: 51, reference: 'Isaiah 26:4', verse: 'Trust in the Lord forever, for the Lord, the Lord himself, is the Rock eternal.' },
  { day: 52, reference: 'Proverbs 3:5-6', verse: 'Trust in the Lord with all your heart and lean not on your own understanding.' },
  { day: 53, reference: 'Psalm 9:10', verse: 'Those who know your name trust in you, for you, Lord, have never forsaken those who seek you.' },
  { day: 54, reference: 'Psalm 37:5', verse: 'Commit your way to the Lord; trust in him and he will do this.' },
  { day: 55, reference: 'Proverbs 16:3', verse: 'Commit to the Lord whatever you do, and he will establish your plans.' },
  { day: 56, reference: 'Matthew 6:33', verse: 'Seek first his kingdom and his righteousness, and all these things will be given to you as well.' },
  { day: 57, reference: 'Psalm 20:4', verse: 'May he give you the desire of your heart and make all your plans succeed.' },
  { day: 58, reference: 'Jeremiah 29:11', verse: 'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you.' },
  { day: 59, reference: 'Romans 8:28', verse: 'In all things God works for the good of those who love him, who have been called according to his purpose.' },
  { day: 60, reference: 'Genesis 50:20', verse: 'You intended to harm me, but God intended it for good to accomplish what is now being done.' },
  { day: 61, reference: 'Psalm 34:8', verse: 'Taste and see that the Lord is good; blessed is the one who takes refuge in him.' },
  { day: 62, reference: 'Psalm 84:11', verse: 'No good thing does he withhold from those whose walk is blameless.' },
  { day: 63, reference: 'Lamentations 3:25', verse: 'The Lord is good to those whose hope is in him, to the one who seeks him.' },
  { day: 64, reference: 'Nahum 1:7', verse: 'The Lord is good, a refuge in times of trouble. He cares for those who trust in him.' },
  { day: 65, reference: 'Psalm 100:5', verse: 'For the Lord is good and his love endures forever; his faithfulness continues through all generations.' },
  { day: 66, reference: '1 Chronicles 16:34', verse: 'Give thanks to the Lord, for he is good; his love endures forever.' },
  { day: 67, reference: 'Psalm 107:1', verse: 'Give thanks to the Lord, for he is good; his love endures forever.' },
  { day: 68, reference: 'Psalm 118:1', verse: 'Give thanks to the Lord, for he is good; his love endures forever.' },
  { day: 69, reference: 'Psalm 136:1', verse: 'Give thanks to the Lord, for he is good. His love endures forever.' },
  { day: 70, reference: 'James 1:17', verse: 'Every good and perfect gift is from above, coming down from the Father of the heavenly lights.' },
  { day: 71, reference: 'Numbers 6:24-26', verse: 'The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you.' },
  { day: 72, reference: 'Psalm 67:1', verse: 'May God be gracious to us and bless us and make his face shine on us.' },
  { day: 73, reference: 'Psalm 121:7-8', verse: 'The Lord will keep you from all harm—he will watch over your life; the Lord will watch over your coming and going.' },
  { day: 74, reference: 'Deuteronomy 28:6', verse: 'You will be blessed when you come in and blessed when you go out.' },
  { day: 75, reference: 'Psalm 128:1', verse: 'Blessed are all who fear the Lord, who walk in obedience to him.' },
  { day: 76, reference: 'Proverbs 10:22', verse: 'The blessing of the Lord brings wealth, without painful toil for it.' },
  { day: 77, reference: 'Malachi 3:10', verse: 'Test me in this, says the Lord Almighty, and see if I will not throw open the floodgates of heaven.' },
  { day: 78, reference: 'Ephesians 1:3', verse: 'Praise be to the God and Father of our Lord Jesus Christ, who has blessed us in the heavenly realms.' },
  { day: 79, reference: 'John 10:10', verse: 'I have come that they may have life, and have it to the full.' },
  { day: 80, reference: '3 John 1:2', verse: 'Dear friend, I pray that you may enjoy good health and that all may go well with you.' },
  { day: 81, reference: 'Psalm 1:1-3', verse: 'Blessed is the one who does not walk in step with the wicked. That person is like a tree planted by streams of water.' },
  { day: 82, reference: 'Psalm 119:105', verse: 'Your word is a lamp for my feet, a light on my path.' },
  { day: 83, reference: 'Psalm 19:7', verse: 'The law of the Lord is perfect, refreshing the soul. The statutes of the Lord are trustworthy, making wise the simple.' },
  { day: 84, reference: '2 Timothy 3:16-17', verse: 'All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness.' },
  { day: 85, reference: 'Hebrews 4:12', verse: 'For the word of God is alive and active. Sharper than any double-edged sword.' },
  { day: 86, reference: 'Isaiah 55:11', verse: 'My word that goes out from my mouth will not return to me empty, but will accomplish what I desire.' },
  { day: 87, reference: 'Matthew 4:4', verse: 'Man shall not live on bread alone, but on every word that comes from the mouth of God.' },
  { day: 88, reference: 'John 6:35', verse: 'I am the bread of life. Whoever comes to me will never go hungry, and whoever believes in me will never be thirsty.' },
  { day: 89, reference: 'John 15:5', verse: 'I am the vine; you are the branches. If you remain in me and I in you, you will bear much fruit.' },
  { day: 90, reference: 'Revelation 22:21', verse: 'The grace of the Lord Jesus be with God\'s people. Amen.' },
];

// System Messages - The "Someone in charge" feeling
export const SYSTEM_MESSAGES = [
  'The System has detected your presence.',
  'Daily quests have been generated.',
  'Your stats are being monitored.',
  'A new challenge awaits.',
  'The Shadow Monarch observes your progress.',
  'Your dedication has been noted.',
  'The gates are open for those who persist.',
  'Your potential is awakening.',
  'The System recognizes your efforts.',
  'A hunter never stops growing.',
  'Your shadow army grows stronger with each quest.',
  'The dungeon awaits your return.',
  'Level up opportunities detected.',
  'Your discipline is your greatest weapon.',
  'The System rewards consistency.',
];

// Weekly Fasting Agenda
export const FASTING_AGENDA = [
  '5:00 AM - Wake up and pray',
  '6:00 AM - Morning devotion',
  '12:00 PM - Midday prayer (no food)',
  '3:00 PM - Scripture reading',
  '6:00 PM - Breaking fast with light meal',
  '7:00 PM - Evening thanksgiving',
];
