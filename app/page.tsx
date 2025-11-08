'use client';

import { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import FilterBar from '@/components/FilterBar';
import RecipeCard from '@/components/RecipeCard';
import { recipeAPI } from '@/lib/api';
import { Recipe, SearchFilters } from '@/lib/types';
import { useRecipeStore } from '@/store/useRecipeStore';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({ query: '' });
  const loadFavorites = useRecipeStore((state) => state.loadFavorites);

  useEffect(() => {
    loadFavorites();
    loadRandomRecipes();
  }, []);

  const loadRandomRecipes = async () => {
    setLoading(true);
    try {
      const data = await recipeAPI.getRandomRecipes(12);
      setRecipes(data);
    } catch (error) {
      console.error('Error loading recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setLoading(true);
    try {
      const newFilters = { ...filters, query };
      setFilters(newFilters);
      const data = await recipeAPI.searchRecipes(newFilters);
      setRecipes(data);
    } catch (error) {
      console.error('Error searching recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = async (newFilters: Partial<SearchFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);

    if (updatedFilters.query) {
      setLoading(true);
      try {
        const data = await recipeAPI.searchRecipes(updatedFilters);
        setRecipes(data);
      } catch (error) {
        console.error('Error filtering recipes:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-orange-50 to-white">
      <div className="bg-linear-to-r from-orange-500 to-red-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-center mb-4">
            Find Your Perfect Recipe
          </h1>
          <p className="text-xl text-center mb-8 text-orange-100">
            Discover thousands of delicious recipes tailored to your taste
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FilterBar onFilterChange={handleFilterChange} />

        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-orange-500" />
          </div>
        )}

        {!loading && (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {filters.query ? `Results for "${filters.query}"` : 'Featured Recipes'}
            </h2>
            {recipes.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-600 text-lg">
                  No recipes found. Try a different search!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}