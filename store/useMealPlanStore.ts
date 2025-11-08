import { create } from 'zustand';
import { Recipe, MealPlan, GroceryItem } from '@/lib/types';

interface MealPlanStore {
  mealPlans: Record<string, MealPlan>; 
  groceryList: GroceryItem[];
  
  addMealToPlan: (date: string, mealType: 'breakfast' | 'lunch' | 'dinner' | 'snacks', recipe: Recipe) => void;
  removeMealFromPlan: (date: string, mealType: 'breakfast' | 'lunch' | 'dinner' | 'snacks', recipeId?: number) => void;
  getMealPlanForDate: (date: string) => MealPlan | undefined;
  generateGroceryList: (startDate: string, endDate: string) => void;
  toggleGroceryItem: (id: string) => void;
  clearGroceryList: () => void;
  loadMealPlans: () => void;
}

export const useMealPlanStore = create<MealPlanStore>((set, get) => ({
  mealPlans: {},
  groceryList: [],

  addMealToPlan: (date, mealType, recipe) => {
    set((state) => {
      const existingPlan = state.mealPlans[date] || {
        date,
        snacks: [],
      };

      let updatedPlan: MealPlan;

      if (mealType === 'snacks') {
        updatedPlan = {
          ...existingPlan,
          snacks: [...existingPlan.snacks, recipe],
        };
      } else {
        updatedPlan = {
          ...existingPlan,
          [mealType]: recipe,
        };
      }

      const newMealPlans = {
        ...state.mealPlans,
        [date]: updatedPlan,
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem('mealPlans', JSON.stringify(newMealPlans));
      }

      return { mealPlans: newMealPlans };
    });
  },

  removeMealFromPlan: (date, mealType, recipeId) => {
    set((state) => {
      const existingPlan = state.mealPlans[date];
      if (!existingPlan) return state;

      let updatedPlan: MealPlan;

      if (mealType === 'snacks' && recipeId) {
        updatedPlan = {
          ...existingPlan,
          snacks: existingPlan.snacks.filter((r) => r.id !== recipeId),
        };
      } else {
        updatedPlan = {
          ...existingPlan,
          [mealType]: undefined,
        };
      }

      const newMealPlans = {
        ...state.mealPlans,
        [date]: updatedPlan,
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem('mealPlans', JSON.stringify(newMealPlans));
      }

      return { mealPlans: newMealPlans };
    });
  },

  getMealPlanForDate: (date) => {
    return get().mealPlans[date];
  },

  generateGroceryList: (startDate, endDate) => {
    const state = get();
    const ingredientsMap: Record<string, GroceryItem> = {};

    const start = new Date(startDate);
    const end = new Date(endDate);

    Object.keys(state.mealPlans).forEach((dateStr) => {
      const date = new Date(dateStr);
      if (date >= start && date <= end) {
        const plan = state.mealPlans[dateStr];

        const addIngredients = (recipe?: Recipe) => {
          if (!recipe || !recipe.extendedIngredients) return;

          recipe.extendedIngredients.forEach((ing) => {
            const key = ing.name.toLowerCase();
            
            if (ingredientsMap[key]) {
              ingredientsMap[key].amount += ing.amount;
            } else {
              ingredientsMap[key] = {
                id: `${ing.id}-${Date.now()}`,
                name: ing.name,
                amount: ing.amount,
                unit: ing.unit,
                category: categorizeIngredient(ing.name),
                checked: false,
              };
            }
          });
        };

        addIngredients(plan.breakfast);
        addIngredients(plan.lunch);
        addIngredients(plan.dinner);
        plan.snacks.forEach(addIngredients);
      }
    });

    const groceryList = Object.values(ingredientsMap);

    set({ groceryList });

    if (typeof window !== 'undefined') {
      localStorage.setItem('groceryList', JSON.stringify(groceryList));
    }
  },

  toggleGroceryItem: (id) => {
    set((state) => {
      const newGroceryList = state.groceryList.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      );

      if (typeof window !== 'undefined') {
        localStorage.setItem('groceryList', JSON.stringify(newGroceryList));
      }

      return { groceryList: newGroceryList };
    });
  },

  clearGroceryList: () => {
    set({ groceryList: [] });
    if (typeof window !== 'undefined') {
      localStorage.removeItem('groceryList');
    }
  },

  loadMealPlans: () => {
    if (typeof window !== 'undefined') {
      const storedPlans = localStorage.getItem('mealPlans');
      const storedGrocery = localStorage.getItem('groceryList');

      if (storedPlans) {
        set({ mealPlans: JSON.parse(storedPlans) });
      }
      if (storedGrocery) {
        set({ groceryList: JSON.parse(storedGrocery) });
      }
    }
  },
}));

function categorizeIngredient(name: string): string {
  const lowerName = name.toLowerCase();

  if (
    lowerName.includes('chicken') ||
    lowerName.includes('beef') ||
    lowerName.includes('pork') ||
    lowerName.includes('fish') ||
    lowerName.includes('meat')
  ) {
    return 'Meat & Seafood';
  }

  if (
    lowerName.includes('milk') ||
    lowerName.includes('cheese') ||
    lowerName.includes('yogurt') ||
    lowerName.includes('butter') ||
    lowerName.includes('cream')
  ) {
    return 'Dairy';
  }

  if (
    lowerName.includes('lettuce') ||
    lowerName.includes('tomato') ||
    lowerName.includes('onion') ||
    lowerName.includes('carrot') ||
    lowerName.includes('pepper') ||
    lowerName.includes('vegetable')
  ) {
    return 'Produce';
  }

  if (
    lowerName.includes('bread') ||
    lowerName.includes('pasta') ||
    lowerName.includes('rice') ||
    lowerName.includes('flour')
  ) {
    return 'Bakery & Grains';
  }

  if (
    lowerName.includes('apple') ||
    lowerName.includes('banana') ||
    lowerName.includes('orange') ||
    lowerName.includes('berry') ||
    lowerName.includes('fruit')
  ) {
    return 'Fruits';
  }

  return 'Other';
}