// Paywall — Premium upgrade screen
// From HTML prototype #s14
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, FontSizes, BorderRadius } from '../constants/theme';

export default function Paywall() {
  const router = useRouter();

  const features = [
    { emoji: '🏋️', title: 'Unlimited workout plans', sub: 'Custom plans for every goal' },
    { emoji: '🍎', title: 'Full food database', sub: '90+ foods with macros' },
    { emoji: '📊', title: 'Advanced analytics', sub: 'Detailed progress charts' },
    { emoji: '🤖', title: 'AI meal suggestions', sub: 'Smart meal recommendations' },
    { emoji: '🔔', title: 'Smart reminders', sub: 'Never miss a workout' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Close */}
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={{ fontSize: 28 }}>⚡</Text>
          </View>
          <Text style={styles.title}>Upgrade to Premium</Text>
          <Text style={styles.sub}>Unlock the full FuelForm experience</Text>
        </View>

        {/* Discount badge */}
        <View style={styles.discountBadge}>
          <Text style={styles.discountIcon}>🔥</Text>
          <Text style={styles.discountText}>25% OFF — Limited time offer</Text>
        </View>

        {/* Plan options */}
        <View style={styles.planRow}>
          <View style={styles.planCard}>
            <Text style={styles.planLabel}>Monthly</Text>
            <Text style={styles.planPrice}>₹299</Text>
            <Text style={styles.planPer}>/month</Text>
          </View>
          <View style={[styles.planCard, styles.planCardPop]}>
            <View style={styles.popularBadge}><Text style={styles.popularText}>Best Value</Text></View>
            <Text style={styles.planLabel}>Lifetime</Text>
            <Text style={[styles.planPrice, { color: Colors.primary }]}>₹999</Text>
            <Text style={styles.planPer}>one-time</Text>
            <Text style={styles.planSave}>Save ₹2,589/year</Text>
          </View>
        </View>

        {/* Features */}
        <View style={styles.featuresList}>
          {features.map((f, i) => (
            <View key={i} style={styles.featureRow}>
              <Text style={styles.featureEmoji}>{f.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureSub}>{f.sub}</Text>
              </View>
              <Text style={styles.featureCheck}>✓</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.ctaBtn}>
          <Text style={styles.ctaBtnText}>Start my plan — ₹999 lifetime</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipBtn} onPress={() => router.back()}>
          <Text style={styles.skipText}>Continue with free plan</Text>
        </TouchableOpacity>

        <Text style={styles.guarantee}>💳 Secure payment · Cancel anytime</Text>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  container: { flex: 1, paddingHorizontal: 20 },
  closeBtn: { alignSelf: 'flex-end', padding: 12, marginTop: 4 },
  closeText: { fontSize: 20, color: Colors.textSecondary },

  header: { alignItems: 'center', marginBottom: 20 },
  logo: {
    width: 56, height: 56, backgroundColor: Colors.primary, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
    shadowColor: Colors.primary, shadowOpacity: 0.4, shadowRadius: 20, elevation: 12,
  },
  title: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.text },
  sub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginTop: 4 },

  discountBadge: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: Colors.dangerMuted, borderWidth: 1, borderColor: Colors.dangerBorder,
    borderRadius: 40, paddingVertical: 8, paddingHorizontal: 16, marginBottom: 20,
  },
  discountIcon: { fontSize: 14 },
  discountText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body2, color: Colors.danger },

  planRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  planCard: {
    flex: 1, backgroundColor: Colors.surface, borderRadius: BorderRadius['2xl'],
    padding: 16, alignItems: 'center', borderWidth: 1, borderColor: Colors.border,
  },
  planCardPop: { borderColor: Colors.primary, borderWidth: 2, backgroundColor: Colors.primaryMuted },
  popularBadge: { position: 'absolute', top: -10, backgroundColor: Colors.primary, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 2 },
  popularText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.xs, color: '#fff' },
  planLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginTop: 8 },
  planPrice: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.display2, color: Colors.text },
  planPer: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary },
  planSave: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.sm, color: Colors.success, marginTop: 4 },

  featuresList: { marginBottom: 20 },
  featureRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: 14,
    marginBottom: 6, borderWidth: 1, borderColor: Colors.border,
  },
  featureEmoji: { fontSize: 20, width: 30, textAlign: 'center' },
  featureTitle: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.text },
  featureSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary },
  featureCheck: { fontSize: 16, color: Colors.success },

  ctaBtn: { backgroundColor: Colors.primary, borderRadius: BorderRadius['2xl'], paddingVertical: 16, alignItems: 'center', marginBottom: 12 },
  ctaBtnText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body1, color: '#fff' },

  skipBtn: { alignItems: 'center', paddingVertical: 12 },
  skipText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, textDecorationLine: 'underline' },

  guarantee: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary, textAlign: 'center', marginTop: 8 },
});
