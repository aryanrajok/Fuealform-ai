// Profile tab — settings, stats, premium upgrade
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, FontSizes, BorderRadius } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { calculateBMI, getBMICategory } from '../../utils/calculations';
import { clearAllData } from '../../utils/storage';

export default function Profile() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const bmi = calculateBMI(state.profile.weight, state.profile.height);
  const category = getBMICategory(bmi);

  const goalLabels = { lose: 'Fat Loss', gain: 'Muscle Build', maintain: 'Maintain & Tone', health: 'Overall Health' };
  const equipLabels = { none: 'Bodyweight', dumbbell: 'Portable Equipment', kettlebell: 'Kettlebell', gym: 'Full Gym' };

  function handleResetData() {
    Alert.alert(
      'Reset all data?',
      'This will clear all your workouts, meals, and profile data. You\'ll go through onboarding again.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset', style: 'destructive',
          onPress: async () => {
            await clearAllData();
            dispatch({ type: 'SET_ONBOARDING_COMPLETE', payload: false });
            router.replace('/onboarding');
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={{ fontSize: 32 }}>💪</Text>
          </View>
          <Text style={styles.profileName}>{state.profile.name || 'FuelForm Member'}</Text>
          <Text style={styles.memberSince}>Member since {new Date().toLocaleDateString('en', { month: 'long', year: 'numeric' })}</Text>
        </View>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={styles.quickStat}>
            <Text style={styles.quickStatVal}>{state.profile.height}</Text>
            <Text style={styles.quickStatLabel}>Height (cm)</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.quickStat}>
            <Text style={styles.quickStatVal}>{state.profile.weight}</Text>
            <Text style={styles.quickStatLabel}>Weight (kg)</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.quickStat}>
            <Text style={[styles.quickStatVal, { color: category.color }]}>{bmi}</Text>
            <Text style={styles.quickStatLabel}>BMI</Text>
          </View>
        </View>

        {/* Settings Section */}
        <Text style={styles.sectionTitle}>Settings</Text>

        <View style={styles.settingsList}>
          {[
            { icon: '🎯', label: 'Goal', value: goalLabels[state.profile.goal] || 'Fat Loss' },
            { icon: '🏋️', label: 'Equipment', value: equipLabels[state.profile.equipment] || 'Bodyweight' },
            { icon: '📅', label: 'Training Days', value: `${state.profile.trainingDays.length} days/week` },
            { icon: '🔔', label: 'Reminders', value: state.profile.reminder ? 'On' : 'Off' },
            { icon: '⚖️', label: 'Goal Weight', value: `${state.profile.goalWeight} kg` },
            { icon: '🎂', label: 'Age', value: `${state.profile.age} years` },
          ].map((item, i) => (
            <View key={i} style={styles.settingRow}>
              <Text style={styles.settingIcon}>{item.icon}</Text>
              <Text style={styles.settingLabel}>{item.label}</Text>
              <Text style={styles.settingValue}>{item.value}</Text>
              <Text style={styles.settingArrow}>›</Text>
            </View>
          ))}
        </View>

        {/* Premium */}
        <TouchableOpacity style={styles.premiumCard} onPress={() => router.push('/paywall')}>
          <View style={{ flex: 1 }}>
            <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
            <Text style={styles.premiumSub}>Unlock unlimited plans & features</Text>
          </View>
          <Text style={styles.premiumEmoji}>⚡</Text>
        </TouchableOpacity>

        {/* About */}
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.settingsList}>
          <View style={styles.settingRow}>
            <Text style={styles.settingIcon}>ℹ️</Text>
            <Text style={styles.settingLabel}>About FuelForm</Text>
            <Text style={styles.settingValue}>v1.0.0</Text>
          </View>
          <View style={styles.settingRow}>
            <Text style={styles.settingIcon}>📄</Text>
            <Text style={styles.settingLabel}>Privacy Policy</Text>
            <Text style={styles.settingArrow}>›</Text>
          </View>
          <View style={styles.settingRow}>
            <Text style={styles.settingIcon}>📋</Text>
            <Text style={styles.settingLabel}>Terms of Service</Text>
            <Text style={styles.settingArrow}>›</Text>
          </View>
        </View>

        {/* Reset */}
        <TouchableOpacity style={styles.resetBtn} onPress={handleResetData}>
          <Text style={styles.resetText}>Reset all data</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  container: { flex: 1, paddingHorizontal: 20 },

  profileCard: { alignItems: 'center', paddingTop: 20, paddingBottom: 20 },
  avatarCircle: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.primaryMuted,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  profileName: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h2, color: Colors.text },
  memberSince: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginTop: 4 },

  quickStats: {
    flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: BorderRadius['3xl'],
    padding: 16, marginBottom: 20, borderWidth: 1, borderColor: Colors.border,
  },
  quickStat: { flex: 1, alignItems: 'center' },
  quickStatVal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.text },
  quickStatLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary, marginTop: 2 },
  divider: { width: 1, backgroundColor: Colors.border, marginVertical: 4 },

  sectionTitle: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.h4, color: Colors.text, marginBottom: 12, marginTop: 8 },

  settingsList: { backgroundColor: Colors.surface, borderRadius: BorderRadius['2xl'], overflow: 'hidden', marginBottom: 16, borderWidth: 1, borderColor: Colors.border },
  settingRow: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  settingIcon: { fontSize: 18, width: 30 },
  settingLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.text, flex: 1 },
  settingValue: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginRight: 8 },
  settingArrow: { fontSize: 18, color: Colors.textTertiary },

  premiumCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primaryMuted,
    borderWidth: 1, borderColor: Colors.primaryBorder, borderRadius: BorderRadius['2xl'],
    padding: 16, marginBottom: 20,
  },
  premiumTitle: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body1, color: Colors.primary },
  premiumSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.primaryDark, marginTop: 2 },
  premiumEmoji: { fontSize: 28 },

  resetBtn: {
    alignItems: 'center', paddingVertical: 14, marginTop: 8,
    backgroundColor: Colors.dangerMuted, borderRadius: BorderRadius['2xl'],
  },
  resetText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body, color: Colors.danger },
});
