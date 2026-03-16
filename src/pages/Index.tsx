import { useState, useMemo } from "react";
import { SlidersHorizontal, MessageCircle } from "lucide-react";
import Header from "@/components/customer/Header";
import PromoBanner from "@/components/customer/PromoBanner";
import RentalToggle from "@/components/customer/RentalToggle";
import RamadanBanner from "@/components/customer/RamadanBanner";
import CategoryRow from "@/components/customer/CategoryRow";
import CarCard from "@/components/customer/CarCard";

import BottomNav from "@/components/customer/BottomNav";
import Footer from "@/components/customer/Footer";
import FilterModal, { FilterState, defaultFilters } from "@/components/customer/FilterModal";
import AdvancedFilterBar from "@/components/customer/AdvancedFilterBar";
import { cars } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/MotionWrappers";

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

  const needMap: Record<string, (c: typeof cars[0]) => boolean> = {
    luxury: (c) => c.category === "Luxury",
    economy: (c) => c.category === "Budget",
    family: (c) => c.seats >= 7,
    business: (c) => c.category === "Luxury" || c.category === "Comfort+",
  };

  const filteredCars = useMemo(() => {
    let result = [...cars];
    if (selectedCategory) {
      if (needMap[selectedCategory]) {
        result = result.filter(needMap[selectedCategory]);
      } else {
        result = result.filter((c) =>
          selectedCategory === "suv" ? c.bodyType === "SUV" : c.category === categoryMap[selectedCategory]
        );
      }
    }
    if (filters.bodyTypes.length > 0) result = result.filter((c) => filters.bodyTypes.includes(c.bodyType));
    if (filters.fuelTypes.length > 0) result = result.filter((c) => filters.fuelTypes.includes(c.fuel));
    if (filters.transmissions.length > 0) result = result.filter((c) => filters.transmissions.includes(c.transmission));
    if (filters.categories.length > 0) result = result.filter((c) => filters.categories.includes(c.category));
    if (filters.makes.length > 0) result = result.filter((c) => filters.makes.includes(c.make));
    if (filters.seats) result = result.filter((c) => c.seats >= filters.seats!);
    if (filters.availability !== "all") result = result.filter((c) => filters.availability === "available" ? c.available : !c.available);
    const [minP, maxP] = filters.priceRange;
    result = result.filter((c) => {
      const price = mode === "monthly" ? c.priceMonthly : c.priceDaily;
      return price >= minP && price <= maxP;
    });
    result = result.filter((c) => c.year >= filters.yearRange[0] && c.year <= filters.yearRange[1]);
    switch (filters.sortBy) {
      case "price-low": result.sort((a, b) => (mode === "monthly" ? a.priceMonthly - b.priceMonthly : a.priceDaily - b.priceDaily)); break;
      case "price-high": result.sort((a, b) => (mode === "monthly" ? b.priceMonthly - a.priceMonthly : b.priceDaily - a.priceDaily)); break;
      case "newest": result.sort((a, b) => b.year - a.year); break;
    }
    return result;
  }, [cars, selectedCategory, filters, mode]);

  const handleApplyFilters = (newFilters: FilterState) => {
    setFilters(newFilters);
    if (newFilters.mode !== mode) setMode(newFilters.mode);
  };

  const activeFilterCount = [filters.bodyTypes.length, filters.fuelTypes.length, filters.transmissions.length, filters.categories.length, filters.makes.length, filters.seats ? 1 : 0].reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-6">
      <Header />
      <PageTransition>
        <div className="max-w-6xl mx-auto">
          <FadeIn delay={0.1}>
            <PromoBanner />
          </FadeIn>
          <FadeIn delay={0.15}>
            <RamadanBanner />
          </FadeIn>
          <FadeIn delay={0.2}>
            <RentalToggle mode={mode} onModeChange={setMode} />
          </FadeIn>
          <FadeIn delay={0.2}>
            <CategoryRow selected={selectedCategory} onSelect={setSelectedCategory} />
          </FadeIn>


          <section className="mt-6 px-4 md:px-6 lg:px-8">
            <FadeIn delay={0.3}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-foreground">Explore all cars</h2>
                <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setFiltersOpen(true)}>
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-accent text-accent-foreground text-xs font-bold px-1.5 py-0.5 rounded-full ml-1">{activeFilterCount}</span>
                  )}
                </Button>
              </div>
              <AdvancedFilterBar filters={filters} onApply={handleApplyFilters} totalCars={filteredCars.length} />
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCars.map((car) => (
                <StaggerItem key={car.id}>
                  <CarCard car={car} mode={mode} />
                </StaggerItem>
              ))}
            </StaggerContainer>
            {filteredCars.length === 0 && (
              <FadeIn className="text-center py-12 text-muted-foreground">
                <p className="text-lg font-medium">No cars match your filters</p>
                <p className="text-sm mt-1">Try adjusting your filters to see more results</p>
              </FadeIn>
            )}
          </section>
        </div>
      </PageTransition>

      <Footer />
      <BottomNav />

      {/* Desktop sticky WhatsApp button */}
      <a
        href="https://wa.me/+971567678867"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white px-5 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="text-sm font-semibold">WhatsApp</span>
      </a>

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
