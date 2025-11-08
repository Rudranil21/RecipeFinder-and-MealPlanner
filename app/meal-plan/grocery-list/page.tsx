"use client";

import { useEffect, useState } from "react";
import { useMealPlanStore } from "@/store/useMealPlanStore";
import { ShoppingCart, Check, Trash2, Printer, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function GroceryListPage() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [generating, setGenerating] = useState(false);

  const {
    mealPlans,
    groceryList,
    generateGroceryList,
    toggleGroceryItem,
    clearGroceryList,
    loadMealPlans,
  } = useMealPlanStore();

  useEffect(() => {
    loadMealPlans();

    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    setStartDate(weekStart.toISOString().split("T")[0]);
    setEndDate(weekEnd.toISOString().split("T")[0]);
  }, [loadMealPlans]);

  const handleGenerate = async () => {
    if (startDate && endDate) {
      setGenerating(true);
      try {
        await generateGroceryList(startDate, endDate);
        console.log("Grocery list generated successfully!");
      } catch (error) {
        console.error("Error generating grocery list:", error);
        alert("Error generating grocery list. Check console for details.");
      } finally {
        setGenerating(false);
      }
    } else {
      alert("Please select both start and end dates");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const groupedItems = groceryList.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof groceryList>);

  const categories = Object.keys(groupedItems).sort();

  const totalItems = groceryList.length;
  const checkedItems = groceryList.filter((item) => item.checked).length;
  const progress = totalItems > 0 ? (checkedItems / totalItems) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-linear-to-r from-green-500 to-emerald-500 text-white py-12 print:hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/meal-plan"
            className="flex items-center text-white hover:text-green-100 transition mb-6"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Meal Plan
          </Link>

          <div className="flex items-center justify-center space-x-3 mb-4">
            <ShoppingCart className="h-10 w-10" />
            <h1 className="text-4xl font-bold">Grocery List</h1>
          </div>
          <p className="text-xl text-center text-green-100">
            Your shopping list based on meal plans
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Date Range Selector */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 print:hidden">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Generate List for Date Range
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-700"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full px-8 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:bg-green-600 transition transform hover:scale-105 font-extrabold shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {generating ? "Hold on!..." : " Generate List"}
              </button>
            </div>
          </div>
        </div>

        {groceryList.length > 0 && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8 print:hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Shopping Progress
              </span>
              <span className="text-sm font-medium text-green-600">
                {checkedItems} / {totalItems} items
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Actions */}
        {groceryList.length > 0 && (
          <div className="flex justify-between items-center mb-6 print:hidden">
            <h2 className="text-2xl font-bold text-gray-800">
              Your Shopping List
            </h2>
            <div className="flex space-x-3">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-bold shadow-lg transform hover:scale-[1.02]"
              >
                <Printer className="h-4 w-4" />
                <span>Print Now</span>
              </button>
              <button
                onClick={clearGroceryList}
                className="flex items-center space-x-2 px-5 py-2 bg-red-500 text-white rounded-xl hover:bg-red-700 transition font-bold shadow-xl transform hover:scale-105"
              >
                <Trash2 className="h-5 w-5" />
                <span>Delete List</span>
              </button>
            </div>
          </div>
        )}

        {/* Grocery List */}
        {groceryList.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <ShoppingCart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              No Items Yet
            </h3>
            <p className="text-gray-600 mb-4">
              Select a date range and generate your grocery list from your meal
              plans
            </p>
            {Object.keys(mealPlans).length === 0 && (
              <p className="text-sm text-orange-600 mt-4">
                You don't have any meal plans yet. Go to the{" "}
                <Link href="/meal-plan" className="underline">
                  Meal Planner
                </Link>{" "}
                to add meals first.
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {categories.map((category) => (
              <div
                key={category}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="bg-linear-to-r from-green-500 to-emerald-500 text-white px-6 py-3">
                  <h3 className="text-lg font-bold">{category}</h3>
                </div>

                <div className="divide-y divide-gray-200">
                  {groupedItems[category].map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 hover:bg-gray-50 transition print:hover:bg-white"
                    >
                      <div className="flex items-center space-x-4 flex-1">
                        <button
                          onClick={() => toggleGroceryItem(item.id)}
                          className={`shrink-0 w-6 h-6 border-2 flex items-center justify-center transition print:hidden rounded-full ${
                            item.checked
                              ? "bg-green-500 border-green-500"
                              : "border-gray-300 hover:border-green-500"
                          }`}
                        >
                          {item.checked && (
                            <Check className="h-4 w-4 text-white" />
                          )}
                        </button>

                        <div className="flex-1">
                          <p
                            className={`font-medium ${
                              item.checked
                                ? "line-through text-gray-400"
                                : "text-gray-800"
                            }`}
                          >
                            {item.name}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`text-sm font-medium ${
                          item.checked ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {item.amount > 0 && (
                          <>
                            {item.amount.toFixed(1)} {item.unit}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
