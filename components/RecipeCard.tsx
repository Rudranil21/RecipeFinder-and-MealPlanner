'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Clock, Users } from 'lucide-react';
import { Recipe } from '@/lib/types';
import { useRecipeStore } from '@/store/useRecipeStore';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const { addFavorite, removeFavorite, isFavorite } = useRecipeStore();
  const favorite = isFavorite(recipe.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (favorite) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <Link href={`/recipe/${recipe.id}`}>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group">
        <div className="relative h-48 w-full">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <button
            onClick={handleFavoriteClick}
            className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition z-10"
          >
            <Heart
              className={`h-5 w-5 ${
                favorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
              }`}
            />
          </button>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-2">
            {recipe.title}
          </h3>

          <div className="flex items-center justify-between text-sm text-gray-600">
            {recipe.readyInMinutes && (
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{recipe.readyInMinutes} min</span>
              </div>
            )}

            {recipe.servings && (
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{recipe.servings} servings</span>
              </div>
            )}
          </div>

          {recipe.diets && recipe.diets.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {recipe.diets.slice(0, 2).map((diet) => (
                <span
                  key={diet}
                  className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full"
                >
                  {diet}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}