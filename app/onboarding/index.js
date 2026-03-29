import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, Dimensions, SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, FontSizes, BorderRadius, Spacing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import {
  calculateBMI, getBMICategory, calculateBMR, calculateTDEE,
  calculateDailyCalories, calculateMacros, calculateDeficitRange,
  predictTimeline, formatDate
} from '../../utils/calculations';
import { saveProfile, setOnboardingComplete } from '../../utils/storage';
import { generateWorkoutPlan } from '../../data/workoutPlans';
import Button from '../../components/Button';
import Svg, { Circle, Path, Line, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const STEPS = [
  'welcome', 'social', 'goals', 'stats', 'bmi', 'timeline', 'schedule', 'equipment', 'loading'
];

export default function Onboarding() {
  const router = useRouter();
  const { dispatch, updateProfile } = useApp();
  const [step, setStep] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  // Form state — defaults from the HTML prototype
  const [profile, setProfile] = useState({
    name: '',
    height: 163,
    weight: 78,
    age: 27,
    gender: 'male',
    goalWeight: 70,
    goal: 'lose',
    equipment: 'none',
    trainingDays: [0, 1, 3, 5],
    reminder: true,
    equipmentTags: ['dumbbell'],
  });

  const progress = ((step + 1) / STEPS.length) * 100;

  // Loading screen auto-complete timer (must be at top level for hooks rules)
  React.useEffect(() => {
    if (STEPS[step] === 'loading') {
      const timer = setTimeout(() => {
        completeOnboarding();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  function animateTransition(direction, callback) {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: direction * -30, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      callback();
      slideAnim.setValue(direction * 30);
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    });
  }

  function nextStep() {
    if (step < STEPS.length - 1) {
      animateTransition(1, () => setStep(step + 1));
    }
  }

  function prevStep() {
    if (step > 0) {
      animateTransition(-1, () => setStep(step - 1));
    }
  }

  async function completeOnboarding() {
    const bmr = calculateBMR(profile.weight, profile.height, profile.age, profile.gender);
    const tdee = calculateTDEE(bmr, 'moderate');
    const dailyCals = calculateDailyCalories(tdee, profile.goal);
    const macros = calculateMacros(dailyCals, profile.goal);

    const fullProfile = { ...profile };
    await saveProfile(fullProfile);
    await setOnboardingComplete();

    dispatch({ type: 'SET_PROFILE', payload: fullProfile });
    dispatch({ type: 'SET_MACRO_TARGETS', payload: macros });
    dispatch({ type: 'SET_ONBOARDING_COMPLETE', payload: true });
    router.replace('/(tabs)');
  }

  function updateField(key, value) {
    setProfile(prev => ({ ...prev, [key]: value }));
  }

  function toggleDay(day) {
    setProfile(prev => {
      const days = prev.trainingDays.includes(day)
        ? prev.trainingDays.filter(d => d !== day)
        : [...prev.trainingDays, day];
      return { ...prev, trainingDays: days };
    });
  }

  // ──── RENDER STEPS ────
  function renderStep() {
    switch (STEPS[step]) {
      case 'welcome': return renderWelcome();
      case 'social': return renderSocialProof();
      case 'goals': return renderGoals();
      case 'stats': return renderStats();
      case 'bmi': return renderBMI();
      case 'timeline': return renderTimeline();
      case 'schedule': return renderSchedule();
      case 'equipment': return renderEquipment();
      case 'loading': return renderLoading();
      default: return null;
    }
  }

  // ─── S1: Welcome (from HTML #s1 splash) ───
  function renderWelcome() {
    return (
      <View style={styles.welcomeContainer}>
        <View style={styles.splashGlow} />
        <View style={styles.splashContent}>
          <View style={styles.splashLogo}>
            <Text style={styles.splashLogoText}>⚡</Text>
          </View>
          <Text style={styles.splashName}>FuelForm</Text>
          <Text style={styles.splashTagline}>
            Workouts + nutrition, finally{'\n'}working together
          </Text>
          <View style={styles.splashPill}>
            <Text style={styles.splashPillText}>Trusted by 500,000+ members</Text>
          </View>
        </View>
        <Button title="Get started — it's free" onPress={nextStep} style={styles.fullButton} />
      </View>
    );
  }

  // ─── S2: Social Proof (from HTML #s2) ───
  function renderSocialProof() {
    return (
      <View style={styles.lightContainer}>
        <View style={styles.logoRow}>
          <View style={styles.logoIconSmall}><Text style={{ fontSize: 14 }}>⚡</Text></View>
          <Text style={styles.logoTextDark}>FuelForm</Text>
        </View>
        <View style={styles.centeredContent}>
          <Text style={styles.spHeadline}>FuelForm is designed{'\n'}for people like you!</Text>
          <Text style={styles.spSub}>Join people who actually see results</Text>
          <View style={styles.avatarRow}>
            {['😊', '💪', '🏃', '🧘'].map((e, i) => (
              <View key={i} style={[styles.avatar, i > 0 && { marginLeft: -12 }]}>
                <Text style={{ fontSize: 20 }}>{e}</Text>
              </View>
            ))}
            <View style={[styles.avatar, { marginLeft: -12, backgroundColor: Colors.amber50 }]}>
              <Text style={styles.avatarPlus}>+K</Text>
            </View>
          </View>
          <View style={styles.spBadge}>
            <Text style={styles.spBadgeText}>⚡ 500,000+ global users</Text>
          </View>
          <Text style={styles.spStat}>Effective for <Text style={{ color: Colors.primary }}>94%</Text></Text>
          <Text style={styles.spStatSub}>of Users in the first 60 days</Text>
          <Text style={styles.spDesc}>
            FuelForm combines workout science with nutrition tracking — giving you results that workout-only apps never could.
          </Text>
        </View>
        <Button title="Continue" onPress={nextStep} style={styles.fullButton} />
      </View>
    );
  }

  // ─── S5: Goal Selection (from HTML #s5) ───
  function renderGoals() {
    const goals = [
      { key: 'lose', emoji: '🔥', label: 'Fat loss', sub: 'Lose weight, look leaner' },
      { key: 'gain', emoji: '💪', label: 'Muscle build', sub: 'Gain strength and mass' },
      { key: 'maintain', emoji: '⚖️', label: 'Maintain & tone', sub: 'Stay fit, get definition' },
      { key: 'health', emoji: '🧘', label: 'Overall health', sub: 'Energy, sleep, longevity' },
    ];

    return (
      <View style={styles.lightContainer}>
        {renderOnboardingHeader('What\'s your main goal?', 'We\'ll build your plan around this', 20)}
        <View style={styles.optionsList}>
          {goals.map(g => (
            <TouchableOpacity
              key={g.key}
              style={[styles.goalCard, profile.goal === g.key && styles.goalCardActive]}
              onPress={() => updateField('goal', g.key)}
              activeOpacity={0.7}
            >
              <View style={[styles.goalIcon, profile.goal === g.key && styles.goalIconActive]}>
                <Text style={{ fontSize: 22 }}>{g.emoji}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.goalLabel}>{g.label}</Text>
                <Text style={styles.goalSub}>{g.sub}</Text>
              </View>
              <View style={[styles.goalCheck, profile.goal === g.key && styles.goalCheckActive]}>
                {profile.goal === g.key && <Text style={{ color: '#fff', fontSize: 12 }}>✓</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <Button title="Continue" onPress={nextStep} style={styles.fullButton} />
      </View>
    );
  }

  // ─── S6: Body Stats (from HTML #s6) ───
  function renderStats() {
    return (
      <View style={styles.lightContainer}>
        {renderOnboardingHeader('Tell us about yourself', 'Used only to personalise your plan', 40)}
        <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
          <View style={styles.statsRow}>
            {[
              { key: 'height', label: 'Height', value: profile.height, unit: 'cm' },
              { key: 'weight', label: 'Weight', value: profile.weight, unit: 'kg' },
              { key: 'age', label: 'Age', value: profile.age, unit: '' },
            ].map(s => (
              <TouchableOpacity key={s.key} style={styles.statBox}>
                <Text style={styles.statLabel}>{s.label}</Text>
                <View style={styles.statValRow}>
                  <TouchableOpacity onPress={() => updateField(s.key, Math.max(1, profile[s.key] - 1))}>
                    <Text style={styles.statBtn}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.statVal}>{s.value}<Text style={styles.statUnit}>{s.unit}</Text></Text>
                  <TouchableOpacity onPress={() => updateField(s.key, profile[s.key] + 1)}>
                    <Text style={styles.statBtn}>+</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionLabel}>Gender</Text>
          <View style={styles.genderRow}>
            {['male', 'female'].map(g => (
              <TouchableOpacity
                key={g}
                style={[styles.genderBtn, profile.gender === g && styles.genderBtnActive]}
                onPress={() => updateField('gender', g)}
              >
                <Text style={{ fontSize: 20 }}>{g === 'male' ? '👨' : '👩'}</Text>
                <Text style={[styles.genderText, profile.gender === g && { color: Colors.primary }]}>
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionLabel}>Target weight</Text>
          <View style={styles.targetWeightBox}>
            <Text style={styles.statLabel}>Goal weight</Text>
            <View style={styles.statValRow}>
              <TouchableOpacity onPress={() => updateField('goalWeight', Math.max(30, profile.goalWeight - 1))}>
                <Text style={styles.statBtn}>−</Text>
              </TouchableOpacity>
              <Text style={styles.statVal}>{profile.goalWeight} <Text style={styles.statUnit}>kg</Text></Text>
              <TouchableOpacity onPress={() => updateField('goalWeight', Math.min(200, profile.goalWeight + 1))}>
                <Text style={styles.statBtn}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.insightBox}>
            <Text style={styles.insightText}>
              💡 <Text style={{ fontFamily: 'Syne_700Bold' }}>FuelForm is honest with you:</Text>{' '}
              Losing {Math.abs(profile.weight - profile.goalWeight)}kg safely takes{' '}
              {predictTimeline(profile.weight, profile.goalWeight).weeks > 0
                ? `${Math.round(predictTimeline(profile.weight, profile.goalWeight).weeks * 0.8)}–${predictTimeline(profile.weight, profile.goalWeight).weeks} weeks`
                : 'a few weeks'
              } with consistent workouts + a calorie deficit. We'll show you exactly how.
            </Text>
          </View>
          <View style={{ height: 20 }} />
        </ScrollView>
        <Button title="Continue" onPress={nextStep} style={styles.fullButton} />
      </View>
    );
  }

  // ─── S7: BMI Reveal (from HTML #s7) ───
  function renderBMI() {
    const bmi = calculateBMI(profile.weight, profile.height);
    const category = getBMICategory(bmi);
    const deficit = calculateDeficitRange(bmi);

    return (
      <View style={styles.lightContainer}>
        {renderOnboardingHeader('Your body data', '', 60)}
        <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
          <View style={styles.bmiCard}>
            <Text style={styles.bmiLabel}>BMI data</Text>
            <View style={styles.bmiTopRow}>
              <Text style={styles.bmiVal}>{bmi}</Text>
              <View style={[styles.bmiBadge, { backgroundColor: category.color + '22', borderColor: category.color + '55' }]}>
                <Text style={[styles.bmiBadgeText, { color: category.color }]}>{category.emoji} {category.label}</Text>
              </View>
            </View>
            <View style={styles.bmiTrack}>
              <View style={[styles.bmiPointer, { left: `${Math.min(90, Math.max(10, ((bmi - 15) / 25) * 100))}%` }]} />
            </View>
            <View style={styles.bmiLabels}>
              <Text style={styles.bmiLabelText}>Underweight</Text>
              <Text style={styles.bmiLabelText}>Normal</Text>
              <Text style={styles.bmiLabelText}>Overweight</Text>
            </View>
          </View>

          {[
            { label: 'Target body shape', value: profile.goal === 'lose' ? 'Lean' : profile.goal === 'gain' ? 'Muscular' : 'Fit', badge: 'Healthy' },
            { label: 'Fitness ability', value: 'Beginner' },
            { label: 'Recommended deficit', value: `${deficit} kcal/day` },
          ].map((item, i) => (
            <View key={i} style={styles.bmiTargetRow}>
              <Text style={styles.bmiTargetLabel}>{item.label}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={styles.bmiTargetVal}>{item.value}</Text>
                {item.badge && (
                  <View style={styles.ffBadge}>
                    <Text style={styles.ffBadgeText}>{item.badge}</Text>
                  </View>
                )}
              </View>
            </View>
          ))}

          <View style={styles.insightBox}>
            <Text style={styles.insightText}>
              🍎 <Text style={{ fontFamily: 'Syne_700Bold' }}>Key insight:</Text> Your BMI suggests diet is just as important as exercise. FuelForm tracks both — most apps ignore this.
            </Text>
          </View>
          <View style={{ height: 20 }} />
        </ScrollView>
        <Button title="This looks right" onPress={nextStep} style={styles.fullButton} />
      </View>
    );
  }

  // ─── S8: Timeline (from HTML #s8) ───
  function renderTimeline() {
    const timeline = predictTimeline(profile.weight, profile.goalWeight);

    return (
      <View style={styles.lightContainer}>
        {renderOnboardingHeader('Your honest timeline', 'Based on science — not empty promises', 75)}
        <ScrollView style={{ flex: 1, paddingHorizontal: 20 }} showsVerticalScrollIndicator={false}>
          <View style={styles.timelineCard}>
            <Text style={styles.timelinePred}>We predict you'll reach</Text>
            <Text style={styles.timelineWeight}>
              <Text style={{ color: Colors.primary }}>{profile.goalWeight} kg</Text> by {formatDate(timeline.targetDate)}
            </Text>
            <Text style={styles.timelineSub}>~{timeline.weeks} weeks · workout + nutrition combined</Text>
            <Svg width="100%" height={80} viewBox="0 0 300 80">
              <Defs>
                <LinearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0%" stopColor="#EF4444" />
                  <Stop offset="60%" stopColor="#F97316" />
                  <Stop offset="100%" stopColor="#EAB308" />
                </LinearGradient>
              </Defs>
              <Path d="M10,70 C60,65 100,50 150,35 C200,20 240,15 290,12" fill="none" stroke="url(#lineGrad)" strokeWidth="3" strokeLinecap="round" />
              <Circle cx="10" cy="70" r="5" fill="#EF4444" />
              <Circle cx="150" cy="35" r="5" fill="#F97316" />
              <Circle cx="290" cy="12" r="5" fill="#EAB308" />
              <SvgText x="10" y="78" fontSize="9" fill="#999">Today</SvgText>
              <SvgText x="125" y="30" fontSize="9" fill="#F97316">Halfway</SvgText>
              <SvgText x="248" y="10" fontSize="9" fill="#EAB308">{formatDate(timeline.targetDate)}</SvgText>
            </Svg>
          </View>

          <View style={styles.timelineOk}>
            <Text style={{ fontSize: 18 }}>✅</Text>
            <View>
              <Text style={styles.timelineOkLabel}>Still on track!</Text>
              <Text style={styles.timelineOkSub}>Workout + nutrition plan ready</Text>
            </View>
          </View>

          <View style={[styles.insightBox, { backgroundColor: Colors.blue50, borderColor: Colors.blue200 }]}>
            <Text style={[styles.insightText, { color: Colors.blue800 }]}>
              📊 <Text style={{ fontFamily: 'Syne_700Bold' }}>Why {timeline.weeks} weeks?</Text> Safe fat loss is 0.5–1kg/week. Apps promising 30-day six packs are lying. FuelForm shows your real timeline so you actually stick to it.
            </Text>
          </View>
          <View style={{ height: 20 }} />
        </ScrollView>
        <Button title="I'm in — let's do this" onPress={nextStep} style={styles.fullButton} />
      </View>
    );
  }

  // ─── S9: Schedule (from HTML #s9) ───
  function renderSchedule() {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date().getDay();

    return (
      <View style={styles.lightContainer}>
        {renderOnboardingHeader('Pick your training days', '4 days/week recommended for fat loss', 85)}
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <View style={styles.daysGrid}>
            {dayNames.map((name, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.dayBtn, profile.trainingDays.includes(i) && styles.dayBtnActive]}
                onPress={() => toggleDay(i)}
                activeOpacity={0.7}
              >
                {i === today && <View style={styles.todayBadge}><Text style={styles.todayText}>Today</Text></View>}
                <Text style={[styles.dayName, profile.trainingDays.includes(i) && { color: '#fff' }]}>{name}</Text>
                {profile.trainingDays.includes(i) && <Text style={styles.dayCheck}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.reminderRow}>
            <View>
              <Text style={styles.reminderLabel}>Training reminder</Text>
              <Text style={styles.reminderSub}>Never miss a session</Text>
            </View>
            <TouchableOpacity
              style={[styles.toggle, profile.reminder && styles.toggleOn]}
              onPress={() => updateField('reminder', !profile.reminder)}
            >
              <View style={[styles.toggleDot, profile.reminder && styles.toggleDotOn]} />
            </TouchableOpacity>
          </View>
          <View style={{ height: 10 }} />
        </ScrollView>
        <Button title="Save my schedule" onPress={nextStep} style={styles.fullButton} />
      </View>
    );
  }

  // ─── S10: Equipment (from HTML #s10) ───
  function renderEquipment() {
    const options = [
      { key: 'none', title: 'No equipment', sub: 'Bodyweight training', emoji: '🤸' },
      { key: 'dumbbell', title: 'Portable equipment', sub: 'Dumbbells, kettlebells, bands', emoji: '🏋️', tags: ['Dumbbell', 'Resistance band', 'Kettlebell'] },
      { key: 'gym', title: 'Gym equipment', sub: 'Full gym access', emoji: '🏟️' },
    ];

    return (
      <View style={styles.lightContainer}>
        {renderOnboardingHeader('Choose your equipment', '800+ exercises across all types', 95)}
        <View style={styles.optionsList}>
          {options.map(opt => (
            <TouchableOpacity
              key={opt.key}
              style={[styles.equipCard, profile.equipment === opt.key && styles.equipCardActive]}
              onPress={() => updateField('equipment', opt.key)}
              activeOpacity={0.7}
            >
              <View style={styles.equipMain}>
                <View>
                  <Text style={[styles.equipTitle, profile.equipment === opt.key && { color: Colors.primary }]}>{opt.title}</Text>
                  <Text style={styles.equipSub}>{opt.sub}</Text>
                </View>
                <Text style={{ fontSize: 28 }}>{opt.emoji}</Text>
              </View>
              {opt.tags && profile.equipment === opt.key && (
                <View style={styles.equipTags}>
                  {opt.tags.map((tag, i) => (
                    <View key={i} style={[styles.equipTag, i === 0 && styles.equipTagActive]}>
                      {i === 0 && <Text style={{ fontSize: 10 }}>✓ </Text>}
                      <Text style={[styles.equipTagText, i === 0 && { color: Colors.primary }]}>{tag}</Text>
                    </View>
                  ))}
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
        <Button title="Build my plan" onPress={nextStep} style={styles.fullButton} />
      </View>
    );
  }

  // ─── S11: Loading (from HTML #s11) ───
  function renderLoading() {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingRing}>
          <Svg width={120} height={120} viewBox="0 0 120 120">
            <Circle cx="60" cy="60" r="54" fill="none" stroke="rgba(249,115,22,0.15)" strokeWidth="8" />
            <Circle
              cx="60" cy="60" r="54" fill="none" stroke={Colors.primary}
              strokeWidth="8" strokeLinecap="round"
              strokeDasharray="339" strokeDashoffset="3"
              transform="rotate(-90 60 60)"
            />
          </Svg>
          <View style={styles.ringPercent}>
            <Text style={styles.ringPercentText}>99%</Text>
          </View>
        </View>
        <Text style={styles.loadingLabel}>Creating your personal plan…</Text>
        <Text style={styles.loadingStat}>500,000+</Text>
        <Text style={styles.loadingStatSub}>MEMBERS HAVE CHOSEN US</Text>
        <View style={styles.ratingCard}>
          <Text style={styles.ratingNum}>4.8</Text>
          <Text style={{ fontSize: 20, textAlign: 'center' }}>⭐⭐⭐⭐⭐</Text>
          <Text style={styles.ratingLabel}>App Store rating</Text>
        </View>
      </View>
    );
  }

  // ─── Shared Header ───
  function renderOnboardingHeader(title, sub, progressPercent) {
    return (
      <View style={styles.onboardHeader}>
        <View style={styles.logoRow}>
          <View style={styles.logoIconSmall}><Text style={{ fontSize: 14 }}>⚡</Text></View>
          <Text style={styles.logoTextDark}>FuelForm</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>
        <Text style={styles.headerTitle}>{title}</Text>
        {sub ? <Text style={styles.headerSub}>{sub}</Text> : null}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Animated.View
        style={[styles.flex1, { opacity: fadeAnim, transform: [{ translateX: slideAnim }] }]}
      >
        {renderStep()}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  flex1: { flex: 1 },

  // Welcome / Splash
  welcomeContainer: { flex: 1, backgroundColor: Colors.bg, justifyContent: 'flex-end' },
  splashGlow: {
    position: 'absolute', top: '30%', left: '10%', right: '10%', height: 300,
    backgroundColor: Colors.primaryGlow, borderRadius: 200, opacity: 0.4,
  },
  splashContent: {
    flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20,
  },
  splashLogo: {
    width: 72, height: 72, backgroundColor: Colors.primary, borderRadius: 20,
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
    shadowColor: Colors.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 12,
  },
  splashLogoText: { fontSize: 36 },
  splashName: {
    fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.hero, color: Colors.text, marginBottom: 8,
  },
  splashTagline: {
    fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.textSecondary,
    textAlign: 'center', lineHeight: 22,
  },
  splashPill: {
    marginTop: 32, backgroundColor: Colors.primaryMuted,
    borderWidth: 1, borderColor: Colors.primaryBorder, borderRadius: 40,
    paddingHorizontal: 20, paddingVertical: 8,
  },
  splashPillText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.primary },

  // Light container (for onboarding steps with white bg)
  lightContainer: { flex: 1, backgroundColor: Colors.white },

  // Logo
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoIconSmall: {
    width: 28, height: 28, backgroundColor: Colors.primary, borderRadius: 7,
    alignItems: 'center', justifyContent: 'center',
  },
  logoTextDark: { fontFamily: 'Syne_800ExtraBold', fontSize: 16, color: Colors.lightText },

  // Social Proof
  centeredContent: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  spHeadline: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.lightText, textAlign: 'center', marginBottom: 6, lineHeight: 29 },
  spSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.lightTextSecondary, textAlign: 'center', marginBottom: 20 },
  avatarRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 16 },
  avatar: {
    width: 44, height: 44, borderRadius: 22, borderWidth: 3, borderColor: '#fff',
    backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center',
  },
  avatarPlus: { fontFamily: 'Syne_700Bold', fontSize: 12, color: Colors.primary },
  spBadge: {
    backgroundColor: Colors.amber50, borderWidth: 1, borderColor: Colors.amber100,
    borderRadius: 40, paddingHorizontal: 16, paddingVertical: 6, marginBottom: 20,
  },
  spBadgeText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.primary },
  spStat: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.display, color: Colors.lightText, textAlign: 'center', marginBottom: 4 },
  spStatSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.lightTextSecondary, textAlign: 'center', marginBottom: 8 },
  spDesc: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: '#888', textAlign: 'center', lineHeight: 19, paddingHorizontal: 16 },

  // Onboarding header
  onboardHeader: { paddingTop: 52, paddingHorizontal: 20 },
  progressBar: { height: 3, backgroundColor: '#eee', borderRadius: 2, marginVertical: 12 },
  progressFill: { height: '100%', backgroundColor: Colors.primary, borderRadius: 2 },
  headerTitle: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.lightText, lineHeight: 29, marginBottom: 4 },
  headerSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.lightTextTertiary, marginBottom: 20 },

  // Goals
  optionsList: { flex: 1, paddingHorizontal: 20, gap: 10 },
  goalCard: {
    borderWidth: 2, borderColor: '#eee', borderRadius: BorderRadius['2xl'],
    padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#fff',
  },
  goalCardActive: { borderColor: Colors.primary, backgroundColor: Colors.amber50 },
  goalIcon: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: '#f5f5f5',
    alignItems: 'center', justifyContent: 'center',
  },
  goalIconActive: { backgroundColor: Colors.primaryMuted },
  goalLabel: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: Colors.lightText },
  goalSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.lightTextTertiary },
  goalCheck: {
    width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#ddd',
    marginLeft: 'auto', alignItems: 'center', justifyContent: 'center',
  },
  goalCheckActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },

  // Stats
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  statBox: {
    flex: 1, backgroundColor: '#F8F8F8', borderRadius: BorderRadius.xl,
    padding: 14, alignItems: 'center',
  },
  statLabel: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.sm, color: Colors.lightTextTertiary, marginBottom: 4 },
  statValRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  statVal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.lightText },
  statUnit: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: '#aaa' },
  statBtn: { fontFamily: 'Syne_700Bold', fontSize: 24, color: Colors.primary, paddingHorizontal: 4 },
  sectionLabel: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: '#aaa', marginBottom: 10 },
  genderRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  genderBtn: {
    flex: 1, backgroundColor: '#F8F8F8', borderRadius: BorderRadius.xl,
    padding: 14, alignItems: 'center', borderWidth: 2, borderColor: 'transparent',
  },
  genderBtnActive: { borderColor: Colors.primary, backgroundColor: Colors.amber50 },
  genderText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.lightText, marginTop: 4 },
  targetWeightBox: {
    backgroundColor: '#F8F8F8', borderRadius: BorderRadius.xl,
    padding: 14, alignItems: 'center', marginBottom: 14,
    borderWidth: 2, borderColor: Colors.primary,
  },
  insightBox: {
    backgroundColor: Colors.amber50, borderWidth: 1, borderColor: Colors.amber100,
    borderRadius: BorderRadius.xl, padding: 14,
  },
  insightText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.amber800, lineHeight: 20 },

  // BMI
  bmiCard: { backgroundColor: '#111', borderRadius: 20, padding: 20, marginBottom: 14 },
  bmiLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: '#666', marginBottom: 4 },
  bmiTopRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  bmiVal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.display, color: '#fff' },
  bmiBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    borderRadius: 40, paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1,
  },
  bmiBadgeText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.caption },
  bmiTrack: {
    height: 6, borderRadius: 3, marginBottom: 6, position: 'relative',
    overflow: 'visible',
    // Gradient approximation
    backgroundColor: '#22C55E',
  },
  bmiPointer: {
    width: 12, height: 12, backgroundColor: '#fff', borderRadius: 6,
    position: 'absolute', top: -3,
    shadowColor: '#000', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.3, shadowRadius: 2, elevation: 3,
  },
  bmiLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  bmiLabelText: { fontFamily: 'DMSans_400Regular', fontSize: 10, color: '#555' },
  bmiTargetRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 14, backgroundColor: '#F8F8F8', borderRadius: 12, marginBottom: 8,
  },
  bmiTargetLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: '#555' },
  bmiTargetVal: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: Colors.lightText },
  ffBadge: { backgroundColor: Colors.amber50, borderRadius: 40, paddingHorizontal: 10, paddingVertical: 2 },
  ffBadgeText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.sm, color: Colors.primary },

  // Timeline
  timelineCard: {
    backgroundColor: Colors.amber50, borderWidth: 2, borderColor: Colors.amber100,
    borderRadius: 20, padding: 20, marginBottom: 14,
  },
  timelinePred: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: '#666', marginBottom: 4 },
  timelineWeight: { fontFamily: 'Syne_800ExtraBold', fontSize: 26, color: Colors.lightText, marginBottom: 2 },
  timelineSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: '#999', marginBottom: 16 },
  timelineOk: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.green50, borderWidth: 1, borderColor: Colors.green200,
    borderRadius: 12, padding: 14, marginBottom: 10,
  },
  timelineOkLabel: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: Colors.green800 },
  timelineOkSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: '#4ADE80' },

  // Schedule
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 8, marginBottom: 14 },
  dayBtn: {
    width: '22%', height: 72, borderRadius: BorderRadius.xl,
    alignItems: 'center', justifyContent: 'center', gap: 2,
    backgroundColor: '#F5F5F5', borderWidth: 2, borderColor: 'transparent',
  },
  dayBtnActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  todayBadge: {
    position: 'absolute', top: -5, right: -5, backgroundColor: '#111',
    borderRadius: 4, paddingHorizontal: 5, paddingVertical: 2,
  },
  todayText: { fontFamily: 'Syne_700Bold', fontSize: 9, color: '#fff' },
  dayName: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body2, color: Colors.lightText },
  dayCheck: { fontSize: 14, color: '#fff' },
  reminderRow: {
    marginHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', backgroundColor: '#F8F8F8', borderRadius: BorderRadius.xl,
    padding: 14, marginBottom: 16,
  },
  reminderLabel: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body, color: Colors.lightText },
  reminderSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.lightTextTertiary },
  toggle: { width: 44, height: 24, backgroundColor: '#ddd', borderRadius: 12, justifyContent: 'center', padding: 3 },
  toggleOn: { backgroundColor: Colors.primary },
  toggleDot: { width: 18, height: 18, backgroundColor: '#fff', borderRadius: 9, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 3, elevation: 2 },
  toggleDotOn: { alignSelf: 'flex-end' },

  // Equipment
  equipCard: { borderWidth: 2, borderColor: '#eee', borderRadius: BorderRadius['2xl'], overflow: 'hidden' },
  equipCardActive: { borderColor: Colors.primary },
  equipMain: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14,
  },
  equipTitle: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: Colors.lightText },
  equipSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.lightTextTertiary },
  equipTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 16, paddingBottom: 12 },
  equipTag: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5',
    borderRadius: 40, paddingHorizontal: 10, paddingVertical: 4,
  },
  equipTagActive: { backgroundColor: Colors.amber50 },
  equipTagText: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.sm, color: '#666' },

  // Loading
  loadingContainer: { flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center', padding: 40 },
  loadingRing: { width: 120, height: 120, position: 'relative', marginBottom: 28, alignItems: 'center', justifyContent: 'center' },
  ringPercent: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  ringPercentText: { fontFamily: 'Syne_800ExtraBold', fontSize: 28, color: '#fff' },
  loadingLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.textSecondary, marginBottom: 36 },
  loadingStat: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.mega, color: Colors.primary, marginBottom: 4 },
  loadingStatSub: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body1, color: Colors.text, marginBottom: 28 },
  ratingCard: { backgroundColor: Colors.surface, borderRadius: BorderRadius['2xl'], padding: 16, alignItems: 'center', width: '100%' },
  ratingNum: { fontFamily: 'Syne_800ExtraBold', fontSize: 28, color: '#fff', marginBottom: 4 },
  ratingLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textSecondary, marginTop: 6 },

  // Shared
  fullButton: { marginHorizontal: 20, marginBottom: 28 },
});
