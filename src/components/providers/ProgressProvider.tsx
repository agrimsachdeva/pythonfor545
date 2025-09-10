'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import toast from 'react-hot-toast';

export interface UserProgress {
  userId: string;
  username: string;
  totalPoints: number;
  completedLessons: string[];
  completedTutorials: string[];
  achievements: Achievement[];
  currentStreak: number;
  lastActivity: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  points: number;
}

interface ProgressState {
  user: UserProgress | null;
  loading: boolean;
  error: string | null;
}

type ProgressAction =
  | { type: 'SET_USER'; payload: UserProgress }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'ADD_POINTS'; payload: number }
  | { type: 'COMPLETE_LESSON'; payload: string }
  | { type: 'COMPLETE_TUTORIAL'; payload: string }
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: Achievement };

const initialState: ProgressState = {
  user: null,
  loading: false,
  error: null,
};

function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, loading: false, error: null };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'ADD_POINTS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          totalPoints: state.user.totalPoints + action.payload,
          lastActivity: new Date(),
        },
      };
    case 'COMPLETE_LESSON':
      if (!state.user || state.user.completedLessons.includes(action.payload)) return state;
      return {
        ...state,
        user: {
          ...state.user,
          completedLessons: [...state.user.completedLessons, action.payload],
          lastActivity: new Date(),
        },
      };
    case 'COMPLETE_TUTORIAL':
      if (!state.user || state.user.completedTutorials.includes(action.payload)) return state;
      return {
        ...state,
        user: {
          ...state.user,
          completedTutorials: [...state.user.completedTutorials, action.payload],
          lastActivity: new Date(),
        },
      };
    case 'UNLOCK_ACHIEVEMENT':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          achievements: [...state.user.achievements, action.payload],
          totalPoints: state.user.totalPoints + action.payload.points,
          lastActivity: new Date(),
        },
      };
    default:
      return state;
  }
}

interface ProgressContextType {
  state: ProgressState;
  completeLesson: (lessonId: string, points: number) => void;
  completeTutorial: (tutorialId: string, points: number) => void;
  addPoints: (points: number) => void;
  unlockAchievement: (achievement: Omit<Achievement, 'unlockedAt'>) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(progressReducer, initialState);

  useEffect(() => {
    // Initialize with demo user for now
    const demoUser: UserProgress = {
      userId: 'demo-user',
      username: 'Python Learner',
      totalPoints: 0,
      completedLessons: [],
      completedTutorials: [],
      achievements: [],
      currentStreak: 0,
      lastActivity: new Date(),
    };
    dispatch({ type: 'SET_USER', payload: demoUser });
  }, []);

  const completeLesson = (lessonId: string, points: number) => {
    dispatch({ type: 'COMPLETE_LESSON', payload: lessonId });
    dispatch({ type: 'ADD_POINTS', payload: points });
    toast.success(`Lesson completed! +${points} points`);
  };

  const completeTutorial = (tutorialId: string, points: number) => {
    dispatch({ type: 'COMPLETE_TUTORIAL', payload: tutorialId });
    dispatch({ type: 'ADD_POINTS', payload: points });
    toast.success(`Tutorial completed! +${points} points`);
  };

  const addPoints = (points: number) => {
    dispatch({ type: 'ADD_POINTS', payload: points });
    toast.success(`+${points} points earned!`);
  };

  const unlockAchievement = (achievement: Omit<Achievement, 'unlockedAt'>) => {
    const fullAchievement: Achievement = {
      ...achievement,
      unlockedAt: new Date(),
    };
    dispatch({ type: 'UNLOCK_ACHIEVEMENT', payload: fullAchievement });
    toast.success(`🏆 Achievement unlocked: ${achievement.title}!`);
  };

  return (
    <ProgressContext.Provider
      value={{
        state,
        completeLesson,
        completeTutorial,
        addPoints,
        unlockAchievement,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
