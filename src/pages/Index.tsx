import { useState } from "react";
import { SlidersHorizontal, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/customer/Header";
import PromoBanner from "@/components/customer/PromoBanner";
import RentalToggle from "@/components/customer/RentalToggle";
import CategoryRow from "@/components/customer/CategoryRow";
import CarCard from "@/components/customer/CarCard";
import DealsSection from "@/components/customer/DealsSection";
import FilterModal from "@/components/customer/FilterModal";
import { cars } from "@/data/mockData";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [mode, setMode] = useState<"monthly" | "daily">("monthly");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoryMap: Record<string, string> = {
    suv: "SUV",
    comfort: "Comfort+",
    budget: "Budget",
    sports: "Sports",
  };

  const filteredCars = selectedCategory
    ? cars.filter((c) =>
        selectedCategory === "suv"
          ? c.bodyType === "SUV"
          : c.category === categoryMap[selectedCategory]
      )
    : cars;

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <PromoBanner />
      <RentalToggle mode={mode} onModeChange={setMode} />
      <CategoryRow selected={selectedCategory} onSelect={setSelectedCategory} />
      <DealsSection mode={mode} />

      {/* All Cars */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-foreground">Explore all cars</h2>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => setFiltersOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} mode={mode} />
          ))}
        </div>
      </section>

      {/* Floating Support Button */}
      <Link
        to="/support"
        className="fixed bottom-6 right-6 z-40 bg-accent text-accent-foreground rounded-full p-4 shadow-lg hover:bg-accent/90 transition-colors"
      >
        <MessageCircle className="h-6 w-6" />
      </Link>

      <FilterModal
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        mode={mode}
        onModeChange={setMode}
        totalCars={filteredCars.length}
      />
    </div>
  );
};

export default Index;
