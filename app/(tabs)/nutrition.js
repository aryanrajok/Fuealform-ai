// Nutrition Log — from HTML prototype #s18
// MyFitnessPal-style meal diary with macro tracking

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Colors, FontSizes, BorderRadius } from '../../constants/theme';
import { useApp, useTodaysMacros } from '../../context/AppContext';
import { MacroBarRow } from '../../components/MacroBar';
import { loadMeals, removeMeal, getTodayStr } from '../../utils/storage';

const MEAL_TYPES = [
  { key: 'breakfast', label: 'Breakfast', emoji: '🌅' },
  { key: 'lunch', label: 'Lunch', emoji: '☀️' },
  { key: 'dinner', label: 'Dinner', emoji: '🌙' },
  { key: 'snacks', label: 'Snacks', emoji: '🍿' },
];

export default function Nutrition() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const macros = useTodaysMacros(state);
  const remaining = Math.max(0, state.macroTargets.calories - Math.round(macros.calories));

  // Refresh meals when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      async function refresh() {
        const meals = await loadMeals(getTodayStr());
        dispatch({ type: 'SET_TODAYS_MEALS', payload: meals });
      }
      refresh();
    }, [])
  );

  function getMealCalories(mealType) {
    const foods = state.todaysMeals[mealType] || [];
    return foods.reduce((sum, f) => sum + (f.caloriesPerServing || 0) * (f.servings || 1), 0);
  }

  async function handleRemoveFood(mealType, foodId) {
    Alert.alert('Remove food?', 'This will remove this item from your log.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove', style: 'destructive',
        onPress: async () => {
          await removeMeal(getTodayStr(), mealType, foodId);
          dispatch({ type: 'REMOVE_MEAL', payload: { mealType, foodId } });
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Today's nutrition</Text>
        </View>

        {/* Search bar placeholder */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push({ pathname: '/add-food', params: { mealType: 'snacks' } })}
        >
          <Text style={{ fontSize: 16 }}>🔍</Text>
          <Text style={styles.searchText}>Search food or scan barcode…</Text>
        </TouchableOpacity>

        {/* Macro bars — from HTML prototype nutri-macros */}
        <MacroBarRow macros={macros} targets={state.macroTargets} />

        {/* Meal sections — from HTML prototype meal-section */}
        <View style={styles.mealSections}>
          {MEAL_TYPES.map(meal => {
            const foods = state.todaysMeals[meal.key] || [];
            const cals = getMealCalories(meal.key);
            const isNextToLog = foods.length === 0 && remaining > 0;

            return (
              <View key={meal.key} style={styles.mealSection}>
                <View style={styles.mealHeader}>
                  <Text style={styles.mealTitle}>{meal.emoji} {meal.label}</Text>
                  <Text style={styles.mealCals}>{cals > 0 ? `${Math.round(cals)} kcal` : 'Not logged yet'}</Text>
                </View>

                {/* Food items */}
                {foods.map((food, i) => (
                  <TouchableOpacity
                    key={food.id || i}
                    style={styles.foodItem}
                    onLongPress={() => handleRemoveFood(meal.key, food.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.foodEmoji}>{food.emoji || '🍽️'}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.foodName}>{food.name}</Text>
                      <Text style={styles.foodSub}>
                        {food.servingSize || '1 serving'} · {Math.round(food.protein * (food.servings || 1))}g protein · {Math.round(food.carbs * (food.servings || 1))}g carbs
                      </Text>
                    </View>
                    <Text style={styles.foodCals}>{Math.round(food.caloriesPerServing * (food.servings || 1))}</Text>
                  </TouchableOpacity>
                ))}

                {/* Add food button */}
                <TouchableOpacity
                  style={[styles.addBtn, isNextToLog && styles.addBtnHighlight]}
                  onPress={() => router.push({ pathname: '/add-food', params: { mealType: meal.key } })}
                >
                  <View style={[styles.addPlus, isNextToLog && styles.addPlusHighlight]}>
                    <Text style={[styles.addPlusText, isNextToLog && { color: '#fff' }]}>+</Text>
                  </View>
                  <Text style={[styles.addText, isNextToLog && { color: Colors.primary, fontFamily: 'DMSans_500Medium' }]}>
                    {isNextToLog ? `Log ${meal.label.toLowerCase()} — ${remaining} kcal remaining` : `Add ${meal.label.toLowerCase()} item`}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.bg },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { paddingTop: 16, marginBottom: 14 },
  title: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h2, color: Colors.text },

  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: BorderRadius.xl, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 16,
  },
  searchText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.textSecondary },

  mealSections: { marginTop: 16, gap: 14 },
  mealSection: { marginBottom: 6 },
  mealHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  mealTitle: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.text },
  mealCals: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textTertiary },

  foodItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, borderWidth: 1, borderColor: Colors.border,
    padding: 12, marginBottom: 6,
  },
  foodEmoji: { fontSize: 22, width: 30, textAlign: 'center' },
  foodName: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.text },
  foodSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary },
  foodCals: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body, color: Colors.primary },

  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderWidth: 1, borderStyle: 'dashed', borderColor: Colors.border,
    borderRadius: BorderRadius.lg, padding: 12,
  },
  addBtnHighlight: { borderColor: Colors.primary, backgroundColor: 'rgba(249,115,22,0.05)' },
  addPlus: {
    width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.primaryMuted,
    alignItems: 'center', justifyContent: 'center',
  },
  addPlusHighlight: { backgroundColor: Colors.primary },
  addPlusText: { fontFamily: 'DMSans_500Medium', fontSize: 14, color: Colors.primary },
  addText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textTertiary },
});
