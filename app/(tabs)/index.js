// Home Dashboard — from HTML prototype #s15
// Dual ring, today's workout card, nutrition card, streak

import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, FontSizes, BorderRadius, Spacing } from '../../constants/theme';
import { useApp, useTodaysMacros } from '../../context/AppContext';
import { getGreeting } from '../../utils/calculations';
import { generateWorkoutPlan, getTodaysWorkout } from '../../data/workoutPlans';
import { getExerciseById } from '../../data/exercises';
import DualRing from '../../components/DualRing';

export default function Dashboard() {
  const { state } = useApp();
  const router = useRouter();
  const macros = useTodaysMacros(state);

  const workoutPlan = useMemo(() =>
    generateWorkoutPlan(state.profile.goal, state.profile.equipment, state.profile.trainingDays),
    [state.profile.goal, state.profile.equipment, state.profile.trainingDays]
  );

  const todaysWorkout = getTodaysWorkout(workoutPlan);

  // Calculate ring percentages
  const caloriePercent = state.macroTargets.calories > 0
    ? Math.min((macros.calories / state.macroTargets.calories) * 100, 100) : 0;

  // Workout ring: check if today's workout is done
  const today = new Date().toISOString().split('T')[0];
  const didWorkoutToday = state.workoutHistory.some(w => w.date && w.date.startsWith(today));
  const workoutPercent = didWorkoutToday ? 100 : (todaysWorkout ? 0 : 100); // 100 if rest day

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header — from HTML prototype home-header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.name}>Let's crush today 💪</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakIcon}>🔥</Text>
            <Text style={styles.streakNum}>{state.streak || 1}</Text>
          </View>
        </View>

        {/* Dual Ring — the signature feature */}
        <View style={styles.ringContainer}>
          <DualRing
            workoutPercent={workoutPercent}
            nutritionPercent={caloriePercent}
            size={200}
            strokeWidth={18}
          />
        </View>

        {/* Ring Legend */}
        <View style={styles.ringLegend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
            <Text style={styles.legendLabel}>Workout · {didWorkoutToday ? '✓ Done' : (todaysWorkout ? `${todaysWorkout.estimatedMinutes} min` : 'Rest day')}</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.success }]} />
            <Text style={styles.legendLabel}>Nutrition · {Math.round(macros.calories)} kcal</Text>
          </View>
        </View>

        {/* Today's Workout Card */}
        <View style={styles.cards}>
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.cardLeft}>
                <Text style={styles.cardLabel}>Today's workout</Text>
                <Text style={styles.cardVal}>
                  {todaysWorkout ? `${todaysWorkout.label} · ${todaysWorkout.estimatedMinutes} min` : 'Rest Day 🧘'}
                </Text>
                <Text style={styles.cardSub}>
                  {todaysWorkout ? `${todaysWorkout.exercises.length} exercises · ${todaysWorkout.difficulty}` : 'Recovery and stretching'}
                </Text>
              </View>
              {todaysWorkout && !didWorkoutToday && (
                <TouchableOpacity
                  style={styles.cardBtn}
                  onPress={() => router.push('/workout-session')}
                >
                  <Text style={styles.cardBtnText}>Start →</Text>
                </TouchableOpacity>
              )}
              {didWorkoutToday && (
                <View style={styles.doneBadge}>
                  <Text style={styles.doneBadgeText}>✓ Done</Text>
                </View>
              )}
            </View>
          </View>

          {/* Nutrition Card */}
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.cardLeft}>
                <Text style={styles.cardLabel}>Nutrition</Text>
                <Text style={styles.cardVal}>
                  {Math.round(macros.calories)} / {state.macroTargets.calories} kcal
                </Text>
                <Text style={styles.cardSub}>
                  {Math.max(0, state.macroTargets.calories - Math.round(macros.calories))} kcal remaining today
                </Text>
              </View>
              <TouchableOpacity
                style={styles.cardBtnOutline}
                onPress={() => router.push('/(tabs)/nutrition')}
              >
                <Text style={styles.cardBtnOutlineText}>Log meal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Close rings prompt */}
        <View style={styles.promptRow}>
          <Text style={styles.promptText}>⚡ Close both rings to complete today</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  container: { flex: 1, backgroundColor: Colors.bg },

  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16,
  },
  greeting: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary },
  name: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h2, color: Colors.text },
  streakBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: Colors.primaryMuted, borderRadius: 40, paddingHorizontal: 12, paddingVertical: 6,
  },
  streakIcon: { fontSize: 14 },
  streakNum: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.body, color: Colors.primary },

  ringContainer: { alignItems: 'center', paddingVertical: 20 },

  ringLegend: { flexDirection: 'row', gap: 20, justifyContent: 'center', marginBottom: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textSecondary },

  cards: { paddingHorizontal: 20, gap: 10 },
  card: {
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: BorderRadius['3xl'], padding: 16,
  },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardLeft: { flex: 1 },
  cardLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary, marginBottom: 2 },
  cardVal: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.h3, color: Colors.text },
  cardSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textSecondary, marginTop: 2 },
  cardBtn: {
    backgroundColor: Colors.primary, borderRadius: BorderRadius.md,
    paddingHorizontal: 14, paddingVertical: 8,
  },
  cardBtnText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.caption, color: '#fff' },
  cardBtnOutline: {
    borderWidth: 1, borderColor: Colors.primary, borderRadius: BorderRadius.md,
    paddingHorizontal: 14, paddingVertical: 8,
  },
  cardBtnOutlineText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.caption, color: Colors.primary },
  doneBadge: {
    backgroundColor: Colors.successMuted, borderRadius: BorderRadius.md,
    paddingHorizontal: 14, paddingVertical: 8,
  },
  doneBadgeText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.caption, color: Colors.success },

  promptRow: { paddingHorizontal: 20, paddingTop: 14 },
  promptText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary },
});
