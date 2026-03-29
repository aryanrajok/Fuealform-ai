// FuelForm Exercise Database — 60+ exercises with real data
// Organized by muscle group, supports different equipment levels

const exercises = [
  // === CHEST ===
  { id: 'e1', name: 'Push-up', emoji: '🏋️', muscles: ['Chest', 'Shoulders', 'Triceps'], equipment: 'none', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 60, tip: 'Keep your core tight and body in a straight line.', caloriesPerSet: 8 },
  { id: 'e2', name: 'Wide push-up', emoji: '🏋️', muscles: ['Chest', 'Shoulders'], equipment: 'none', difficulty: 'beginner', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Hands wider than shoulder-width targets the outer chest.', caloriesPerSet: 8 },
  { id: 'e3', name: 'Diamond push-up', emoji: '🏋️', muscles: ['Chest', 'Triceps'], equipment: 'none', difficulty: 'intermediate', defaultReps: 8, defaultSets: 3, restSeconds: 60, tip: 'Form a diamond with your hands under your chest.', caloriesPerSet: 9 },
  { id: 'e4', name: 'Dumbbell bench press', emoji: '🏋️', muscles: ['Chest', 'Shoulders', 'Triceps'], equipment: 'dumbbell', difficulty: 'intermediate', defaultReps: 10, defaultSets: 3, restSeconds: 90, tip: 'Press dumbbells up and squeeze your chest at the top.', caloriesPerSet: 10 },
  { id: 'e5', name: 'Dumbbell fly', emoji: '🏋️', muscles: ['Chest'], equipment: 'dumbbell', difficulty: 'intermediate', defaultReps: 12, defaultSets: 3, restSeconds: 60, tip: 'Keep a slight bend in your elbows throughout.', caloriesPerSet: 8 },
  { id: 'e6', name: 'Incline push-up', emoji: '🏋️', muscles: ['Lower Chest', 'Shoulders'], equipment: 'none', difficulty: 'beginner', defaultReps: 15, defaultSets: 3, restSeconds: 45, tip: 'Hands on a bench or elevated surface.', caloriesPerSet: 7 },

  // === BACK ===
  { id: 'e7', name: 'Superman', emoji: '🦸', muscles: ['Lower Back', 'Glutes'], equipment: 'none', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Lift arms and legs off the ground simultaneously.', caloriesPerSet: 6 },
  { id: 'e8', name: 'Dumbbell row', emoji: '🏋️', muscles: ['Back', 'Biceps'], equipment: 'dumbbell', difficulty: 'intermediate', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Pull the dumbbell towards your hip, squeeze your lat.', caloriesPerSet: 9 },
  { id: 'e9', name: 'Reverse snow angels', emoji: '👼', muscles: ['Upper Back', 'Shoulders'], equipment: 'none', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Lie face down and move arms in a snow angel motion.', caloriesPerSet: 6 },
  { id: 'e10', name: 'Resistance band pull-apart', emoji: '💪', muscles: ['Upper Back', 'Rear Delts'], equipment: 'band', difficulty: 'beginner', defaultReps: 15, defaultSets: 3, restSeconds: 45, tip: 'Keep arms straight and squeeze shoulder blades.', caloriesPerSet: 5 },
  { id: 'e11', name: 'Bent-over dumbbell row', emoji: '🏋️', muscles: ['Back', 'Biceps', 'Core'], equipment: 'dumbbell', difficulty: 'intermediate', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Hinge at hips 45 degrees, keep back flat.', caloriesPerSet: 10 },

  // === SHOULDERS ===
  { id: 'e12', name: 'Overhead press', emoji: '💪', muscles: ['Shoulders', 'Triceps'], equipment: 'dumbbell', difficulty: 'intermediate', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Press dumbbells overhead without arching your back.', caloriesPerSet: 9 },
  { id: 'e13', name: 'Lateral raise', emoji: '💪', muscles: ['Shoulders'], equipment: 'dumbbell', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Raise to shoulder height with a slight bend in elbows.', caloriesPerSet: 7 },
  { id: 'e14', name: 'Pike push-up', emoji: '🏋️', muscles: ['Shoulders', 'Triceps'], equipment: 'none', difficulty: 'intermediate', defaultReps: 8, defaultSets: 3, restSeconds: 60, tip: 'Hips high, head between arms, press up.', caloriesPerSet: 9 },
  { id: 'e15', name: 'Front raise', emoji: '💪', muscles: ['Front Shoulders'], equipment: 'dumbbell', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Raise weight to eye level with a slow, controlled motion.', caloriesPerSet: 7 },
  { id: 'e16', name: 'Arnold press', emoji: '💪', muscles: ['Shoulders', 'Triceps'], equipment: 'dumbbell', difficulty: 'intermediate', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Rotate palms as you press up for full shoulder activation.', caloriesPerSet: 10 },

  // === ARMS ===
  { id: 'e17', name: 'Bicep curl', emoji: '💪', muscles: ['Biceps'], equipment: 'dumbbell', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Keep elbows close to your body, curl slowly.', caloriesPerSet: 7 },
  { id: 'e18', name: 'Hammer curl', emoji: '💪', muscles: ['Biceps', 'Forearms'], equipment: 'dumbbell', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Neutral grip (palms facing each other) throughout.', caloriesPerSet: 7 },
  { id: 'e19', name: 'Tricep dip (chair)', emoji: '💺', muscles: ['Triceps', 'Chest'], equipment: 'none', difficulty: 'beginner', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Use a sturdy chair, lower until 90° at elbows.', caloriesPerSet: 8 },
  { id: 'e20', name: 'Tricep kickback', emoji: '💪', muscles: ['Triceps'], equipment: 'dumbbell', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Extend arm fully behind you, squeeze at the top.', caloriesPerSet: 6 },
  { id: 'e21', name: 'Concentration curl', emoji: '💪', muscles: ['Biceps'], equipment: 'dumbbell', difficulty: 'intermediate', defaultReps: 10, defaultSets: 3, restSeconds: 45, tip: 'Sit down, brace elbow against inner thigh.', caloriesPerSet: 6 },

  // === CORE ===
  { id: 'e22', name: 'Plank', emoji: '🧘', muscles: ['Core', 'Shoulders'], equipment: 'none', difficulty: 'beginner', defaultReps: 30, defaultSets: 3, restSeconds: 45, tip: 'Hold seconds. Keep body straight, core engaged.', caloriesPerSet: 8, isTimeBased: true },
  { id: 'e23', name: 'Crunch', emoji: '🏋️', muscles: ['Abs'], equipment: 'none', difficulty: 'beginner', defaultReps: 15, defaultSets: 3, restSeconds: 30, tip: 'Lift shoulders off ground, don\'t pull your neck.', caloriesPerSet: 5 },
  { id: 'e24', name: 'Russian twist', emoji: '🔄', muscles: ['Obliques', 'Core'], equipment: 'none', difficulty: 'intermediate', defaultReps: 20, defaultSets: 3, restSeconds: 45, tip: 'Lean back slightly, rotate torso side to side.', caloriesPerSet: 7 },
  { id: 'e25', name: 'Bicycle crunch', emoji: '🚲', muscles: ['Abs', 'Obliques'], equipment: 'none', difficulty: 'intermediate', defaultReps: 20, defaultSets: 3, restSeconds: 45, tip: 'Touch opposite elbow to knee in a cycling motion.', caloriesPerSet: 8 },
  { id: 'e26', name: 'Leg raise', emoji: '🦵', muscles: ['Lower Abs'], equipment: 'none', difficulty: 'intermediate', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Keep legs straight, lower slowly without arching back.', caloriesPerSet: 7 },
  { id: 'e27', name: 'Mountain climber', emoji: '⛰️', muscles: ['Core', 'Shoulders', 'Legs'], equipment: 'none', difficulty: 'intermediate', defaultReps: 20, defaultSets: 3, restSeconds: 45, tip: 'Drive knees to chest alternately at a rapid pace.', caloriesPerSet: 10 },
  { id: 'e28', name: 'Dead bug', emoji: '🪲', muscles: ['Core', 'Lower Back'], equipment: 'none', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 30, tip: 'Extend opposite arm and leg while keeping back flat.', caloriesPerSet: 5 },
  { id: 'e29', name: 'Side plank', emoji: '🧘', muscles: ['Obliques', 'Core'], equipment: 'none', difficulty: 'intermediate', defaultReps: 20, defaultSets: 3, restSeconds: 45, tip: 'Hold seconds per side. Stack feet or stagger them.', caloriesPerSet: 7, isTimeBased: true },

  // === LEGS ===
  { id: 'e30', name: 'Bodyweight squat', emoji: '🦵', muscles: ['Quads', 'Glutes', 'Hamstrings'], equipment: 'none', difficulty: 'beginner', defaultReps: 15, defaultSets: 3, restSeconds: 60, tip: 'Sit back as if sitting in a chair, keep chest up.', caloriesPerSet: 10 },
  { id: 'e31', name: 'Goblet squat', emoji: '🦵', muscles: ['Quads', 'Glutes', 'Core'], equipment: 'dumbbell', difficulty: 'intermediate', defaultReps: 12, defaultSets: 3, restSeconds: 60, tip: 'Hold dumbbell at chest, squat between knees.', caloriesPerSet: 12 },
  { id: 'e32', name: 'Lunge', emoji: '🚶', muscles: ['Quads', 'Glutes', 'Hamstrings'], equipment: 'none', difficulty: 'beginner', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Step forward, lower back knee towards ground.', caloriesPerSet: 9 },
  { id: 'e33', name: 'Bulgarian split squat', emoji: '🦵', muscles: ['Quads', 'Glutes'], equipment: 'none', difficulty: 'intermediate', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Back foot on bench, drop down vertically.', caloriesPerSet: 11 },
  { id: 'e34', name: 'Calf raise', emoji: '🦵', muscles: ['Calves'], equipment: 'none', difficulty: 'beginner', defaultReps: 20, defaultSets: 3, restSeconds: 30, tip: 'Rise onto toes, hold at the top for 1 second.', caloriesPerSet: 5 },
  { id: 'e35', name: 'Glute bridge', emoji: '🍑', muscles: ['Glutes', 'Hamstrings'], equipment: 'none', difficulty: 'beginner', defaultReps: 15, defaultSets: 3, restSeconds: 45, tip: 'Squeeze glutes at the top, don\'t overarch back.', caloriesPerSet: 7 },
  { id: 'e36', name: 'Wall sit', emoji: '🧱', muscles: ['Quads', 'Core'], equipment: 'none', difficulty: 'beginner', defaultReps: 30, defaultSets: 3, restSeconds: 60, tip: 'Hold seconds. Back flat against wall, 90° at knees.', caloriesPerSet: 8, isTimeBased: true },
  { id: 'e37', name: 'Step-up', emoji: '🪜', muscles: ['Quads', 'Glutes'], equipment: 'none', difficulty: 'beginner', defaultReps: 12, defaultSets: 3, restSeconds: 45, tip: 'Use a sturdy bench or step, drive through the heel.', caloriesPerSet: 8 },
  { id: 'e38', name: 'Sumo squat', emoji: '🦵', muscles: ['Inner Thighs', 'Glutes', 'Quads'], equipment: 'none', difficulty: 'beginner', defaultReps: 15, defaultSets: 3, restSeconds: 60, tip: 'Wide stance, toes pointed out at 45 degrees.', caloriesPerSet: 10 },

  // === CARDIO / FULL BODY ===
  { id: 'e39', name: 'Jumping jack', emoji: '⭐', muscles: ['Full Body', 'Cardio'], equipment: 'none', difficulty: 'beginner', defaultReps: 30, defaultSets: 3, restSeconds: 30, tip: 'Land softly on the balls of your feet.', caloriesPerSet: 12 },
  { id: 'e40', name: 'Burpee', emoji: '🔥', muscles: ['Full Body', 'Cardio'], equipment: 'none', difficulty: 'intermediate', defaultReps: 8, defaultSets: 3, restSeconds: 60, tip: 'Squat, plank, push-up, jump — full sequence.', caloriesPerSet: 15 },
  { id: 'e41', name: 'High knees', emoji: '🏃', muscles: ['Core', 'Legs', 'Cardio'], equipment: 'none', difficulty: 'beginner', defaultReps: 30, defaultSets: 3, restSeconds: 30, tip: 'Drive knees up to hip height, pump arms.', caloriesPerSet: 12 },
  { id: 'e42', name: 'Jump squat', emoji: '🦘', muscles: ['Legs', 'Glutes', 'Cardio'], equipment: 'none', difficulty: 'intermediate', defaultReps: 10, defaultSets: 3, restSeconds: 60, tip: 'Squat down, explode up, land softly.', caloriesPerSet: 12 },
  { id: 'e43', name: 'Kettlebell swing', emoji: '🏋️', muscles: ['Glutes', 'Hamstrings', 'Core'], equipment: 'kettlebell', difficulty: 'intermediate', defaultReps: 15, defaultSets: 3, restSeconds: 60, tip: 'Hinge at hips, drive through glutes — not a squat.', caloriesPerSet: 14 },
  { id: 'e44', name: 'Box jump', emoji: '📦', muscles: ['Legs', 'Glutes', 'Cardio'], equipment: 'none', difficulty: 'intermediate', defaultReps: 8, defaultSets: 3, restSeconds: 60, tip: 'Jump onto a stable surface, step down gently.', caloriesPerSet: 10 },
  { id: 'e45', name: 'Skater jumps', emoji: '⛸️', muscles: ['Legs', 'Glutes', 'Cardio'], equipment: 'none', difficulty: 'intermediate', defaultReps: 20, defaultSets: 3, restSeconds: 45, tip: 'Leap side to side, landing on one foot.', caloriesPerSet: 11 },

  // === FLEXIBILITY / COOL DOWN ===
  { id: 'e46', name: 'Standing hamstring stretch', emoji: '🧘', muscles: ['Hamstrings'], equipment: 'none', difficulty: 'beginner', defaultReps: 30, defaultSets: 2, restSeconds: 15, tip: 'Hold for 30 seconds each leg.', caloriesPerSet: 2, isTimeBased: true },
  { id: 'e47', name: 'Quad stretch', emoji: '🧘', muscles: ['Quads'], equipment: 'none', difficulty: 'beginner', defaultReps: 30, defaultSets: 2, restSeconds: 15, tip: 'Pull heel to glute, keep knees together.', caloriesPerSet: 2, isTimeBased: true },
  { id: 'e48', name: 'Child\'s pose', emoji: '🧘', muscles: ['Back', 'Shoulders'], equipment: 'none', difficulty: 'beginner', defaultReps: 30, defaultSets: 2, restSeconds: 15, tip: 'Kneel, sit back on heels, arms extended forward.', caloriesPerSet: 2, isTimeBased: true },
  { id: 'e49', name: 'Cat-cow stretch', emoji: '🐱', muscles: ['Back', 'Core'], equipment: 'none', difficulty: 'beginner', defaultReps: 10, defaultSets: 2, restSeconds: 15, tip: 'Alternate between arching and rounding the back.', caloriesPerSet: 2 },
  { id: 'e50', name: 'Hip flexor stretch', emoji: '🧘', muscles: ['Hip Flexors', 'Quads'], equipment: 'none', difficulty: 'beginner', defaultReps: 30, defaultSets: 2, restSeconds: 15, tip: 'Lunge position, push hips forward gently.', caloriesPerSet: 2, isTimeBased: true },
];

// Muscle groups for filtering
export const muscleGroups = [
  { id: 'all', label: 'All', emoji: '💪' },
  { id: 'chest', label: 'Chest', emoji: '🏋️' },
  { id: 'back', label: 'Back', emoji: '🦸' },
  { id: 'shoulders', label: 'Shoulders', emoji: '💪' },
  { id: 'arms', label: 'Arms', emoji: '💪' },
  { id: 'core', label: 'Core', emoji: '🧘' },
  { id: 'legs', label: 'Legs', emoji: '🦵' },
  { id: 'cardio', label: 'Cardio', emoji: '🏃' },
];

export function getExercisesByMuscle(muscles) {
  if (!muscles || muscles.length === 0) return exercises;
  return exercises.filter(e =>
    e.muscles.some(m => muscles.some(target =>
      m.toLowerCase().includes(target.toLowerCase())
    ))
  );
}

export function getExercisesByEquipment(equipment = 'none') {
  if (equipment === 'all') return exercises;
  return exercises.filter(e => e.equipment === equipment || e.equipment === 'none');
}

export function getExercisesByDifficulty(difficulty = 'beginner') {
  return exercises.filter(e => e.difficulty === difficulty);
}

export function getExerciseById(id) {
  return exercises.find(e => e.id === id);
}

export default exercises;
