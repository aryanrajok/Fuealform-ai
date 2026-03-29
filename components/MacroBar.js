import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSizes, BorderRadius } from '../constants/theme';

export default function MacroBar({
  label,
  current,
  target,
  color = Colors.primary,
  unit = 'g',
  showBar = true,
}) {
  const percent = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  const isCalories = unit === 'kcal' || label === 'Calories';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color }]}>
        {Math.round(current)}{!isCalories ? unit : ''}
      </Text>
      <Text style={styles.max}>/ {target}{isCalories ? '' : unit}</Text>
      {showBar && (
        <View style={styles.barTrack}>
          <View
            style={[
              styles.barFill,
              { width: `${percent}%`, backgroundColor: color },
            ]}
          />
        </View>
      )}
    </View>
  );
}

export function MacroBarRow({ macros, targets }) {
  return (
    <View style={styles.row}>
      <MacroBar
        label="Calories"
        current={macros.calories}
        target={targets.calories}
        color={Colors.primary}
        unit="kcal"
      />
      <MacroBar
        label="Protein"
        current={macros.protein}
        target={targets.protein}
        color={Colors.info}
        unit="g"
      />
      <MacroBar
        label="Carbs"
        current={macros.carbs}
        target={targets.carbs}
        color={Colors.success}
        unit="g"
      />
      <MacroBar
        label="Fat"
        current={macros.fat}
        target={targets.fat}
        color={Colors.warning}
        unit="g"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: {
    fontFamily: 'DMSans_400Regular',
    fontSize: FontSizes.xs,
    color: Colors.textTertiary,
    marginBottom: 2,
  },
  value: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: FontSizes.h4,
    color: Colors.text,
  },
  max: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 9,
    color: Colors.textTertiary,
  },
  barTrack: {
    width: '100%',
    height: 3,
    backgroundColor: Colors.surface3,
    borderRadius: 2,
    marginTop: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
});
