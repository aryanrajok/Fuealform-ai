// Workout Plans tab — weekly plan view with day-by-day breakdown
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, FontSizes, BorderRadius } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { generateWorkoutPlan } from '../../data/workoutPlans';
import { getExerciseById } from '../../data/exercises';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Workout() {
  const { state } = useApp();
  const router = useRouter();
  const today = new Date().getDay();

  const workoutPlan = useMemo(() =>
    generateWorkoutPlan(state.profile.goal, state.profile.equipment, state.profile.trainingDays),
    [state.profile.goal, state.profile.equipment, state.profile.trainingDays]
  );

  const todayStr = new Date().toISOString().split('T')[0];
  const didWorkoutToday = state.workoutHistory.some(w => w.date && w.date.startsWith(todayStr));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>This Week</Text>
          <Text style={styles.subtitle}>{state.profile.trainingDays.length} training days · {state.profile.goal === 'lose' ? 'Fat Loss' : state.profile.goal === 'gain' ? 'Muscle Build' : 'Fitness'} plan</Text>
        </View>

        {/* Week overview */}
        <View style={styles.weekRow}>
          {DAY_SHORT.map((name, i) => {
            const workout = workoutPlan.find(w => w.dayIndex === i);
            const isToday = i === today;
            const isDone = state.workoutHistory.some(w => {
              if (!w.date) return false;
              const d = new Date(w.date);
              return d.getDay() === i;
            });

            return (
              <View key={i} style={[styles.weekDay, isToday && styles.weekDayToday]}>
                <Text style={[styles.weekDayName, isToday && { color: Colors.primary }]}>{name}</Text>
                {workout ? (
                  isDone ? (
                    <Text style={styles.weekDayDone}>✓</Text>
                  ) : (
                    <View style={[styles.weekDayDot, isToday && styles.weekDayDotActive]} />
                  )
                ) : (
                  <Text style={styles.weekDayRest}>—</Text>
                )}
              </View>
            );
          })}
        </View>

        {/* Today's workout detail */}
        {workoutPlan.find(w => w.dayIndex === today) ? (
          <View style={styles.todayCard}>
            <View style={styles.todayHeader}>
              <View>
                <Text style={styles.todayBadge}>TODAY</Text>
                <Text style={styles.todayTitle}>
                  {workoutPlan.find(w => w.dayIndex === today).label}
                </Text>
                <Text style={styles.todaySub}>
                  {workoutPlan.find(w => w.dayIndex === today).exercises.length} exercises · {workoutPlan.find(w => w.dayIndex === today).estimatedMinutes} min
                </Text>
              </View>
              {!didWorkoutToday ? (
                <TouchableOpacity style={styles.startBtn} onPress={() => router.push('/workout-session')}>
                  <Text style={styles.startBtnText}>Start →</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.completedBadge}>
                  <Text style={styles.completedText}>✓ Done</Text>
                </View>
              )}
            </View>

            {/* Exercise list */}
            <View style={styles.exerciseList}>
              {workoutPlan.find(w => w.dayIndex === today).exercises.map((exId, i) => {
                const ex = getExerciseById(exId);
                if (!ex) return null;
                return (
                  <View key={i} style={styles.exerciseRow}>
                    <Text style={styles.exerciseEmoji}>{ex.emoji}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.exerciseName}>{ex.name}</Text>
                      <Text style={styles.exerciseMuscles}>{ex.muscles.join(' · ')}</Text>
                    </View>
                    <Text style={styles.exerciseSets}>
                      {ex.isTimeBased ? `${ex.defaultReps}s` : `${ex.defaultSets}×${ex.defaultReps}`}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        ) : (
          <View style={styles.restCard}>
            <Text style={{ fontSize: 48 }}>🧘</Text>
            <Text style={styles.restTitle}>Rest Day</Text>
            <Text style={styles.restSub}>Recovery is part of the plan. Stretch, hydrate, and rest.</Text>
          </View>
        )}

        {/* Upcoming workouts */}
        <Text style={styles.sectionTitle}>Upcoming</Text>
        {workoutPlan
          .filter(w => w.dayIndex !== today)
          .sort((a, b) => ((a.dayIndex - today + 7) % 7) - ((b.dayIndex - today + 7) % 7))
          .map((workout, i) => (
            <View key={i} style={styles.upcomingCard}>
              <View style={styles.upcomingDay}>
                <Text style={styles.upcomingDayText}>{DAY_SHORT[workout.dayIndex]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.upcomingLabel}>{workout.label}</Text>
                <Text style={styles.upcomingSub}>{workout.exercises.length} exercises · {workout.estimatedMinutes} min</Text>
              </View>
              <Text style={styles.upcomingArrow}>›</Text>
            </View>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { paddingTop: 16, marginBottom: 20 },
  title: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h2, color: Colors.text },
  subtitle: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginTop: 4 },

  weekRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  weekDay: { alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 6, borderRadius: BorderRadius.sm },
  weekDayToday: { backgroundColor: Colors.primaryMuted },
  weekDayName: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.sm, color: Colors.textSecondary },
  weekDayDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.surface3 },
  weekDayDotActive: { backgroundColor: Colors.primary },
  weekDayDone: { fontSize: 12, color: Colors.success },
  weekDayRest: { fontSize: 10, color: Colors.textTertiary },

  todayCard: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius['3xl'], padding: 16, marginBottom: 20 },
  todayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  todayBadge: { fontFamily: 'Syne_700Bold', fontSize: 10, color: Colors.primary, letterSpacing: 1, marginBottom: 4 },
  todayTitle: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h3, color: Colors.text },
  todaySub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textSecondary, marginTop: 2 },
  startBtn: { backgroundColor: Colors.primary, borderRadius: BorderRadius.md, paddingHorizontal: 16, paddingVertical: 10 },
  startBtnText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body2, color: '#fff' },
  completedBadge: { backgroundColor: Colors.successMuted, borderRadius: BorderRadius.md, paddingHorizontal: 14, paddingVertical: 8 },
  completedText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.caption, color: Colors.success },

  exerciseList: { gap: 8 },
  exerciseRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.surface2, borderRadius: BorderRadius.lg, padding: 12 },
  exerciseEmoji: { fontSize: 24, width: 36, textAlign: 'center' },
  exerciseName: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.text },
  exerciseMuscles: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary },
  exerciseSets: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body2, color: Colors.primary },

  restCard: { backgroundColor: Colors.surface, borderRadius: BorderRadius['3xl'], padding: 32, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: Colors.border },
  restTitle: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h2, color: Colors.text, marginTop: 12 },
  restSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, textAlign: 'center', marginTop: 8, lineHeight: 20 },

  sectionTitle: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.h4, color: Colors.text, marginBottom: 12 },
  upcomingCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: Colors.border },
  upcomingDay: { width: 44, height: 44, borderRadius: 12, backgroundColor: Colors.surface2, alignItems: 'center', justifyContent: 'center' },
  upcomingDayText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body2, color: Colors.textSecondary },
  upcomingLabel: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.text },
  upcomingSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary },
  upcomingArrow: { fontSize: 20, color: Colors.textTertiary },
});
