'use client';

import { useState } from 'react';
import { X, Search, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { recipeAPI } from '@/lib/api';
import { Recipe } from '@/lib/types';

interface RecipeSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (recipe: Recipe) => void;
  mealType: string;
}

export default function RecipeSearchModal({
  isOpen,
  onClose,
  onSelect,
  mealType,
}: RecipeSearchModalProps) {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const results = await recipeAPI.searchRecipes({ query });
      setRecipes(results);
    } catch (error) {
      console.error('Error searching recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[85vh] flex flex-col">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-xl">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Search Recipes</h3>
            <p className="text-sm text-gray-800">for {mealType}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2.5
                bg-red-600 
                text-white 
                rounded-full 
                shadow-md
                transition 
                duration-400 
                ease-in-out
                hover:bg-red-700 
                hover:shadow-lg
                focus:outline-none focus:ring-4 focus:ring-red-500/50 
                active:bg-red-800
                transform"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="px-6 py-4 border-b">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for recipes...(chicken, pasta, salad)"
              className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 text-gray-700"
            />
            <button
              type="submit"
              disabled={loading}
              className="
                  absolute right-2 top-1/2 -translate-y-1/2 
                  text-white p-3 rounded-xl 
                  bg-purple-600 
                  font-medium 
                  shadow-lg shadow-purple-500/50 
                  transition duration-300 ease-in-out 
                  hover:bg-purple-700 hover:scale-[1.05] hover:shadow-xl 
                  disabled:bg-gray-400 disabled:shadow-none disabled:cursor-not-allowed
                  transform
              "
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Search className="h-5 w-5" />
              )}
            </button>
          </form>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {recipes.length === 0 && !loading ? (
            <div className="text-center py-12">
              <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">
                {query
                  ? 'No recipes found. Try a different search!'
                  : 'Search for recipes to add to your meal plan'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {recipes.map((recipe) => (
                <button
                  key={recipe.id}
                  onClick={() => {
                    onSelect(recipe);
                    onClose();
                  }}
                  className="text-left bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg hover:scale-105 transition-all"
                >
                  <div className="relative h-32 w-full">
                    <Image
                      src={recipe.image}
                      alt={recipe.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <h4 className="font-semibold text-sm line-clamp-2 mb-1 text-gray-700">
                      {recipe.title}
                    </h4>
                    {recipe.readyInMinutes && (
                      <p className="text-xs text-gray-600">
                        {recipe.readyInMinutes} min
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}