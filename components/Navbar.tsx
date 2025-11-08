import Link from 'next/link';
import { ChefHat, Heart, Calendar } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <ChefHat className="h-8 w-8 text-orange-500" />
            <span className="text-2xl font-bold text-gray-800">RecipeFinder</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-orange-500 transition font-medium duration-500"
            >
              Home
            </Link>
            <Link
              href="/favorites"
              className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition duration-500"
            >
              <Heart className="h-5 w-5" />
              <span className="font-medium">Favorites</span>
            </Link>
            <Link
              href="/meal-plan"
              className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition duration-500"
            >
              <Calendar className="h-5 w-5" />
              <span className="font-medium">Meal Plan</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}