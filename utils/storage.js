import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER_PROFILE: '@fuelform_profile',
  ONBOARDING_COMPLETE: '@fuelform_onboarded',
  WORKOUT_HISTORY: '@fuelform_workouts',
  MEAL_LOG: '@fuelform_meals',
  WEIGHT_LOG: '@fuelform_weights',
  STREAK: '@fuelform_streak',
  SETTINGS: '@fuelform_settings',
};

export async function saveData(key, data) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving data:', e);
  }
}

export async function loadData(key) {
  try {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error('Error loading data:', e);
    return null;
  }
}

export async function removeData(key) {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error('Error removing data:', e);
  }
}

// User Profile
export async function saveProfile(profile) {
  await saveData(STORAGE_KEYS.USER_PROFILE, profile);
}

export async function loadProfile() {
  return await loadData(STORAGE_KEYS.USER_PROFILE);
}

// Onboarding
export async function setOnboardingComplete() {
  await saveData(STORAGE_KEYS.ONBOARDING_COMPLETE, true);
}

export async function isOnboardingComplete() {
  const result = await loadData(STORAGE_KEYS.ONBOARDING_COMPLETE);
  return result === true;
}

// Workout History
export async function saveWorkout(workout) {
  const history = (await loadData(STORAGE_KEYS.WORKOUT_HISTORY)) || [];
  history.unshift({ ...workout, date: new Date().toISOString() });
  await saveData(STORAGE_KEYS.WORKOUT_HISTORY, history);
}

export async function loadWorkoutHistory() {
  return (await loadData(STORAGE_KEYS.WORKOUT_HISTORY)) || [];
}

// Meal Logs — organized by date
export async function saveMeal(dateStr, mealType, food) {
  const allMeals = (await loadData(STORAGE_KEYS.MEAL_LOG)) || {};
  if (!allMeals[dateStr]) {
    allMeals[dateStr] = { breakfast: [], lunch: [], dinner: [], snacks: [] };
  }
  allMeals[dateStr][mealType].push({
    ...food,
    id: Date.now().toString(),
    addedAt: new Date().toISOString(),
  });
  await saveData(STORAGE_KEYS.MEAL_LOG, allMeals);
}

export async function removeMeal(dateStr, mealType, foodId) {
  const allMeals = (await loadData(STORAGE_KEYS.MEAL_LOG)) || {};
  if (allMeals[dateStr] && allMeals[dateStr][mealType]) {
    allMeals[dateStr][mealType] = allMeals[dateStr][mealType].filter(f => f.id !== foodId);
    await saveData(STORAGE_KEYS.MEAL_LOG, allMeals);
  }
}

export async function loadMeals(dateStr) {
  const allMeals = (await loadData(STORAGE_KEYS.MEAL_LOG)) || {};
  return allMeals[dateStr] || { breakfast: [], lunch: [], dinner: [], snacks: [] };
}

export async function loadAllMeals() {
  return (await loadData(STORAGE_KEYS.MEAL_LOG)) || {};
}

// Weight Log
export async function logWeight(weightKg) {
  const log = (await loadData(STORAGE_KEYS.WEIGHT_LOG)) || [];
  log.push({ weight: weightKg, date: new Date().toISOString() });
  await saveData(STORAGE_KEYS.WEIGHT_LOG, log);
}

export async function loadWeightLog() {
  return (await loadData(STORAGE_KEYS.WEIGHT_LOG)) || [];
}

// Streak
export async function updateStreak() {
  const streak = (await loadData(STORAGE_KEYS.STREAK)) || { count: 0, lastDate: null };
  const today = new Date().toISOString().split('T')[0];

  if (streak.lastDate === today) return streak.count;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (streak.lastDate === yesterdayStr) {
    streak.count += 1;
  } else {
    streak.count = 1;
  }
  streak.lastDate = today;
  await saveData(STORAGE_KEYS.STREAK, streak);
  return streak.count;
}

export async function loadStreak() {
  const streak = (await loadData(STORAGE_KEYS.STREAK)) || { count: 0, lastDate: null };
  return streak.count;
}

// Settings
export async function saveSettings(settings) {
  await saveData(STORAGE_KEYS.SETTINGS, settings);
}

export async function loadSettings() {
  return (await loadData(STORAGE_KEYS.SETTINGS)) || {};
}

// Clear all data
export async function clearAllData() {
  try {
    const keys = Object.values(STORAGE_KEYS);
    await AsyncStorage.multiRemove(keys);
  } catch (e) {
    console.error('Error clearing data:', e);
  }
}

// Get today's date string
export function getTodayStr() {
  return new Date().toISOString().split('T')[0];
}

export { STORAGE_KEYS };
