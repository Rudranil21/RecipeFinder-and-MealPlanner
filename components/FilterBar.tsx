"use client";
interface FilterBarProps {
  onFilterChange: (filters: any) => void;
}

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  const diets = [
    "None",
    "Vegetarian",
    "Vegan",
    "Gluten Free",
    "Ketogenic",
    "Paleo",
  ];

  const cuisines = [
    "None",
    "Italian",
    "Mexican",
    "Chinese",
    "Indian",
    "Japanese",
    "Thai",
  ];

  const handleSelectChange = (key: string, value: string) => {
    onFilterChange({
      [key]: value === "None" || value === "Any" ? "" : value,
    });
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-lg border border-gray-100 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-base font-semibold text-gray-800 mb-2">
            Diet
          </label>
          <select
            onChange={(e) => handleSelectChange("diet", e.target.value)}
            className="w-full px-4 py-2.5 appearance-none border border-gray-300 rounded-lg 
                       text-gray-700 bg-white shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500
                       transition-all duration-200 ease-in-out"
          >
            {diets.map((diet) => (
              <option key={diet} value={diet}>
                {diet}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-base font-semibold text-gray-800 mb-2">
            Cuisine
          </label>
          <select
            onChange={(e) => handleSelectChange("cuisine", e.target.value)}
            className="w-full px-4 py-2.5 appearance-none border border-gray-300 rounded-lg 
                       text-gray-700 bg-white shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500
                       transition-all duration-200 ease-in-out"
          >
            {cuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-base font-semibold text-gray-800 mb-2">
            Max Cooking Time
          </label>
          <select
            onChange={(e) => handleSelectChange("maxReadyTime", e.target.value)}
            className="w-full px-4 py-2.5 appearance-none border border-gray-300 rounded-lg 
                       text-gray-700 bg-white shadow-sm
                       focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500
                       transition-all duration-200 ease-in-out"
          >
            <option value="">Any</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">1 hour</option>
          </select>
        </div>
      </div>
    </div>
  );
}
