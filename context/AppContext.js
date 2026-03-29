import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { loadProfile, saveProfile, loadMeals, loadStreak, loadWorkoutHistory, isOnboardingComplete } from '../utils/storage';

const AppContext = createContext();

const initialState = {
  isLoading: true,
  onboardingComplete: false,
  profile: {
    name: '',
    height: 163,
    weight: 78,
    age: 27,
    gender: 'male',
    goalWeight: 70,
    goal: 'lose',       // lose, gain, maintain, health
    equipment: 'none',  // none, dumbbell, kettlebell, gym
    trainingDays: [0, 1, 3, 5], // Sun=0, Mon=1, ...
    reminder: true,
    equipmentTags: [],
  },
  todaysMeals: { breakfast: [], lunch: [], dinner: [], snacks: [] },
  workoutHistory: [],
  streak: 0,
  activeWorkout: null,
  macroTargets: { calories: 1640, protein: 120, carbs: 180, fat: 54 },
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ONBOARDING_COMPLETE':
      return { ...state, onboardingComplete: action.payload };
    case 'SET_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.payload } };
    case 'SET_TODAYS_MEALS':
      return { ...state, todaysMeals: action.payload };
    case 'ADD_MEAL':
      const { mealType, food } = action.payload;
      return {
        ...state,
        todaysMeals: {
          ...state.todaysMeals,
          [mealType]: [...state.todaysMeals[mealType], { ...food, id: Date.now().toString() }],
        },
      };
    case 'REMOVE_MEAL':
      return {
        ...state,
        todaysMeals: {
          ...state.todaysMeals,
          [action.payload.mealType]: state.todaysMeals[action.payload.mealType].filter(
            f => f.id !== action.payload.foodId
          ),
        },
      };
    case 'SET_WORKOUT_HISTORY':
      return { ...state, workoutHistory: action.payload };
    case 'ADD_WORKOUT':
      return { ...state, workoutHistory: [action.payload, ...state.workoutHistory] };
    case 'SET_STREAK':
      return { ...state, streak: action.payload };
    case 'SET_ACTIVE_WORKOUT':
      return { ...state, activeWorkout: action.payload };
    case 'SET_MACRO_TARGETS':
      return { ...state, macroTargets: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      const [profile, onboarded, streak, workoutHistory] = await Promise.all([
        loadProfile(),
        isOnboardingComplete(),
        loadStreak(),
        loadWorkoutHistory(),
      ]);

      if (profile) dispatch({ type: 'SET_PROFILE', payload: profile });
      dispatch({ type: 'SET_ONBOARDING_COMPLETE', payload: onboarded });
      dispatch({ type: 'SET_STREAK', payload: streak || 0 });
      dispatch({ type: 'SET_WORKOUT_HISTORY', payload: workoutHistory || [] });

      // Load today's meals
      const today = new Date().toISOString().split('T')[0];
      const meals = await loadMeals(today);
      dispatch({ type: 'SET_TODAYS_MEALS', payload: meals });
    } catch (e) {
      console.error('Error loading initial data:', e);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }

  async function updateProfile(updates) {
    const newProfile = { ...state.profile, ...updates };
    dispatch({ type: 'SET_PROFILE', payload: updates });
    await saveProfile(newProfile);
  }

  return (
    <AppContext.Provider value={{ state, dispatch, updateProfile }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

export function useTodaysMacros(state) {
  const meals = state.todaysMeals;
  const allFoods = [
    ...meals.breakfast,
    ...meals.lunch,
    ...meals.dinner,
    ...meals.snacks,
  ];

  return allFoods.reduce(
    (acc, food) => ({
      calories: acc.calories + (food.caloriesPerServing || 0) * (food.servings || 1),
      protein: acc.protein + (food.protein || 0) * (food.servings || 1),
      carbs: acc.carbs + (food.carbs || 0) * (food.servings || 1),
      fat: acc.fat + (food.fat || 0) * (food.servings || 1),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}
