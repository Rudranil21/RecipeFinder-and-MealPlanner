import axios from 'axios';
import { Recipe, SearchFilters } from './types';

const API_KEY = process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

export const recipeAPI = {
  searchRecipes: async (filters: SearchFilters) => {
    try {
      const params: any = {
        apiKey: API_KEY,
        query: filters.query,
        number: 12,
        addRecipeInformation: true,
      };

      if (filters.diet) params.diet = filters.diet;
      if (filters.cuisine) params.cuisine = filters.cuisine;
      if (filters.maxReadyTime) params.maxReadyTime = filters.maxReadyTime;

      const response = await axios.get(`${BASE_URL}/recipes/complexSearch`, {
        params,
      });

      return response.data.results;
    } catch (error) {
      console.error('Error searching recipes:', error);
      throw error;
    }
  },

  getRecipeById: async (id: number): Promise<Recipe> => {
    try {
      const response = await axios.get(
        `${BASE_URL}/recipes/${id}/information`,
        {
          params: {
            apiKey: API_KEY,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching recipe:', error);
      throw error;
    }
  },

  getRandomRecipes: async (number: number = 6) => {
    try {
      const response = await axios.get(`${BASE_URL}/recipes/random`, {
        params: {
          apiKey: API_KEY,
          number,
        },
      });

      return response.data.recipes;
    } catch (error) {
      console.error('Error fetching random recipes:', error);
      throw error;
    }
  },
};