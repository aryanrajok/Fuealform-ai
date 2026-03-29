// Add Food modal — search, filter by category, adjust servings
// MyFitnessPal-style food search with 90+ foods database
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, FontSizes, BorderRadius } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { searchFoods, foodCategories, calculateFoodCalories } from '../data/foods';
import { saveMeal, getTodayStr } from '../utils/storage';

export default function AddFood() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { dispatch } = useApp();
  const mealType = params.mealType || 'snacks';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedFood, setSelectedFood] = useState(null);
  const [servings, setServings] = useState(1);

  const results = useMemo(() => searchFoods(query, category), [query, category]);

  async function handleAddFood() {
    if (!selectedFood) return;

    const foodEntry = {
      ...selectedFood,
      servings,
      caloriesPerServing: selectedFood.caloriesPerServing,
      protein: selectedFood.protein,
      carbs: selectedFood.carbs,
      fat: selectedFood.fat,
    };

    await saveMeal(getTodayStr(), mealType, foodEntry);
    dispatch({ type: 'ADD_MEAL', payload: { mealType, food: foodEntry } });
    router.back();
  }

  const mealLabels = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snacks: 'Snacks' };

  if (selectedFood) {
    const macros = calculateFoodCalories(selectedFood, servings);
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setSelectedFood(null)}>
            <Text style={styles.backBtn}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add to {mealLabels[mealType]}</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          <View style={styles.foodDetailCard}>
            <Text style={styles.detailEmoji}>{selectedFood.emoji}</Text>
            <Text style={styles.detailName}>{selectedFood.name}</Text>
            <Text style={styles.detailServing}>{selectedFood.servingSize}</Text>
          </View>

          {/* Serving adjuster */}
          <View style={styles.servingRow}>
            <Text style={styles.servingLabel}>Servings</Text>
            <View style={styles.servingCounter}>
              <TouchableOpacity onPress={() => setServings(Math.max(0.5, servings - 0.5))} style={styles.servingBtn}>
                <Text style={styles.servingBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.servingVal}>{servings}</Text>
              <TouchableOpacity onPress={() => setServings(servings + 0.5)} style={styles.servingBtn}>
                <Text style={styles.servingBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Macro preview */}
          <View style={styles.macroPreview}>
            {[
              { label: 'Calories', value: macros.calories, unit: 'kcal', color: Colors.primary },
              { label: 'Protein', value: macros.protein, unit: 'g', color: Colors.info },
              { label: 'Carbs', value: macros.carbs, unit: 'g', color: Colors.success },
              { label: 'Fat', value: macros.fat, unit: 'g', color: Colors.warning },
            ].map((m, i) => (
              <View key={i} style={styles.macroItem}>
                <View style={[styles.macroDot, { backgroundColor: m.color }]} />
                <Text style={styles.macroLabel}>{m.label}</Text>
                <Text style={[styles.macroVal, { color: m.color }]}>{Math.round(m.value)}{m.unit}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.addFoodBtn} onPress={handleAddFood}>
          <Text style={styles.addFoodBtnText}>Add to {mealLabels[mealType]} (+{macros.calories} kcal)</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backBtn}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add to {mealLabels[mealType]}</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Search food..."
          placeholderTextColor={Colors.textTertiary}
          autoFocus
        />
      </View>

      {/* Category filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {foodCategories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryBtn, category === cat.id && styles.categoryBtnActive]}
            onPress={() => setCategory(cat.id)}
          >
            <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
            <Text style={[styles.categoryText, category === cat.id && styles.categoryTextActive]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results */}
      <ScrollView style={styles.resultsList} showsVerticalScrollIndicator={false}>
        {results.length === 0 ? (
          <View style={styles.emptySearch}>
            <Text style={{ fontSize: 32 }}>🔍</Text>
            <Text style={styles.emptyText}>No foods found</Text>
          </View>
        ) : (
          results.map(food => (
            <TouchableOpacity
              key={food.id}
              style={styles.foodRow}
              onPress={() => { setSelectedFood(food); setServings(1); }}
              activeOpacity={0.7}
            >
              <Text style={styles.foodRowEmoji}>{food.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.foodRowName}>{food.name}</Text>
                <Text style={styles.foodRowSub}>{food.servingSize} · {food.protein}g protein</Text>
              </View>
              <Text style={styles.foodRowCal}>{food.caloriesPerServing}</Text>
              <Text style={styles.foodRowCalUnit}>kcal</Text>
            </TouchableOpacity>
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

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 14, paddingBottom: 10 },
  headerTitle: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.h4, color: Colors.text },
  backBtn: { fontSize: 18, color: Colors.textSecondary, padding: 4 },

  searchContainer: { paddingHorizontal: 20, marginBottom: 10 },
  searchInput: {
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
    borderRadius: BorderRadius.xl, paddingHorizontal: 16, paddingVertical: 12,
    fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.text,
  },

  categoryScroll: { paddingLeft: 20, marginBottom: 10, maxHeight: 44 },
  categoryBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: Colors.surface, borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 6, marginRight: 8,
    borderWidth: 1, borderColor: Colors.border,
  },
  categoryBtnActive: { backgroundColor: Colors.primaryMuted, borderColor: Colors.primary },
  categoryEmoji: { fontSize: 14 },
  categoryText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.caption, color: Colors.textSecondary },
  categoryTextActive: { color: Colors.primary, fontFamily: 'DMSans_500Medium' },

  resultsList: { flex: 1, paddingHorizontal: 20 },
  foodRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, borderWidth: 1, borderColor: Colors.border,
    padding: 14, marginBottom: 8,
  },
  foodRowEmoji: { fontSize: 24, width: 32, textAlign: 'center' },
  foodRowName: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body2, color: Colors.text },
  foodRowSub: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.sm, color: Colors.textTertiary },
  foodRowCal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h4, color: Colors.primary },
  foodRowCalUnit: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.xs, color: Colors.textSecondary },

  emptySearch: { alignItems: 'center', paddingVertical: 40 },
  emptyText: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.textSecondary, marginTop: 8 },

  // Food detail
  foodDetailCard: { alignItems: 'center', paddingVertical: 24 },
  detailEmoji: { fontSize: 56, marginBottom: 12 },
  detailName: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h1, color: Colors.text },
  detailServing: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body2, color: Colors.textSecondary, marginTop: 4 },

  servingRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: Colors.surface, borderRadius: BorderRadius.lg, padding: 16,
    borderWidth: 1, borderColor: Colors.border, marginBottom: 16,
  },
  servingLabel: { fontFamily: 'DMSans_500Medium', fontSize: FontSizes.body, color: Colors.text },
  servingCounter: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  servingBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surface3, alignItems: 'center', justifyContent: 'center' },
  servingBtnText: { fontFamily: 'Syne_700Bold', fontSize: 18, color: Colors.text },
  servingVal: { fontFamily: 'Syne_800ExtraBold', fontSize: FontSizes.h2, color: Colors.text, minWidth: 30, textAlign: 'center' },

  macroPreview: { backgroundColor: Colors.surface, borderRadius: BorderRadius['2xl'], padding: 16, borderWidth: 1, borderColor: Colors.border },
  macroItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  macroDot: { width: 8, height: 8, borderRadius: 4 },
  macroLabel: { fontFamily: 'DMSans_400Regular', fontSize: FontSizes.body, color: Colors.text, flex: 1 },
  macroVal: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body },

  addFoodBtn: { backgroundColor: Colors.primary, borderRadius: BorderRadius['2xl'], paddingVertical: 16, marginHorizontal: 20, marginBottom: 28, alignItems: 'center' },
  addFoodBtnText: { fontFamily: 'Syne_700Bold', fontSize: FontSizes.body1, color: '#fff' },
});
