import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="w-full border-b shadow-sm bg-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6 text-black">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Meal Explorer
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/recipes" className="hover:text-primary transition-colors">
            Recipes
          </Link>
          <Link href="/about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Button asChild>
            <Link href="/contact">Contact</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
