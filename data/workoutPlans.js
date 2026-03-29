// Pre-built workout plans for each goal — based on fitness science
// Referenced from the HTML prototype's practice suggestions screen

export function generateWorkoutPlan(goal, equipment, trainingDays, difficulty = 'beginner') {
  const plans = {
    lose: buildFatLossPlan(equipment, trainingDays, difficulty),
    gain: buildMuscleBuildPlan(equipment, trainingDays, difficulty),
    maintain: buildMaintenancePlan(equipment, trainingDays, difficulty),
    health: buildHealthPlan(equipment, trainingDays, difficulty),
  };
  return plans[goal] || plans.lose;
}

function buildFatLossPlan(equipment, days, difficulty) {
  const baseExercises = {
    none: {
      upper: ['e1', 'e2', 'e6', 'e7', 'e14', 'e19'],
      lower: ['e30', 'e32', 'e35', 'e34', 'e38', 'e37'],
      core: ['e22', 'e23', 'e24', 'e25', 'e26', 'e27'],
      cardio: ['e39', 'e40', 'e41', 'e42', 'e45', 'e27'],
      fullBody: ['e1', 'e30', 'e22', 'e39', 'e32', 'e7'],
    },
    dumbbell: {
      upper: ['e4', 'e5', 'e8', 'e12', 'e13', 'e17'],
      lower: ['e31', 'e32', 'e35', 'e34', 'e33', 'e38'],
      core: ['e22', 'e24', 'e25', 'e26', 'e27', 'e29'],
      cardio: ['e39', 'e40', 'e41', 'e42', 'e45', 'e27'],
      fullBody: ['e4', 'e31', 'e22', 'e39', 'e8', 'e13'],
    },
    kettlebell: {
      upper: ['e4', 'e8', 'e12', 'e13', 'e1', 'e5'],
      lower: ['e31', 'e43', 'e32', 'e35', 'e34', 'e42'],
      core: ['e22', 'e43', 'e24', 'e27', 'e29', 'e26'],
      cardio: ['e43', 'e40', 'e41', 'e42', 'e45', 'e39'],
      fullBody: ['e43', 'e31', 'e22', 'e40', 'e8', 'e12'],
    },
  };

  const equip = baseExercises[equipment] || baseExercises.none;
  const workoutTypes = ['fullBody', 'upper', 'lower', 'cardio', 'core', 'fullBody', 'upper'];
  const dayLabels = ['Full Body', 'Upper Body', 'Lower Body', 'HIIT Cardio', 'Core Blast', 'Full Body', 'Upper Body'];

  return days.map((dayIndex, i) => ({
    dayIndex,
    type: workoutTypes[i % workoutTypes.length],
    label: dayLabels[i % dayLabels.length],
    exercises: (equip[workoutTypes[i % workoutTypes.length]] || equip.fullBody).slice(0, difficulty === 'beginner' ? 4 : 6),
    estimatedMinutes: difficulty === 'beginner' ? 25 : 35,
    difficulty,
  }));
}

function buildMuscleBuildPlan(equipment, days, difficulty) {
  const baseExercises = {
    none: {
      push: ['e1', 'e3', 'e14', 'e6', 'e19', 'e22'],
      pull: ['e7', 'e9', 'e17', 'e10', 'e24', 'e23'],
      legs: ['e30', 'e32', 'e33', 'e35', 'e34', 'e36'],
      upper: ['e1', 'e14', 'e7', 'e19', 'e22', 'e9'],
      fullBody: ['e1', 'e30', 'e7', 'e14', 'e22', 'e32'],
    },
    dumbbell: {
      push: ['e4', 'e5', 'e12', 'e13', 'e20', 'e22'],
      pull: ['e8', 'e11', 'e17', 'e18', 'e21', 'e24'],
      legs: ['e31', 'e32', 'e33', 'e35', 'e34', 'e38'],
      upper: ['e4', 'e12', 'e8', 'e17', 'e13', 'e20'],
      fullBody: ['e4', 'e31', 'e8', 'e12', 'e22', 'e32'],
    },
  };

  const equip = baseExercises[equipment] || baseExercises.none;
  const workoutTypes = ['push', 'pull', 'legs', 'upper', 'fullBody', 'push', 'pull'];
  const dayLabels = ['Push Day', 'Pull Day', 'Leg Day', 'Upper Body', 'Full Body', 'Push Day', 'Pull Day'];

  return days.map((dayIndex, i) => ({
    dayIndex,
    type: workoutTypes[i % workoutTypes.length],
    label: dayLabels[i % dayLabels.length],
    exercises: (equip[workoutTypes[i % workoutTypes.length]] || equip.fullBody).slice(0, difficulty === 'beginner' ? 4 : 6),
    estimatedMinutes: difficulty === 'beginner' ? 30 : 45,
    difficulty,
  }));
}

function buildMaintenancePlan(equipment, days, difficulty) {
  return buildFatLossPlan(equipment, days, difficulty).map(day => ({
    ...day,
    label: day.label.replace('HIIT Cardio', 'Light Cardio'),
    estimatedMinutes: Math.max(20, day.estimatedMinutes - 5),
  }));
}

function buildHealthPlan(equipment, days, difficulty) {
  return buildFatLossPlan(equipment, days, 'beginner').map(day => ({
    ...day,
    estimatedMinutes: 20,
    label: day.label === 'HIIT Cardio' ? 'Active Recovery' : day.label,
  }));
}

export function getTodaysWorkout(plan) {
  const today = new Date().getDay();
  return plan.find(w => w.dayIndex === today) || null;
}

export function getWorkoutDuration(exerciseIds) {
  // Rough estimation: 2 min per exercise avg (including rest)
  return exerciseIds.length * 5;
}

export function getWorkoutCalories(exerciseIds, exercises) {
  return exerciseIds.reduce((total, id) => {
    const ex = exercises.find(e => e.id === id);
    if (!ex) return total;
    return total + (ex.caloriesPerSet * ex.defaultSets);
  }, 0);
}
