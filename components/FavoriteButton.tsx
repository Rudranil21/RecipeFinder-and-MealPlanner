'use client';

import { Heart } from 'lucide-react';
import { useRecipeStore } from '@/store/useRecipeStore';
import { Recipe } from '@/lib/types';

interface FavoriteButtonProps {
  recipe: Recipe;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'icon' | 'button';
}

export default function FavoriteButton({
  recipe,
  size = 'md',
  variant = 'icon',
}: FavoriteButtonProps) {
  const { addFavorite, removeFavorite, isFavorite } = useRecipeStore();
  const favorite = isFavorite(recipe.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (favorite) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  };

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const paddingClasses = {
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-3',
  };

  if (variant === 'button') {
    return (
      <button
        onClick={handleClick}
        className={`flex items-center space-x-2 px-4 py-2 rounded-full transition ${
          favorite
            ? 'bg-red-100 text-red-600 hover:bg-red-200'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        <Heart
          className={`${sizeClasses[size]} ${favorite ? 'fill-current' : ''}`}
        />
        <span className="font-medium">
          {favorite ? 'Saved' : 'Save Recipe'}
        </span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`${paddingClasses[size]} bg-white rounded-full shadow-md hover:scale-110 transition`}
    >
      <Heart
        className={`${sizeClasses[size]} ${
          favorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
        }`}
      />
    </button>
  );
}