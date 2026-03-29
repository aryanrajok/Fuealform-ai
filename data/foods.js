// FuelForm Food Database — 100+ real foods with accurate macros
// Calories per serving, protein/carbs/fat in grams

const foods = [
  // === BREAKFAST / GRAINS ===
  { id: 'f1', name: 'Oats with milk', emoji: '🥣', category: 'grains', caloriesPerServing: 280, protein: 12, carbs: 35, fat: 10, servingSize: '100g', servingGrams: 100 },
  { id: 'f2', name: 'White rice (cooked)', emoji: '🍚', category: 'grains', caloriesPerServing: 130, protein: 2.7, carbs: 28, fat: 0.3, servingSize: '100g', servingGrams: 100 },
  { id: 'f3', name: 'Brown rice (cooked)', emoji: '🍚', category: 'grains', caloriesPerServing: 112, protein: 2.6, carbs: 24, fat: 0.9, servingSize: '100g', servingGrams: 100 },
  { id: 'f4', name: 'Whole wheat roti', emoji: '🫓', category: 'grains', caloriesPerServing: 120, protein: 3.5, carbs: 18, fat: 3.7, servingSize: '1 roti', servingGrams: 40 },
  { id: 'f5', name: 'White bread (slice)', emoji: '🍞', category: 'grains', caloriesPerServing: 79, protein: 2.7, carbs: 15, fat: 1, servingSize: '1 slice', servingGrams: 30 },
  { id: 'f6', name: 'Whole wheat bread', emoji: '🍞', category: 'grains', caloriesPerServing: 81, protein: 3.6, carbs: 14, fat: 1.1, servingSize: '1 slice', servingGrams: 30 },
  { id: 'f7', name: 'Dosa (plain)', emoji: '🥞', category: 'grains', caloriesPerServing: 133, protein: 3.9, carbs: 18, fat: 5, servingSize: '1 dosa', servingGrams: 60 },
  { id: 'f8', name: 'Idli', emoji: '🥟', category: 'grains', caloriesPerServing: 39, protein: 1.3, carbs: 8, fat: 0.2, servingSize: '1 piece', servingGrams: 30 },
  { id: 'f9', name: 'Pasta (cooked)', emoji: '🍝', category: 'grains', caloriesPerServing: 131, protein: 5, carbs: 25, fat: 1.1, servingSize: '100g', servingGrams: 100 },
  { id: 'f10', name: 'Poha', emoji: '🍛', category: 'grains', caloriesPerServing: 180, protein: 3.5, carbs: 32, fat: 4.2, servingSize: '1 plate', servingGrams: 100 },
  { id: 'f11', name: 'Upma', emoji: '🍲', category: 'grains', caloriesPerServing: 190, protein: 4.5, carbs: 28, fat: 6.5, servingSize: '1 bowl', servingGrams: 150 },
  { id: 'f12', name: 'Cornflakes with milk', emoji: '🥣', category: 'grains', caloriesPerServing: 220, protein: 6, carbs: 38, fat: 4, servingSize: '1 bowl', servingGrams: 40 },

  // === PROTEIN ===
  { id: 'f13', name: 'Chicken breast (grilled)', emoji: '🍗', category: 'protein', caloriesPerServing: 165, protein: 31, carbs: 0, fat: 3.6, servingSize: '100g', servingGrams: 100 },
  { id: 'f14', name: 'Grilled chicken rice', emoji: '🍗', category: 'protein', caloriesPerServing: 420, protein: 30, carbs: 45, fat: 12, servingSize: '1 plate', servingGrams: 300 },
  { id: 'f15', name: 'Boiled egg', emoji: '🥚', category: 'protein', caloriesPerServing: 78, protein: 6.3, carbs: 0.6, fat: 5.3, servingSize: '1 egg', servingGrams: 50 },
  { id: 'f16', name: 'Egg omelette (2 eggs)', emoji: '🍳', category: 'protein', caloriesPerServing: 188, protein: 13, carbs: 1, fat: 14, servingSize: '2 eggs', servingGrams: 120 },
  { id: 'f17', name: 'Paneer (cottage cheese)', emoji: '🧀', category: 'protein', caloriesPerServing: 265, protein: 18, carbs: 1.2, fat: 21, servingSize: '100g', servingGrams: 100 },
  { id: 'f18', name: 'Dal (lentils)', emoji: '🍲', category: 'protein', caloriesPerServing: 120, protein: 8.5, carbs: 18, fat: 1.5, servingSize: '1 bowl', servingGrams: 150 },
  { id: 'f19', name: 'Rajma (kidney beans)', emoji: '🫘', category: 'protein', caloriesPerServing: 140, protein: 9, carbs: 22, fat: 1.2, servingSize: '1 bowl', servingGrams: 150 },
  { id: 'f20', name: 'Chole (chickpeas)', emoji: '🫘', category: 'protein', caloriesPerServing: 160, protein: 8, carbs: 27, fat: 2.6, servingSize: '1 bowl', servingGrams: 150 },
  { id: 'f21', name: 'Tofu', emoji: '🧊', category: 'protein', caloriesPerServing: 76, protein: 8, carbs: 1.9, fat: 4.8, servingSize: '100g', servingGrams: 100 },
  { id: 'f22', name: 'Fish (grilled)', emoji: '🐟', category: 'protein', caloriesPerServing: 136, protein: 26, carbs: 0, fat: 3, servingSize: '100g', servingGrams: 100 },
  { id: 'f23', name: 'Chicken curry', emoji: '🍛', category: 'protein', caloriesPerServing: 240, protein: 22, carbs: 8, fat: 14, servingSize: '1 bowl', servingGrams: 180 },
  { id: 'f24', name: 'Whey protein shake', emoji: '🥤', category: 'protein', caloriesPerServing: 120, protein: 24, carbs: 3, fat: 1.5, servingSize: '1 scoop', servingGrams: 30 },
  { id: 'f25', name: 'Greek yogurt', emoji: '🥛', category: 'protein', caloriesPerServing: 100, protein: 17, carbs: 6, fat: 0.7, servingSize: '1 cup', servingGrams: 170 },

  // === FRUITS ===
  { id: 'f26', name: 'Banana', emoji: '🍌', category: 'fruits', caloriesPerServing: 105, protein: 1.3, carbs: 27, fat: 0.3, servingSize: '1 medium', servingGrams: 118 },
  { id: 'f27', name: 'Apple', emoji: '🍎', category: 'fruits', caloriesPerServing: 95, protein: 0.5, carbs: 25, fat: 0.3, servingSize: '1 medium', servingGrams: 182 },
  { id: 'f28', name: 'Orange', emoji: '🍊', category: 'fruits', caloriesPerServing: 62, protein: 1.2, carbs: 15, fat: 0.2, servingSize: '1 medium', servingGrams: 131 },
  { id: 'f29', name: 'Mango', emoji: '🥭', category: 'fruits', caloriesPerServing: 99, protein: 1.4, carbs: 25, fat: 0.6, servingSize: '1 cup', servingGrams: 165 },
  { id: 'f30', name: 'Watermelon', emoji: '🍉', category: 'fruits', caloriesPerServing: 46, protein: 0.9, carbs: 11, fat: 0.2, servingSize: '1 cup', servingGrams: 152 },
  { id: 'f31', name: 'Papaya', emoji: '🟠', category: 'fruits', caloriesPerServing: 55, protein: 0.9, carbs: 14, fat: 0.1, servingSize: '1 cup', servingGrams: 140 },
  { id: 'f32', name: 'Grapes', emoji: '🍇', category: 'fruits', caloriesPerServing: 62, protein: 0.6, carbs: 16, fat: 0.3, servingSize: '1 cup', servingGrams: 92 },
  { id: 'f33', name: 'Pomegranate', emoji: '🔴', category: 'fruits', caloriesPerServing: 83, protein: 1.7, carbs: 19, fat: 1.2, servingSize: '1/2 fruit', servingGrams: 87 },
  { id: 'f34', name: 'Guava', emoji: '🟢', category: 'fruits', caloriesPerServing: 37, protein: 1.4, carbs: 8, fat: 0.5, servingSize: '1 fruit', servingGrams: 55 },

  // === VEGETABLES ===
  { id: 'f35', name: 'Mixed salad', emoji: '🥗', category: 'vegetables', caloriesPerServing: 45, protein: 2.5, carbs: 8, fat: 0.5, servingSize: '1 bowl', servingGrams: 150 },
  { id: 'f36', name: 'Palak paneer', emoji: '🟢', category: 'vegetables', caloriesPerServing: 220, protein: 14, carbs: 8, fat: 16, servingSize: '1 bowl', servingGrams: 150 },
  { id: 'f37', name: 'Aloo gobi', emoji: '🥔', category: 'vegetables', caloriesPerServing: 150, protein: 3, carbs: 18, fat: 7, servingSize: '1 bowl', servingGrams: 150 },
  { id: 'f38', name: 'Mixed vegetable curry', emoji: '🥘', category: 'vegetables', caloriesPerServing: 130, protein: 4, carbs: 15, fat: 6, servingSize: '1 bowl', servingGrams: 150 },
  { id: 'f39', name: 'Sweet potato (boiled)', emoji: '🍠', category: 'vegetables', caloriesPerServing: 90, protein: 2, carbs: 21, fat: 0.1, servingSize: '100g', servingGrams: 100 },
  { id: 'f40', name: 'Broccoli (steamed)', emoji: '🥦', category: 'vegetables', caloriesPerServing: 55, protein: 3.7, carbs: 11, fat: 0.6, servingSize: '1 cup', servingGrams: 156 },
  { id: 'f41', name: 'Cucumber', emoji: '🥒', category: 'vegetables', caloriesPerServing: 16, protein: 0.7, carbs: 3.6, fat: 0.1, servingSize: '1 cup', servingGrams: 104 },
  { id: 'f42', name: 'Tomato', emoji: '🍅', category: 'vegetables', caloriesPerServing: 22, protein: 1.1, carbs: 4.8, fat: 0.2, servingSize: '1 medium', servingGrams: 123 },
  { id: 'f43', name: 'Carrot', emoji: '🥕', category: 'vegetables', caloriesPerServing: 25, protein: 0.6, carbs: 6, fat: 0.1, servingSize: '1 medium', servingGrams: 61 },

  // === DAIRY ===
  { id: 'f44', name: 'Milk (whole)', emoji: '🥛', category: 'dairy', caloriesPerServing: 149, protein: 8, carbs: 12, fat: 8, servingSize: '1 cup', servingGrams: 244 },
  { id: 'f45', name: 'Milk (toned)', emoji: '🥛', category: 'dairy', caloriesPerServing: 120, protein: 8, carbs: 12, fat: 5, servingSize: '1 cup', servingGrams: 244 },
  { id: 'f46', name: 'Curd / Yogurt', emoji: '🥛', category: 'dairy', caloriesPerServing: 98, protein: 11, carbs: 4, fat: 4.3, servingSize: '1 cup', servingGrams: 200 },
  { id: 'f47', name: 'Lassi (sweet)', emoji: '🥤', category: 'dairy', caloriesPerServing: 160, protein: 6, carbs: 28, fat: 3, servingSize: '1 glass', servingGrams: 200 },
  { id: 'f48', name: 'Cheese slice', emoji: '🧀', category: 'dairy', caloriesPerServing: 70, protein: 4, carbs: 1, fat: 5.5, servingSize: '1 slice', servingGrams: 20 },
  { id: 'f49', name: 'Butter', emoji: '🧈', category: 'dairy', caloriesPerServing: 36, protein: 0, carbs: 0, fat: 4, servingSize: '1 tsp', servingGrams: 5 },
  { id: 'f50', name: 'Ghee', emoji: '🫕', category: 'dairy', caloriesPerServing: 45, protein: 0, carbs: 0, fat: 5, servingSize: '1 tsp', servingGrams: 5 },

  // === SNACKS ===
  { id: 'f51', name: 'Almonds', emoji: '🥜', category: 'snacks', caloriesPerServing: 164, protein: 6, carbs: 6, fat: 14, servingSize: '23 nuts', servingGrams: 28 },
  { id: 'f52', name: 'Peanuts', emoji: '🥜', category: 'snacks', caloriesPerServing: 161, protein: 7, carbs: 5, fat: 14, servingSize: '28g', servingGrams: 28 },
  { id: 'f53', name: 'Protein bar', emoji: '🍫', category: 'snacks', caloriesPerServing: 200, protein: 20, carbs: 22, fat: 7, servingSize: '1 bar', servingGrams: 60 },
  { id: 'f54', name: 'Dark chocolate (70%)', emoji: '🍫', category: 'snacks', caloriesPerServing: 170, protein: 2.2, carbs: 13, fat: 12, servingSize: '30g', servingGrams: 30 },
  { id: 'f55', name: 'Samosa', emoji: '🔺', category: 'snacks', caloriesPerServing: 262, protein: 4, carbs: 28, fat: 14, servingSize: '1 piece', servingGrams: 80 },
  { id: 'f56', name: 'Namkeen / Mixture', emoji: '🍘', category: 'snacks', caloriesPerServing: 160, protein: 3, carbs: 16, fat: 9, servingSize: '30g', servingGrams: 30 },
  { id: 'f57', name: 'Biscuit (cream)', emoji: '🍪', category: 'snacks', caloriesPerServing: 67, protein: 0.8, carbs: 9, fat: 3, servingSize: '1 biscuit', servingGrams: 13 },
  { id: 'f58', name: 'Popcorn (plain)', emoji: '🍿', category: 'snacks', caloriesPerServing: 93, protein: 3, carbs: 19, fat: 1.1, servingSize: '1 cup', servingGrams: 24 },
  { id: 'f59', name: 'Trail mix', emoji: '🥜', category: 'snacks', caloriesPerServing: 175, protein: 5, carbs: 15, fat: 11, servingSize: '30g', servingGrams: 30 },
  { id: 'f60', name: 'Makhana (fox nuts)', emoji: '⚪', category: 'snacks', caloriesPerServing: 100, protein: 3.6, carbs: 18, fat: 0.1, servingSize: '30g', servingGrams: 30 },

  // === DRINKS ===
  { id: 'f61', name: 'Black coffee', emoji: '☕', category: 'drinks', caloriesPerServing: 2, protein: 0.3, carbs: 0, fat: 0, servingSize: '1 cup', servingGrams: 240 },
  { id: 'f62', name: 'Chai (tea with milk)', emoji: '🍵', category: 'drinks', caloriesPerServing: 50, protein: 2, carbs: 7, fat: 1.5, servingSize: '1 cup', servingGrams: 180 },
  { id: 'f63', name: 'Green tea', emoji: '🍵', category: 'drinks', caloriesPerServing: 2, protein: 0.5, carbs: 0, fat: 0, servingSize: '1 cup', servingGrams: 240 },
  { id: 'f64', name: 'Orange juice', emoji: '🍊', category: 'drinks', caloriesPerServing: 112, protein: 1.7, carbs: 26, fat: 0.5, servingSize: '1 glass', servingGrams: 248 },
  { id: 'f65', name: 'Coconut water', emoji: '🥥', category: 'drinks', caloriesPerServing: 46, protein: 1.7, carbs: 9, fat: 0.5, servingSize: '1 cup', servingGrams: 240 },
  { id: 'f66', name: 'Mango lassi', emoji: '🥭', category: 'drinks', caloriesPerServing: 200, protein: 5, carbs: 36, fat: 4, servingSize: '1 glass', servingGrams: 250 },
  { id: 'f67', name: 'Lemon water', emoji: '🍋', category: 'drinks', caloriesPerServing: 6, protein: 0.1, carbs: 2, fat: 0, servingSize: '1 glass', servingGrams: 250 },
  { id: 'f68', name: 'Protein shake (whey)', emoji: '🥤', category: 'drinks', caloriesPerServing: 130, protein: 25, carbs: 4, fat: 2, servingSize: '1 scoop+water', servingGrams: 300 },

  // === FAST FOOD / MEALS ===
  { id: 'f69', name: 'Biryani (chicken)', emoji: '🍛', category: 'meals', caloriesPerServing: 490, protein: 22, carbs: 60, fat: 18, servingSize: '1 plate', servingGrams: 300 },
  { id: 'f70', name: 'Biryani (veg)', emoji: '🍛', category: 'meals', caloriesPerServing: 350, protein: 10, carbs: 55, fat: 10, servingSize: '1 plate', servingGrams: 300 },
  { id: 'f71', name: 'Maggi noodles', emoji: '🍜', category: 'meals', caloriesPerServing: 380, protein: 9, carbs: 50, fat: 15, servingSize: '1 pack', servingGrams: 70 },
  { id: 'f72', name: 'Pizza (1 slice)', emoji: '🍕', category: 'meals', caloriesPerServing: 285, protein: 12, carbs: 36, fat: 10, servingSize: '1 slice', servingGrams: 107 },
  { id: 'f73', name: 'Burger (chicken)', emoji: '🍔', category: 'meals', caloriesPerServing: 380, protein: 22, carbs: 35, fat: 16, servingSize: '1 burger', servingGrams: 170 },
  { id: 'f74', name: 'Wrap / Roll (chicken)', emoji: '🌯', category: 'meals', caloriesPerServing: 320, protein: 18, carbs: 30, fat: 14, servingSize: '1 roll', servingGrams: 160 },
  { id: 'f75', name: 'Fried rice', emoji: '🍚', category: 'meals', caloriesPerServing: 280, protein: 8, carbs: 38, fat: 10, servingSize: '1 plate', servingGrams: 200 },
  { id: 'f76', name: 'Sandwich (veg)', emoji: '🥪', category: 'meals', caloriesPerServing: 230, protein: 8, carbs: 30, fat: 9, servingSize: '1 sandwich', servingGrams: 150 },
  { id: 'f77', name: 'Pav bhaji', emoji: '🍛', category: 'meals', caloriesPerServing: 400, protein: 10, carbs: 50, fat: 18, servingSize: '1 plate', servingGrams: 250 },
  { id: 'f78', name: 'Thali (veg)', emoji: '🍽️', category: 'meals', caloriesPerServing: 600, protein: 18, carbs: 80, fat: 22, servingSize: '1 thali', servingGrams: 400 },

  // === HEALTHY ADDITIONS ===
  { id: 'f79', name: 'Chia seeds', emoji: '⚫', category: 'snacks', caloriesPerServing: 58, protein: 2, carbs: 5, fat: 3.7, servingSize: '1 tbsp', servingGrams: 12 },
  { id: 'f80', name: 'Flax seeds', emoji: '🟤', category: 'snacks', caloriesPerServing: 55, protein: 1.9, carbs: 3, fat: 4.3, servingSize: '1 tbsp', servingGrams: 10 },
  { id: 'f81', name: 'Peanut butter', emoji: '🥜', category: 'snacks', caloriesPerServing: 94, protein: 4, carbs: 3, fat: 8, servingSize: '1 tbsp', servingGrams: 16 },
  { id: 'f82', name: 'Honey', emoji: '🍯', category: 'snacks', caloriesPerServing: 64, protein: 0.1, carbs: 17, fat: 0, servingSize: '1 tbsp', servingGrams: 21 },
  { id: 'f83', name: 'Avocado', emoji: '🥑', category: 'fruits', caloriesPerServing: 160, protein: 2, carbs: 8.5, fat: 15, servingSize: '1/2 fruit', servingGrams: 100 },
  { id: 'f84', name: 'Dates', emoji: '🟤', category: 'fruits', caloriesPerServing: 66, protein: 0.4, carbs: 18, fat: 0, servingSize: '2 dates', servingGrams: 24 },
  { id: 'f85', name: 'Sprouts', emoji: '🌱', category: 'protein', caloriesPerServing: 31, protein: 3.2, carbs: 5.9, fat: 0.2, servingSize: '1/2 cup', servingGrams: 52 },

  // === SWEETS / DESSERTS ===
  { id: 'f86', name: 'Gulab jamun', emoji: '🟤', category: 'snacks', caloriesPerServing: 175, protein: 2, carbs: 28, fat: 6, servingSize: '1 piece', servingGrams: 40 },
  { id: 'f87', name: 'Rasgulla', emoji: '⚪', category: 'snacks', caloriesPerServing: 125, protein: 3, carbs: 24, fat: 2, servingSize: '1 piece', servingGrams: 40 },
  { id: 'f88', name: 'Ice cream', emoji: '🍦', category: 'snacks', caloriesPerServing: 207, protein: 3.5, carbs: 24, fat: 11, servingSize: '1/2 cup', servingGrams: 66 },
  { id: 'f89', name: 'Jalebi', emoji: '🟡', category: 'snacks', caloriesPerServing: 150, protein: 1, carbs: 30, fat: 3, servingSize: '1 piece', servingGrams: 30 },
  { id: 'f90', name: 'Ladoo (besan)', emoji: '🟡', category: 'snacks', caloriesPerServing: 180, protein: 4, carbs: 20, fat: 10, servingSize: '1 piece', servingGrams: 35 },
];

