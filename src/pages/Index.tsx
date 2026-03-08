import { useState, useMemo } from "react";
import { SlidersHorizontal, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/customer/Header";
import PromoBanner from "@/components/customer/PromoBanner";
import RentalToggle from "@/components/customer/RentalToggle";
import CategoryRow from "@/components/customer/CategoryRow";
import CarCard from "@/components/customer/CarCard";
import DealsSection from "@/components/customer/DealsSection";
import BottomNav from "@/components/customer/BottomNav";
import FilterModal, { FilterState, defaultFilters } from "@/components/customer/FilterModal";
import { cars } from "@/data/mockData";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [mode, setMode] = useState<"monthly" | "daily">("monthly");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const categoryMap: Record<string, string> = {
    suv: "SUV",
    comfort: "Comfort+",
    budget: "Budget",
    sports: "Sports",
  };

  const filteredCars = useMemo(() => {
    let result = [...cars];

    // Category quick filter
    if (selectedCategory) {
      result = result.filter((c) =>
        selectedCategory === "suv"
          ? c.bodyType === "SUV"
          : c.category === categoryMap[selectedCategory]
      );
    }

    // Advanced filters
    if (filters.bodyTypes.length > 0) {
      result = result.filter((c) => filters.bodyTypes.includes(c.bodyType));
    }
    if (filters.fuelTypes.length > 0) {
      result = result.filter((c) => filters.fuelTypes.includes(c.fuel));
    }
    if (filters.transmissions.length > 0) {
      result = result.filter((c) => filters.transmissions.includes(c.transmission));
    }
    if (filters.categories.length > 0) {
      result = result.filter((c) => filters.categories.includes(c.category));
    }
    if (filters.makes.length > 0) {
      result = result.filter((c) => filters.makes.includes(c.make));
    }
    if (filters.seats) {
      result = result.filter((c) => c.seats >= filters.seats!);
    }
    if (filters.availability !== "all") {
      result = result.filter((c) =>
        filters.availability === "available" ? c.available : !c.available
      );
    }

    // Price range
    const [minP, maxP] = filters.priceRange;
    result = result.filter((c) => {
      const price = mode === "monthly" ? c.priceMonthly : c.priceDaily;
      return price >= minP && price <= maxP;
    });

    // Year range
    result = result.filter((c) => c.year >= filters.yearRange[0] && c.year <= filters.yearRange[1]);

    // Sort
    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => (mode === "monthly" ? a.priceMonthly - b.priceMonthly : a.priceDaily - b.priceDaily));
        break;
      case "price-high":
        result.sort((a, b) => (mode === "monthly" ? b.priceMonthly - a.priceMonthly : b.priceDaily - a.priceDaily));
        break;
      case "newest":
        result.sort((a, b) => b.year - a.year);
        break;
    }

    return result;
  }, [cars, selectedCategory, filters, mode]);

  const handleApplyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
    if (newFilters.mode !== mode) {
      setMode(newFilters.mode);
    }
  };

  const activeFilterCount = [
    filters.bodyTypes.length,
    filters.fuelTypes.length,
    filters.transmissions.length,
    filters.categories.length,
    filters.makes.length,
    filters.seats ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-6">
      <Header />

      <div className="max-w-6xl mx-auto">
        <PromoBanner />
        <RentalToggle mode={mode} onModeChange={setMode} />
        <CategoryRow selected={selectedCategory} onSelect={setSelectedCategory} />
        <DealsSection mode={mode} />

        {/* All Cars */}
        <section className="mt-6 px-4 md:px-6 lg:px-8">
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
              {activeFilterCount > 0 && (
                <span className="bg-accent text-accent-foreground text-xs font-bold px-1.5 py-0.5 rounded-full ml-1">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} mode={mode} />
            ))}
            {filteredCars.length === 0 && (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                <p className="text-lg font-medium">No cars match your filters</p>
                <p className="text-sm mt-1">Try adjusting your filters to see more results</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Floating Support Button - hidden on mobile (bottom nav instead) */}
      <Link
        to="/support"
        className="fixed bottom-6 right-6 z-40 bg-accent text-accent-foreground rounded-full p-4 shadow-lg hover:bg-accent/90 transition-colors hidden md:flex"
      >
        <MessageCircle className="h-6 w-6" />
      </Link>

      <BottomNav />

      <FilterModal
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        filters={{ ...filters, mode }}
        onApply={handleApplyFilters}
        totalCars={filteredCars.length}
      />
    </div>
  );
};

export default Index;
