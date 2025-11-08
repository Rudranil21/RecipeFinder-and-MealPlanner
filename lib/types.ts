export interface Recipe {
  id: number;
  title: string;
  image: string;
  imageType: string;
  readyInMinutes?: number;
  servings?: number;
  cuisines?: string[];
  dishTypes?: string[];
  diets?: string[];
  summary?: string;
  instructions?: string;
  extendedIngredients?: Ingredient[];
  analyzedInstructions?: any[];
}

export interface Ingredient {
  id: number;
  name: string;
  amount: number;
  unit: string;
  original: string;
}

export interface SearchFilters {
  query: string;
  diet?: string;
  cuisine?: string;
  maxReadyTime?: number;
  minCalories?: number;
  maxCalories?: number;
}

export interface RecipeCardProps {
  recipe: Recipe;
  onFavoriteToggle?: (id: number) => void;
  isFavorite?: boolean;
}

export interface MealPlan {
  date: string; // ISO date string
  breakfast?: Recipe;
  lunch?: Recipe;
  dinner?: Recipe;
  snacks: Recipe[];
}

export interface GroceryItem {
  id: string;
  name: string;
  amount: number;
  unit: string;
  category: string;
  checked: boolean;
}