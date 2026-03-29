// Progress tab — weight chart, streaks, stats
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput, Alert } from 'react-native';
import Svg, { Path, Circle, Line, Text as SvgText } from 'react-native-svg';
import { Colors, FontSizes, BorderRadius } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { loadWeightLog, logWeight } from '../../utils/storage';
import { calculateBMI, getBMICategory } from '../../utils/calculations';

export default function Progress() {
  const { state } = useApp();
  const [weightLog, setWeightLog] = useState([]);
  const [newWeight, setNewWeight] = useState('');
  const [showInput, setShowInput] = useState(false);

  useEffect(() => {
    loadWeightLog().then(log => setWeightLog(log || []));
  }, []);

  async function handleLogWeight() {
    const w = parseFloat(newWeight);
    if (isNaN(w) || w < 20 || w > 300) {
      Alert.alert('Invalid weight', 'Please enter a valid weight in kg.');
      return;
    }
    await logWeight(w);
    setWeightLog(prev => [...prev, { weight: w, date: new Date().toISOString() }]);
    setNewWeight('');
    setShowInput(false);
  }

  const bmi = calculateBMI(state.profile.weight, state.profile.height);
  const category = getBMICategory(bmi);
  const currentWeight = weightLog.length > 0 ? weightLog[weightLog.length - 1].weight : state.profile.weight;
  const weightChange = currentWeight - state.profile.weight;
  const goalDiff = currentWeight - state.profile.goalWeight;

  // Generate chart path from weight log
  function renderChart() {
    if (weightLog.length < 2) {
      return (
        <View style={styles.chartEmpty}>
          <Text style={{ fontSize: 32 }}>📊</Text>
          <Text style={styles.chartEmptyText}>Log your weight to see trends</Text>
          <Text style={styles.chartEmptySub}>We'll show your progress chart here</Text>
        </View>
      );
    }

    const chartW = 300, chartH = 100, padding = 20;
    const weights = weightLog.map(w => w.weight);
    const minW = Math.min(...weights) - 2;
    const maxW = Math.max(...weights) + 2;
    const range = maxW - minW || 1;

    const points = weights.map((w, i) => ({
      x: padding + (i / (weights.length - 1)) * (chartW - padding * 2),
      y: padding + ((maxW - w) / range) * (chartH - padding * 2),
    }));

    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');

    return (
      <View style={styles.chartContainer}>
        <Svg width="100%" height={chartH} viewBox={`0 0 ${chartW} ${chartH}`}>
          {/* Grid lines */}
          <Line x1={padding} y1={padding} x2={padding} y2={chartH - padding} stroke={Colors.surface3} strokeWidth="1" />
          <Line x1={padding} y1={chartH - padding} x2={chartW - padding} y2={chartH - padding} stroke={Colors.surface3} strokeWidth="1" />

          {/* Weight line */}
          <Path d={pathD} fill="none" stroke={Colors.primary} strokeWidth="2.5" strokeLinecap="round" />

          {/* Points */}
          {points.map((p, i) => (
            <Circle key={i} cx={p.x} cy={p.y} r="4" fill={i === points.length - 1 ? Colors.primary : Colors.primaryLight} />
          ))}

          {/* Labels */}
          <SvgText x={padding} y={chartH - 5} fontSize="9" fill={Colors.textTertiary}>Start</SvgText>
          <SvgText x={chartW - padding - 20} y={chartH - 5} fontSize="9" fill={Colors.primary}>Now</SvgText>
        </Svg>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Progress</Text>
        </View>

        {/* Weight Card */}
        <View style={styles.weightCard}>
          <View style={styles.weightRow}>
            <View>
              <Text style={styles.weightLabel}>Current Weight</Text>
              <Text style={styles.weightVal}>{currentWeight} kg</Text>
              <Text style={[styles.weightChange, { color: weightChange <= 0 ? Colors.success : Colors.danger }]}>
                {weightChange <= 0 ? '↓' : '↑'} {Math.abs(weightChange).toFixed(1)} kg from start
              </Text>
            </View>
            <View style={styles.goalBox}>
              <Text style={styles.goalLabel}>Goal</Text>
              <Text style={styles.goalVal}>{state.profile.goalWeight} kg</Text>
              <Text style={styles.goalDiff}>{goalDiff.toFixed(1)} kg to go</Text>
            </View>
          </View>

          {renderChart()}

          {showInput ? (
            <View style={styles.inputRow}>
              <TextInput
                style={styles.weightInput}
                value={newWeight}
                onChangeText={setNewWeight}
                placeholder="Enter weight (kg)"
                placeholderTextColor={Colors.textTertiary}
                keyboardType="decimal-pad"
                autoFocus
              />
              <TouchableOpacity style={styles.logBtn} onPress={handleLogWeight}>
                <Text style={styles.logBtnText}>Log</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowInput(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.logWeightBtn} onPress={() => setShowInput(true)}>
              <Text style={styles.logWeightBtnText}>+ Log today's weight</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>📏</Text>
            <Text style={styles.statVal}>{bmi}</Text>
            <Text style={styles.statLabel}>BMI</Text>
            <Text style={[styles.statBadge, { color: category.color }]}>{category.label}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={styles.statVal}>{state.streak || 0}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>💪</Text>
            <Text style={styles.statVal}>{state.workoutHistory.length}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>📐</Text>
            <Text style={styles.statVal}>{state.profile.height}</Text>
            <Text style={styles.statLabel}>Height (cm)</Text>
          </View>
        </View>

        {/* Workout History */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {state.workoutHistory.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No workouts yet. Start your first one!</Text>
          </View>
        ) : (
          state.workoutHistory.slice(0, 5).map((w, i) => (
            <View key={i} style={styles.historyItem}>
              <View style={styles.historyIcon}>
                <Text style={{ fontSize: 16 }}>🏋️</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.historyTitle}>{w.label || 'Workout'}</Text>
                <Text style={styles.historySub}>
                  {w.exerciseCount || 0} exercises · {w.totalCalories || 0} kcal burned
                </Text>
              </View>
              <Text style={styles.historyDate}>
                {w.date ? new Date(w.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }) : ''}
              </Text>
            </View>
          ))
        )}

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

  weightCard: { backgroundColor: Colors.surface, borderRadius: BorderRadius['3xl'], padding: 16, marginBottom: 20, borderWidth: 1, borderColor: Colors.border },
  weightRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  weightLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary },
  weightVal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.display2, color: Colors.text },
  weightChange: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.caption },
  goalBox: { alignItems: 'flex-end' },
  goalLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary },
  goalVal: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.h3, color: Colors.primary },
  goalDiff: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textSecondary },

  chartContainer: { marginVertical: 8 },
  chartEmpty: { alignItems: 'center', paddingVertical: 20 },
  chartEmptyText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.text, marginTop: 8 },
  chartEmptySub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary },

  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  weightInput: { flex: 1, backgroundColor: Colors.surface2, borderRadius: BorderRadius.md, padding: 12, fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.text },
  logBtn: { backgroundColor: Colors.primary, borderRadius: BorderRadius.md, paddingHorizontal: 16, paddingVertical: 12 },
  logBtnText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body2, color: '#fff' },
  cancelText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, padding: 8 },

  logWeightBtn: { alignItems: 'center', paddingVertical: 12, marginTop: 8, borderWidth: 1, borderStyle: 'dashed', borderColor: Colors.primary, borderRadius: BorderRadius.lg },
  logWeightBtnText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.primary },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  statCard: { width: '48%', backgroundColor: Colors.surface, borderRadius: BorderRadius['2xl'], padding: 16, alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  statEmoji: { fontSize: 24, marginBottom: 6 },
  statVal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.text },
  statLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary, marginTop: 2 },
  statBadge: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.sm, marginTop: 4 },

  sectionTitle: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.h4, color: Colors.text, marginBottom: 12 },
  emptyCard: { backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  emptyText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textTertiary },

  historyItem: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: Colors.border },
  historyIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.primaryMuted, alignItems: 'center', justifyContent: 'center' },
  historyTitle: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.text },
  historySub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary },
  historyDate: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary },
});
