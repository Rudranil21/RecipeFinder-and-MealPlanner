"use client";

import { useEffect, useState } from "react";
import { useMealPlanStore } from "@/store/useMealPlanStore";
import { useRecipeStore } from "@/store/useRecipeStore";
import RecipeSearchModal from "@/components/RecipeSearchModal";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  ShoppingCart,
  X,
  Search,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function MealPlanPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [showRecipeSelector, setShowRecipeSelector] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState<
    "breakfast" | "lunch" | "dinner" | "snacks"
  >("breakfast");

  const { mealPlans, addMealToPlan, removeMealFromPlan, loadMealPlans } =
    useMealPlanStore();
  const { favorites } = useRecipeStore();

  useEffect(() => {
    loadMealPlans();
  }, []);

  const getWeekDates = () => {
    const start = new Date(currentDate);
    start.setDate(start.getDate() - start.getDay());

    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const prevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const openRecipeSelector = (
    dateStr: string,
    mealType: "breakfast" | "lunch" | "dinner" | "snacks"
  ) => {
    setSelectedDate(dateStr);
    setSelectedMealType(mealType);
    setShowRecipeSelector(true);
  };

  const handleAddRecipe = (recipe: any) => {
    addMealToPlan(selectedDate, selectedMealType, recipe);
    setShowRecipeSelector(false);
  };

  const handleSearchRecipe = (recipe: any) => {
    addMealToPlan(selectedDate, selectedMealType, recipe);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-linear-to-r from-purple-500 to-indigo-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <CalendarIcon className="h-10 w-10" />
            <h1 className="text-5xl font-bold">Meal Planner</h1>
          </div>
          <p className="text-xl text-center text-purple-100">
            Plan your meals for the week
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={prevWeek}
            className="
            flex items-center space-x-2 
            px-5 py-2.5 
            bg-purple-600 text-white 
            rounded-xl 
            font-semibold 
            shadow-lg shadow-indigo-500/50 
            transition 
            duration-300 
            ease-in-out
            hover:bg-purple-700 
            hover:scale-[1.03] 
            hover:shadow-xl
            focus:outline-none focus:ring-4 focus:ring-indigo-300
            transform
        "
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Previous Week</span>
          </button>

          <h2 className="text-2xl font-bold text-gray-800">
            {weekDates[0].toLocaleDateString("en-US", { month: "long" })}{" "}
            {weekDates[0].getDate()} -{" "}
            {weekDates[6].toLocaleDateString("en-US", { month: "long" })}{" "}
            {weekDates[6].getDate()}, {weekDates[0].getFullYear()}
          </h2>

          <button
            onClick={nextWeek}
            className="
                mb-2 
                flex items-center justify-center space-x-2 
                px-5 py-2.5 
                bg-purple-600 text-white 
                rounded-xl 
                font-semibold 
                shadow-lg shadow-purple-500/50 
                transition 
                duration-300 
                ease-in-out
                hover:bg-purple-700 
                hover:scale-[1.03] 
                hover:shadow-xl
                focus:outline-none focus:ring-4 focus:ring-purple-300
                transform
            "
          >
            <span>Next Week</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-8 flex justify-end">
          <Link
            href="/meal-plan/grocery-list"
            className="flex items-center space-x-2 
                px-6 py-3.5 
                bg-green-600 text-white 
                rounded-xl 
                font-bold 
                shadow-lg shadow-emerald-500/50 
                transition 
                duration-300 
                ease-in-out
                hover:bg-green-700 
                hover:scale-[1.03] 
                hover:shadow-xl
                focus:outline-none focus:ring-4 focus:ring-emerald-200
                transform
                no-underline"
          >
            <ShoppingCart className="h-5 w-5" />
            <span>Generate Grocery List</span>
          </Link>
        </div>

        <div className="grid grid-cols-7 gap-4">
          {weekDates.map((date) => {
            const dateStr = formatDate(date);
            const plan = mealPlans[dateStr];
            const isToday = formatDate(new Date()) === dateStr;

            return (
              <div
                key={dateStr}
                className={`bg-white rounded-xl shadow-md overflow-hidden ${
                  isToday ? "ring-2 ring-purple-500" : ""
                }`}
              >
                <div
                  className={`p-4 text-center ${
                    isToday
                      ? "bg-purple-700 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <div className="text-sm font-medium">
                    {date.toLocaleDateString("en-US", { weekday: "short" })}
                  </div>
                  <div className="text-2xl font-bold">{date.getDate()}</div>
                </div>

                <div className="p-3 space-y-3 text-gray-700">
                  <MealSlot
                    label="Breakfast"
                    recipe={plan?.breakfast}
                    onAdd={() => openRecipeSelector(dateStr, "breakfast")}
                    onRemove={() => removeMealFromPlan(dateStr, "breakfast")}
                  />

                  <MealSlot
                    label="Lunch"
                    recipe={plan?.lunch}
                    onAdd={() => openRecipeSelector(dateStr, "lunch")}
                    onRemove={() => removeMealFromPlan(dateStr, "lunch")}
                  />

                  <MealSlot
                    label="Dinner"
                    recipe={plan?.dinner}
                    onAdd={() => openRecipeSelector(dateStr, "dinner")}
                    onRemove={() => removeMealFromPlan(dateStr, "dinner")}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showRecipeSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[80vh] overflow-y-auto text-gray-800">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-800">
                Select Recipe for {selectedMealType}
              </h3>
              <button
                onClick={() => setShowRecipeSelector(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X className="h-6 w-6 text-gray-800" />
              </button>
            </div>

            <div className="p-6">
              <button
                onClick={() => {
                  setShowRecipeSelector(false);
                  setShowSearchModal(true);
                }}
                className="
                w-full 
                mb-6 
                flex items-center justify-center space-x-2 
                px-5 py-2.5 
                bg-purple-600 text-white 
                rounded-xl 
                font-semibold 
                shadow-lg shadow-purple-500/50 
                transition 
                duration-300 
                ease-in-out
                hover:bg-purple-700 
                hover:scale-[1.03] 
                hover:shadow-xl
                focus:outline-none focus:ring-4 focus:ring-purple-300
                transform
            "
              >
                <Search className="h-5 w-5" />
                <span>Search All Recipes</span>
              </button>

              <h4 className="text-lg font-semibold text-gray-800 mb-4">
                From Your Favorites
              </h4>
              {favorites.length === 0 ? (
                <div className="text-center py-12 text-gray-800">
                  <p className="mb-4">
                    No favorite recipes yet. Add some favorites first!
                  </p>
                  <Link
                    href="/"
                    className="text-purple-500 hover:text-purple-600 underline"
                  >
                    Browse Recipes
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {favorites.map((recipe) => (
                    <button
                      key={recipe.id}
                      onClick={() => handleAddRecipe(recipe)}
                      className="text-left bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition"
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
                        <h4 className="font-medium text-sm line-clamp-2">
                          {recipe.title}
                        </h4>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <RecipeSearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        onSelect={handleSearchRecipe}
        mealType={selectedMealType}
      />
    </div>
  );
}

function MealSlot({
  label,
  recipe,
  onAdd,
  onRemove,
}: {
  label: string;
  recipe?: any;
  onAdd: () => void;
  onRemove: () => void;
}) {
  return (
    <div className="border-2 border-dashed border-gray-200 rounded-lg p-2">
      <div className="text-xs font-semibold text-gray-800 mb-2">{label}</div>
      {recipe ? (
        <div className="relative group">
          <div className="relative h-20 w-full rounded overflow-hidden">
            <Image
              src={recipe.image}
              alt={recipe.title}
              fill
              className="object-cover"
            />
          </div>
          <p className="text-xs mt-1 line-clamp-2 font-medium">
            {recipe.title}
          </p>
          <button
            onClick={onRemove}
            className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <button
          onClick={onAdd}
          className="w-full h-20 flex items-center justify-center border-2 border-dashed border-gray-300 rounded hover:border-purple-500 hover:bg-purple-50 transition"
        >
          <Plus className="h-6 w-6 text-gray-700" />
        </button>
      )}
    </div>
  );
}
