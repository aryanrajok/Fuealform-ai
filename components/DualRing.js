// FuelForm Signature Dual Ring — The hero component
// Orange ring = workout progress, Green ring = nutrition progress
// Referenced from HTML prototype's #s15 Home Dashboard SVG ring

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors, FontSizes } from '../constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function DualRing({
  workoutPercent = 0,
  nutritionPercent = 0,
  size = 200,
  strokeWidth = 18,
  showLabel = true,
}) {
  const animatedWorkout = useRef(new Animated.Value(0)).current;
  const animatedNutrition = useRef(new Animated.Value(0)).current;

  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(animatedWorkout, {
        toValue: workoutPercent,
        duration: 1200,
        useNativeDriver: false,
      }),
      Animated.timing(animatedNutrition, {
        toValue: nutritionPercent,
        duration: 1200,
        useNativeDriver: false,
      }),
    ]).start();
  }, [workoutPercent, nutritionPercent]);

  const workoutOffset = circumference * (1 - Math.min(workoutPercent, 100) / 100);
  const nutritionOffset = circumference * (1 - Math.min(nutritionPercent, 100) / 100);

  const totalPercent = Math.round((workoutPercent + nutritionPercent) / 2);

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {/* Background tracks */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={Colors.surface2}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={center}
          cy={center}
          r={radius - strokeWidth - 4}
          stroke={Colors.surface2}
          strokeWidth={strokeWidth - 4}
          fill="none"
        />

        {/* Workout ring (outer, orange) */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={Colors.primary}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={workoutOffset}
          transform={`rotate(-90 ${center} ${center})`}
          opacity={0.9}
        />

        {/* Nutrition ring (inner, green) */}
        <Circle
          cx={center}
          cy={center}
          r={radius - strokeWidth - 4}
          stroke={Colors.success}
          strokeWidth={strokeWidth - 4}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={nutritionOffset * ((radius - strokeWidth - 4) / radius)}
          transform={`rotate(-90 ${center} ${center})`}
          opacity={0.85}
        />
      </Svg>

      {showLabel && (
        <View style={styles.labelContainer}>
          <Text style={styles.labelDay}>Today</Text>
          <Text style={styles.labelPercent}>{totalPercent}%</Text>
          <Text style={styles.labelSub}>ring closed</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelDay: {
    fontFamily: 'DMSans_400Regular',
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  labelPercent: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: FontSizes.display,
    color: Colors.text,
    marginTop: -2,
  },
  labelSub: {
    fontFamily: 'DMSans_400Regular',
    fontSize: FontSizes.sm,
    color: Colors.textTertiary,
    marginTop: -4,
  },
});
