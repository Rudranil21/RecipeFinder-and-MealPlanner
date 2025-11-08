'use client';

import { useEffect } from 'react';
import { useRecipeStore } from '@/store/useRecipeStore';
import RecipeCard from '@/components/RecipeCard';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function FavoritesPage() {
  const { favorites, loadFavorites } = useRecipeStore();

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-linear-to-r from-red-500 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Heart className="h-10 w-10 fill-current" />
            <h1 className="text-5xl font-bold">My Favorites</h1>
          </div>
          <p className="text-xl text-center text-red-100">
            {favorites.length} saved recipe{favorites.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              No Favorites Yet
            </h2>
            <p className="text-gray-600 mb-8">
              Start exploring recipes and save your favorites!
            </p>
            <Link
              href="/"
              className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
            >
              Discover Recipes
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}