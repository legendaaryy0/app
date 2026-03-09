import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Check, Clock, RotateCcw, Dumbbell, ChevronLeft, ChevronRight } from 'lucide-react';
import { WORKOUT_ROUTINES, type WorkoutExercise } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface WorkoutSectionProps {
  onCompleteWorkout: () => void;
}

export function WorkoutSection({ onCompleteWorkout }: WorkoutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [selectedRoutineIndex, setSelectedRoutineIndex] = useState(0);
  const selectedRoutine = WORKOUT_ROUTINES[selectedRoutineIndex];
  const [exercises, setExercises] = useState<WorkoutExercise[]>(
    WORKOUT_ROUTINES[0].exercises.map(e => ({ ...e, completed: false }))
  );
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);

  useEffect(() => {
    // Reset exercises when routine changes
    setExercises(selectedRoutine.exercises.map(e => ({ ...e, completed: false })));
    setIsWorkoutActive(false);
  }, [selectedRoutineIndex, selectedRoutine]);

  useEffect(() => {
    const section = sectionRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    const button = buttonRef.current;

    if (!section || !leftPanel || !rightPanel || !button) return;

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
        .fromTo(leftPanel,
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(rightPanel,
          { x: '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(leftPanel.querySelectorAll('.exercise-row'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.1
        )
        .fromTo(button,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'none' },
          0.18
        );

      // EXIT (70-100%)
      scrollTl
        .fromTo(leftPanel,
          { x: 0, opacity: 1 },
          { x: '-40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(rightPanel,
          { x: 0, opacity: 1 },
          { x: '40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(button,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleExercise = (exerciseId: string) => {
    setExercises(prev =>
      prev.map(e =>
        e.id === exerciseId ? { ...e, completed: !e.completed } : e
      )
    );
  };

  const allCompleted = exercises.every(e => e.completed);

  const handleCompleteWorkout = () => {
    if (allCompleted) {
      onCompleteWorkout();
    }
  };

  const nextRoutine = () => {
    setSelectedRoutineIndex((prev) => (prev + 1) % WORKOUT_ROUTINES.length);
  };

  const prevRoutine = () => {
    setSelectedRoutineIndex((prev) => (prev - 1 + WORKOUT_ROUTINES.length) % WORKOUT_ROUTINES.length);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-screen h-screen overflow-hidden z-30"
      style={{ background: '#05060B' }}
    >
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[95vw] md:w-[min(90vw,1100px)] flex flex-col md:flex-row gap-4 md:gap-6 z-10">
        {/* Left Panel - Routine List */}
        <div
          ref={leftPanelRef}
          className="flex-1 solo-panel max-h-[55vh] md:max-h-[70vh] overflow-auto"
        >
          <div className="p-4 md:p-6 lg:p-8">
            {/* Header with Navigation */}
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <button 
                onClick={prevRoutine}
                className="p-2 rounded-lg bg-[#0B0E14] border border-[#7B61FF]/30 text-[#7B61FF] hover:bg-[#7B61FF]/20 transition-all"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              
              <div className="text-center">
                <p className="text-[10px] md:text-xs font-heading tracking-[0.2em] text-[#A7B1D8] mb-1">
                  TRAINING
                </p>
                <h2 className="text-lg md:text-xl lg:text-2xl font-heading font-bold text-[#F2F5FF]">
                  {selectedRoutine.name}
                </h2>
              </div>
              
              <button 
                onClick={nextRoutine}
                className="p-2 rounded-lg bg-[#0B0E14] border border-[#7B61FF]/30 text-[#7B61FF] hover:bg-[#7B61FF]/20 transition-all"
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>

            {/* Exercise List */}
            <div className="space-y-2 md:space-y-3">
              {exercises.map((exercise, index) => (
                <div
                  key={exercise.id}
                  className={`exercise-row flex items-center justify-between p-3 md:p-4 rounded-lg transition-all duration-300 ${
                    exercise.completed
                      ? 'bg-[#27FB5F]/10 border border-[#27FB5F]/30'
                      : 'bg-[#0B0E14] border border-[#7B61FF]/20'
                  }`}
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-stats font-bold flex-shrink-0 ${
                      exercise.completed
                        ? 'bg-[#27FB5F]/30 text-[#27FB5F]'
                        : 'bg-[#7B61FF]/30 text-[#7B61FF]'
                    }`}>
                      {exercise.completed ? (
                        <Check className="w-3 h-3 md:w-4 md:h-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className={`font-heading font-semibold text-xs md:text-sm ${
                        exercise.completed ? 'text-[#27FB5F] line-through' : 'text-[#F2F5FF]'
                      }`}>
                        {exercise.name}
                      </h3>
                      <p className="text-[10px] md:text-xs text-[#A7B1D8]">
                        {exercise.sets} sets × {exercise.reps} {exercise.duration ? 'sec' : 'reps'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleExercise(exercise.id)}
                    className={`solo-checkbox w-5 h-5 md:w-6 md:h-6 ${exercise.completed ? 'checked' : ''}`}
                  >
                    {exercise.completed && <Check className="w-3 h-3 md:w-4 md:h-4 text-white" />}
                  </button>
                </div>
              ))}
            </div>

            {/* Start/Complete Button */}
            <button
              ref={buttonRef}
              onClick={() => {
                if (!isWorkoutActive) {
                  setIsWorkoutActive(true);
                } else if (allCompleted) {
                  handleCompleteWorkout();
                }
              }}
              className={`mt-4 md:mt-6 w-full py-3 md:py-4 rounded-lg font-heading font-semibold text-xs md:text-sm tracking-wider uppercase transition-all duration-300 ${
                allCompleted
                  ? 'solo-btn-cyan'
                  : isWorkoutActive
                  ? 'solo-btn opacity-50'
                  : 'solo-btn'
              }`}
            >
              {!isWorkoutActive ? (
                <span className="flex items-center justify-center gap-2">
                  <Play className="w-4 h-4" />
                  Start Workout
                </span>
              ) : allCompleted ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" />
                  Complete Workout
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <RotateCcw className="w-4 h-4 animate-spin" />
                  In Progress...
                </span>
              )}
            </button>

            {/* Reward Info */}
            <div className="mt-3 md:mt-4 text-center">
              <p className="text-[10px] md:text-xs text-[#A7B1D8]">
                Reward: <span className="text-[#00F0FF]">+{selectedRoutine.xpReward} XP</span>
                {' • '}
                <span className="text-[#7B61FF]">+{selectedRoutine.statBoost.amount} {selectedRoutine.statBoost.stat}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel - Exercise Demo */}
        <div
          ref={rightPanelRef}
          className="w-full md:w-[300px] lg:w-[380px] h-[200px] md:h-auto solo-panel-cyan flex items-center justify-center"
        >
          <div className="text-center p-4 md:p-8">
            <div className="w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 mx-auto mb-3 md:mb-6 rounded-full bg-gradient-to-br from-[#7B61FF]/30 to-[#00F0FF]/20 flex items-center justify-center border-2 border-[#00F0FF]/50 animate-pulse-glow">
              <Dumbbell className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 text-[#00F0FF]" />
            </div>
            <h3 className="text-base md:text-lg lg:text-xl font-heading font-bold text-[#F2F5FF] mb-1 md:mb-2">
              Bodyweight Training
            </h3>
            <p className="text-xs md:text-sm text-[#A7B1D8] mb-2 md:mb-4 px-4">
              Complete all exercises to earn XP and boost your Strength
            </p>
            <div className="flex items-center justify-center gap-2 text-[#00F0FF]">
              <Clock className="w-3 h-3 md:w-4 md:h-4" />
              <span className="font-stats font-semibold text-xs md:text-sm">~20-30 min</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
