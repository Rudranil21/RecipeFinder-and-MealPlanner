// store/useRecipeStore.ts
import { create } from 'zustand';
import { Recipe } from '@/lib/types';

interface RecipeStore {
  favorites: Recipe[];
  addFavorite: (recipe: Recipe) => void;
  removeFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  loadFavorites: () => void;
}

export const useRecipeStore = create<RecipeStore>((set, get) => ({
  favorites: [],

  addFavorite: (recipe: Recipe) => {
    set((state) => {
      const exists = state.favorites.some((r) => r.id === recipe.id);
      if (exists) {
        return state;
      }

      const newFavorites = [...state.favorites, recipe];
      
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('favorites', JSON.stringify(newFavorites));
        } catch (error) {
          console.error('Error saving to localStorage:', error);
        }
      }
      
      return { favorites: newFavorites };
    });
  },

  removeFavorite: (id: number) => {
    set((state) => {
      const newFavorites = state.favorites.filter((r) => r.id !== id);
      
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('favorites', JSON.stringify(newFavorites));
        } catch (error) {
          console.error('Error saving to localStorage:', error);
        }
      }
      
      return { favorites: newFavorites };
    });
  },

  isFavorite: (id: number) => {
    const state = get();
    return state.favorites.some((recipe) => recipe.id === id);
  },

  loadFavorites: () => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('favorites');
        if (stored) {
          const parsed = JSON.parse(stored);
          set({ favorites: Array.isArray(parsed) ? parsed : [] });
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error);
        set({ favorites: [] });
      }
    }
  },
}));