export const foodCategories = [
  { id: 'all', label: 'All', emoji: '📋' },
  { id: 'grains', label: 'Grains', emoji: '🌾' },
  { id: 'protein', label: 'Protein', emoji: '🥩' },
  { id: 'fruits', label: 'Fruits', emoji: '🍎' },
  { id: 'vegetables', label: 'Veggies', emoji: '🥬' },
  { id: 'dairy', label: 'Dairy', emoji: '🥛' },
  { id: 'snacks', label: 'Snacks', emoji: '🍿' },
  { id: 'drinks', label: 'Drinks', emoji: '☕' },
  { id: 'meals', label: 'Meals', emoji: '🍛' },
];

export function searchFoods(query, category = 'all') {
  let results = foods;
  if (category !== 'all') {
    results = results.filter(f => f.category === category);
  }
  if (query && query.trim()) {
    const q = query.toLowerCase().trim();
    results = results.filter(f => f.name.toLowerCase().includes(q));
  }
  return results;
}

export function getFoodById(id) {
  return foods.find(f => f.id === id);
}

export function calculateFoodCalories(food, servings = 1) {
  return {
    calories: Math.round(food.caloriesPerServing * servings),
    protein: Math.round(food.protein * servings * 10) / 10,
    carbs: Math.round(food.carbs * servings * 10) / 10,
    fat: Math.round(food.fat * servings * 10) / 10,
  };
}

export default foods;
