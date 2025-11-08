"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { recipeAPI } from "@/lib/api";
import { Recipe } from "@/lib/types";
import { useRecipeStore } from "@/store/useRecipeStore";
import { Clock, Users, Heart, ChefHat, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function RecipeDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const { addFavorite, removeFavorite, isFavorite } = useRecipeStore();
  const favorite = isFavorite(id);

  useEffect(() => {
    loadRecipe();
  }, [id]);

  const loadRecipe = async () => {
    setLoading(true);
    try {
      const data = await recipeAPI.getRecipeById(id);
      setRecipe(data);
    } catch (error) {
      console.error("Error loading recipe:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteClick = () => {
    if (recipe) {
      if (favorite) {
        removeFavorite(recipe.id);
      } else {
        addFavorite(recipe);
      }
    }
  };

  const stripHtml = (html: string) => {
    return html.replace(/<[^>]*>/g, "");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-orange-500" />
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Recipe Not Found
          </h1>
          <Link
            href="/"
            className="text-orange-500 hover:text-orange-600 underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/"
            className="flex items-center text-gray-600 hover:text-orange-500 transition"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Recipes
          </Link>
        </div>
      </div>

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={recipe.image}
                alt={recipe.title}
                fill
                className="object-cover"
              />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {recipe.title}
              </h1>

              <div className="flex flex-wrap gap-4 mb-6">
                {recipe.readyInMinutes && (
                  <div className="flex items-center space-x-2 bg-orange-200 px-4 py-2 rounded-full">
                    <Clock className="h-5 w-5 text-orange-700" />
                    <span className="font-medium text-orange-900">
                      {recipe.readyInMinutes} minutes
                    </span>
                  </div>
                )}

                {recipe.servings && (
                  <div className="flex items-center space-x-2 bg-blue-200 px-4 py-2 rounded-full">
                    <Users className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-blue-900">
                      {recipe.servings} servings
                    </span>
                  </div>
                )}

                <button
                  onClick={handleFavoriteClick}
                  className={`flex items-center space-x-2 px-5 py-2 rounded-full transition duration-300 ease-in-out font-semibold shadow-md focus:outline-none focus:ring-4 focus:ring-opacity-50 transform hover:scale-[1.03] ${
                    favorite
                      ? "bg-red-500 text-white shadow-red-400 hover:bg-red-600 focus:ring-red-400"
                      : "bg-white text-gray-700 border border-gray-300 shadow-gray-200 hover:bg-gray-50 focus:ring-gray-300"
                  }`}
                >
                  <Heart
                    className={`h-5 w-5 transition duration-300 ${
                      favorite ? "fill-current animate-pulse-once" : ""
                    }`}
                  />
                  <span>
                    {favorite ? "Saved to Favorites" : "Save to Favorites"}
                  </span>
                </button>
              </div>

              {recipe.diets && recipe.diets.length > 0 && (
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {recipe.diets.map((diet) => (
                      <span
                        key={diet}
                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                      >
                        {diet}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {recipe.summary && (
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    {stripHtml(recipe.summary)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <ChefHat className="h-6 w-6 mr-2 text-orange-500" />
                Ingredients
              </h2>

              {recipe.extendedIngredients &&
              recipe.extendedIngredients.length > 0 ? (
                <ul className="space-y-3">
                  {recipe.extendedIngredients.map((ingredient) => (
                    <li
                      key={ingredient.id}
                      className="flex items-start space-x-3"
                    >
                      <div className="shrink-0 w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <span className="text-gray-700">
                        {ingredient.original}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No ingredients available</p>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Instructions
              </h2>

              {recipe.analyzedInstructions &&
              recipe.analyzedInstructions.length > 0 ? (
                <div className="space-y-6">
                  {recipe.analyzedInstructions[0].steps.map((step: any) => (
                    <div key={step.number} className="flex space-x-4">
                      <div className="shrink-0">
                        <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                          {step.number}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 leading-relaxed">
                          {step.step}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : recipe.instructions ? (
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: recipe.instructions,
                  }}
                />
              ) : (
                <p className="text-gray-500">No instructions available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
