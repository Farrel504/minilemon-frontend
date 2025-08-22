import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex  justify-center items-center flex-1 bg-gradient-to-r from-orange-100 to-pink-100">
      <div className="max-w-7xl mx-auto text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-black">
          Discover Delicious Meals from Around the World
        </h1>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
          Search, explore, and cook recipes with ease using MealDB API.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Button asChild>
            <Link href="/recipes">Explore Recipes</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/about">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
