// FuelForm calculations — BMI, BMR, TDEE, macros, timeline
// Based on Mifflin-St Jeor equation (same as MyFitnessPal)

export function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

export function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#60A5FA', emoji: '⬇' };
  if (bmi < 25) return { label: 'Normal', color: '#22C55E', emoji: '✓' };
  if (bmi < 30) return { label: 'Overweight', color: '#F97316', emoji: '⬆' };
  return { label: 'Obese', color: '#EF4444', emoji: '⬆⬆' };
}

export function getBMIPointerPosition(bmi) {
  // Map BMI 15-40 to 0-100%
  const clamped = Math.max(15, Math.min(40, bmi));
  return ((clamped - 15) / 25) * 100;
}

// Mifflin-St Jeor equation (used by MyFitnessPal)
export function calculateBMR(weightKg, heightCm, ageYears, gender = 'male') {
  if (gender === 'male') {
    return Math.round(10 * weightKg + 6.25 * heightCm - 5 * ageYears + 5);
  }
  return Math.round(10 * weightKg + 6.25 * heightCm - 5 * ageYears - 161);
}

export function calculateTDEE(bmr, activityLevel = 'moderate') {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9,
  };
  return Math.round(bmr * (multipliers[activityLevel] || 1.55));
}

export function calculateDailyCalories(tdee, goal = 'lose') {
  const adjustments = {
    lose: -500,      // ~0.5kg/week loss
    maintain: 0,
    gain: 300,       // lean bulk
    health: -250,    // gentle deficit
  };
  return Math.max(1200, Math.round(tdee + (adjustments[goal] || 0)));
}

export function calculateMacros(dailyCalories, goal = 'lose') {
  // Macro splits by goal (same approach as MyFitnessPal)
  const splits = {
    lose: { protein: 0.35, carbs: 0.35, fat: 0.30 },
    gain: { protein: 0.30, carbs: 0.45, fat: 0.25 },
    maintain: { protein: 0.25, carbs: 0.45, fat: 0.30 },
    health: { protein: 0.30, carbs: 0.40, fat: 0.30 },
  };
  const split = splits[goal] || splits.lose;
  return {
    calories: dailyCalories,
    protein: Math.round((dailyCalories * split.protein) / 4),   // 4 cal/g
    carbs: Math.round((dailyCalories * split.carbs) / 4),       // 4 cal/g
    fat: Math.round((dailyCalories * split.fat) / 9),           // 9 cal/g
  };
}

export function calculateDeficitRange(bmi) {
  if (bmi >= 30) return '500–750';
  if (bmi >= 25) return '350–500';
  return '200–350';
}

export function predictTimeline(currentWeight, goalWeight, weeklyLossKg = 0.5) {
  const diff = Math.abs(currentWeight - goalWeight);
  const weeks = Math.ceil(diff / weeklyLossKg);
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + weeks * 7);
  return {
    weeks,
    targetDate,
    weeklyChange: weeklyLossKg,
    totalChange: diff,
  };
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function formatDate(date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getMonth()]} ${date.getDate()}`;
}

export function getDayName(dayIndex) {
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dayIndex];
}

export function getTodayDayIndex() {
  return new Date().getDay();
}
