// Workout Session — full screen active workout player
// From HTML prototype: exercise display, rep counter, rest timer, set tracking
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, FontSizes, BorderRadius } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { generateWorkoutPlan, getTodaysWorkout, getWorkoutCalories } from '../data/workoutPlans';
import { getExerciseById } from '../data/exercises';
import { saveWorkout, updateStreak } from '../utils/storage';
import Svg, { Circle } from 'react-native-svg';

export default function WorkoutSession() {
  const router = useRouter();
  const { state, dispatch } = useApp();

  const workoutPlan = useMemo(() =>
    generateWorkoutPlan(state.profile.goal, state.profile.equipment, state.profile.trainingDays),
    [state.profile.goal, state.profile.equipment, state.profile.trainingDays]
  );
  const todaysWorkout = getTodaysWorkout(workoutPlan);
  const exercises = useMemo(() =>
    (todaysWorkout?.exercises || []).map(id => getExerciseById(id)).filter(Boolean),
    [todaysWorkout]
  );

  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [reps, setReps] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(0);
  const [totalCalories, setTotalCalories] = useState(0);
  const [startTime] = useState(Date.now());
  const [isComplete, setIsComplete] = useState(false);
  const [workoutSummary, setWorkoutSummary] = useState(null);

  const currentEx = exercises[currentExIndex];

  useEffect(() => {
    if (currentEx) setReps(currentEx.defaultReps);
  }, [currentExIndex]);

  // Rest timer
  useEffect(() => {
    let interval;
    if (isResting && restTime > 0) {
      interval = setInterval(() => {
        setRestTime(prev => {
          if (prev <= 1) {
            setIsResting(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTime]);

  if (!todaysWorkout || exercises.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={{ fontSize: 48 }}>🧘</Text>
          <Text style={styles.restTitle}>Rest Day</Text>
          <TouchableOpacity style={styles.closeBtn} onPress={() => router.replace('/(tabs)')}>
            <Text style={styles.closeBtnText}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  function completeSet() {
    setTotalCalories(prev => prev + (currentEx.caloriesPerSet || 8));

    if (currentSet < currentEx.defaultSets) {
      // Start rest timer
      setCurrentSet(prev => prev + 1);
      setIsResting(true);
      setRestTime(currentEx.restSeconds || 60);
    } else {
      // Exercise complete — move to next
      if (currentExIndex < exercises.length - 1) {
        setCurrentExIndex(prev => prev + 1);
        setCurrentSet(1);
      } else {
        // Workout complete!
        finishWorkout();
      }
    }
  }

  async function finishWorkout() {
    const duration = Math.round((Date.now() - startTime) / 60000);
    const workout = {
      label: todaysWorkout.label,
      exerciseCount: exercises.length,
      totalCalories,
      duration,
      date: new Date().toISOString(),
    };

    await saveWorkout(workout);
    const newStreak = await updateStreak();
    dispatch({ type: 'ADD_WORKOUT', payload: workout });
    dispatch({ type: 'SET_STREAK', payload: newStreak });

    setWorkoutSummary(workout);
    setIsComplete(true);
  }

  function skipRest() {
    setIsResting(false);
    setRestTime(0);
  }

  const progress = ((currentExIndex * currentEx.defaultSets + currentSet) /
    (exercises.length * (currentEx?.defaultSets || 3))) * 100;

  // Workout Complete Screen
  if (isComplete && workoutSummary) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.completeScreen}>
          <Text style={{ fontSize: 64, marginBottom: 16 }}>🎉</Text>
          <Text style={styles.completeTitle}>Workout Complete!</Text>
          <Text style={styles.completeLabel}>{workoutSummary.label}</Text>
          <View style={styles.completeSummary}>
            <View style={styles.completeStat}>
              <Text style={styles.completeStatVal}>{workoutSummary.exerciseCount}</Text>
              <Text style={styles.completeStatLabel}>Exercises</Text>
            </View>
            <View style={styles.completeDivider} />
            <View style={styles.completeStat}>
              <Text style={styles.completeStatVal}>{workoutSummary.totalCalories}</Text>
              <Text style={styles.completeStatLabel}>kcal burned</Text>
            </View>
            <View style={styles.completeDivider} />
            <View style={styles.completeStat}>
              <Text style={styles.completeStatVal}>{workoutSummary.duration}</Text>
              <Text style={styles.completeStatLabel}>minutes</Text>
            </View>
          </View>
          <Text style={styles.completeHint}>Don't forget to log your meals! 🍎</Text>
          <TouchableOpacity style={styles.doneBtn} onPress={() => router.replace('/(tabs)')}>
            <Text style={styles.doneBtnText}>Done — back to home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header with close and progress */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.closeX}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{todaysWorkout.label}</Text>
        <Text style={styles.headerTimer}>
          {Math.round((Date.now() - startTime) / 60000)}:{((Math.round((Date.now() - startTime) / 1000)) % 60).toString().padStart(2, '0')}
        </Text>
      </View>

      {/* Progress bar segments */}
      <View style={styles.progressRow}>
        {exercises.map((_, i) => (
          <View key={i} style={[
            styles.progressSeg,
            i < currentExIndex && styles.progressSegDone,
            i === currentExIndex && styles.progressSegActive,
          ]} />
        ))}
      </View>

      {isResting ? (
        // REST TIMER SCREEN
        <View style={styles.restScreen}>
          <Text style={styles.restLabel}>Rest</Text>
          <View style={styles.restRing}>
            <Svg width={160} height={160} viewBox="0 0 160 160">
              <Circle cx="80" cy="80" r="68" fill="none" stroke={Colors.surface3} strokeWidth="6" />
              <Circle
                cx="80" cy="80" r="68" fill="none" stroke={Colors.primary}
                strokeWidth="6" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 68}
                strokeDashoffset={2 * Math.PI * 68 * (1 - restTime / (currentEx.restSeconds || 60))}
                transform="rotate(-90 80 80)"
              />
            </Svg>
            <View style={styles.restTimeCenter}>
              <Text style={styles.restTimeText}>{restTime}s</Text>
            </View>
          </View>
          <Text style={styles.restNext}>
            Next: {currentEx.name} · Set {currentSet}/{currentEx.defaultSets}
          </Text>
          <TouchableOpacity style={styles.skipBtn} onPress={skipRest}>
            <Text style={styles.skipBtnText}>Skip rest →</Text>
          </TouchableOpacity>
        </View>
      ) : (
        // EXERCISE SCREEN
        <View style={styles.exerciseScreen}>
          <Text style={styles.exerciseEmoji}>{currentEx.emoji}</Text>
          <Text style={styles.exerciseName}>{currentEx.name}</Text>
          <Text style={styles.exerciseMuscles}>{currentEx.muscles.join(' · ')}</Text>

          {/* Rep Counter */}
          <View style={styles.repCounter}>
            <TouchableOpacity onPress={() => setReps(Math.max(0, reps - 1))} style={styles.repBtn}>
              <Text style={styles.repBtnText}>−</Text>
            </TouchableOpacity>
            <View style={styles.repCenter}>
              <Text style={styles.repVal}>{reps}</Text>
              <Text style={styles.repLabel}>{currentEx.isTimeBased ? 'seconds' : 'reps'}</Text>
            </View>
            <TouchableOpacity onPress={() => setReps(reps + 1)} style={styles.repBtn}>
              <Text style={styles.repBtnText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Set dots */}
          <View style={styles.setDots}>
            {Array.from({ length: currentEx.defaultSets }, (_, i) => (
              <View key={i} style={[
                styles.setDot,
                i < currentSet - 1 && styles.setDotDone,
                i === currentSet - 1 && styles.setDotActive,
              ]} />
            ))}
            <Text style={styles.setLabel}>Set {currentSet}/{currentEx.defaultSets}</Text>
          </View>

          {/* Form tip */}
          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipText}>{currentEx.tip}</Text>
          </View>

          {/* Done button */}
          <TouchableOpacity style={styles.doneBtn} onPress={completeSet}>
            <Text style={styles.doneBtnText}>
              {currentSet < currentEx.defaultSets
                ? `Done — Next set`
                : currentExIndex < exercises.length - 1
                  ? `Done — Next exercise`
                  : `Finish workout! 🎉`
              }
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  restTitle: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h2, color: Colors.text, marginTop: 12 },
  closeBtn: { backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, paddingHorizontal: 20, paddingVertical: 12, marginTop: 20 },
  closeBtnText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: Colors.text },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 12 },
  closeX: { fontSize: 20, color: Colors.textSecondary, padding: 8 },
  headerTitle: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: Colors.text },
  headerTimer: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary },

  progressRow: { flexDirection: 'row', gap: 3, paddingHorizontal: 20, marginVertical: 14 },
  progressSeg: { flex: 1, height: 4, backgroundColor: Colors.surface3, borderRadius: 2 },
  progressSegDone: { backgroundColor: Colors.success },
  progressSegActive: { backgroundColor: Colors.primary },

  exerciseScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  exerciseEmoji: { fontSize: 64, marginBottom: 12 },
  exerciseName: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.text, textAlign: 'center' },
  exerciseMuscles: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginTop: 4 },

  repCounter: { flexDirection: 'row', alignItems: 'center', gap: 24, marginTop: 32 },
  repBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.surface2, alignItems: 'center', justifyContent: 'center' },
  repBtnText: { fontFamily: 'Syne_800ExtraBold', fontSize: 24, color: Colors.text },
  repCenter: { alignItems: 'center' },
  repVal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.giga, color: Colors.text },
  repLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary },

  setDots: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 24 },
  setDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.surface3 },
  setDotDone: { backgroundColor: Colors.success },
  setDotActive: { backgroundColor: Colors.primary, width: 14, height: 14, borderRadius: 7 },
  setLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginLeft: 8 },

  tipCard: {
    flexDirection: 'row', gap: 8, backgroundColor: Colors.surface, borderRadius: BorderRadius.lg,
    padding: 14, marginTop: 24, marginHorizontal: 10, borderWidth: 1, borderColor: Colors.border,
  },
  tipIcon: { fontSize: 16 },
  tipText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, flex: 1, lineHeight: 20 },

  doneBtn: { backgroundColor: Colors.primary, borderRadius: BorderRadius['2xl'], paddingVertical: 16, paddingHorizontal: 32, marginTop: 28, width: '100%', alignItems: 'center' },
  doneBtnText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body1, color: '#fff' },

  // Rest
  restScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  restLabel: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h2, color: Colors.text, marginBottom: 20 },
  restRing: { width: 160, height: 160, position: 'relative', alignItems: 'center', justifyContent: 'center' },
  restTimeCenter: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  restTimeText: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.mega, color: Colors.text },
  restNext: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginTop: 20 },
  skipBtn: { backgroundColor: Colors.surface2, borderRadius: BorderRadius['2xl'], paddingVertical: 14, paddingHorizontal: 28, marginTop: 16 },
  skipBtnText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: Colors.primary },

  // Complete screen
  completeScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  completeTitle: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.display2, color: Colors.text, marginBottom: 4 },
  completeLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.textSecondary, marginBottom: 28 },
  completeSummary: {
    flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: BorderRadius['2xl'],
    padding: 20, width: '100%', borderWidth: 1, borderColor: Colors.border, marginBottom: 20,
  },
  completeStat: { flex: 1, alignItems: 'center' },
  completeStatVal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.primary },
  completeStatLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary, marginTop: 4 },
  completeDivider: { width: 1, backgroundColor: Colors.border },
  completeHint: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginBottom: 24 },
});
