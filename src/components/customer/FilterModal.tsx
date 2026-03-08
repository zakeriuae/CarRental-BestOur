import { useState } from "react";
import { X, Calendar, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export interface FilterState {
  mode: "monthly" | "daily";
  bodyTypes: string[];
  fuelTypes: string[];
  transmissions: string[];
  categories: string[];
  makes: string[];
  priceRange: number[];
  sortBy: string;
  availability: "all" | "available" | "unavailable";
  seats: number | null;
  yearRange: number[];
}

export const defaultFilters: FilterState = {
  mode: "monthly",
  bodyTypes: [],
  fuelTypes: [],
  transmissions: [],
  categories: [],
  makes: [],
  priceRange: [1000, 8000],
  sortBy: "recommended",
  availability: "all",
  seats: null,
  yearRange: [2020, 2025],
};

interface FilterModalProps {
  open: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (filters: FilterState) => void;
  totalCars: number;
}

const bodyTypes = ["Sedan", "SUV", "Hatchback", "Coupe", "Sports"];
const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"];
const transmissions = ["Automatic", "Manual"];
const priceCategories = ["Budget", "Comfort+", "Luxury"];
const makes = ["Toyota", "Nissan", "Hyundai", "BMW", "Mercedes-Benz", "Kia", "Ford", "Chevrolet"];
const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
];
const seatOptions = [4, 5, 7, 8];

const FilterModal = ({ open, onClose, filters, onApply, totalCars }: FilterModalProps) => {
  const [local, setLocal] = useState<FilterState>(filters);

  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setLocal((prev) => ({ ...prev, [key]: value }));
  };

  const toggleArr = (key: "bodyTypes" | "fuelTypes" | "transmissions" | "categories" | "makes", val: string) => {
    setLocal((prev) => ({
      ...prev,
      [key]: prev[key].includes(val) ? prev[key].filter((x) => x !== val) : [...prev[key], val],
    }));
  };

  const reset = () => {
    setLocal({ ...defaultFilters, mode: local.mode });
  };

  const activeCount = [
    local.bodyTypes.length,
    local.fuelTypes.length,
    local.transmissions.length,
    local.categories.length,
    local.makes.length,
    local.seats ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const PillGroup = ({
    items,
    selected,
    onToggle,
  }: {
    items: string[];
    selected: string[];
    onToggle: (v: string) => void;
  }) => (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onToggle(item)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium border transition-all",
            selected.includes(item)
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-card border-border text-foreground hover:border-primary/40"
          )}
        >
          {item}
        </button>
      ))}
    </div>
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-foreground">Filters</h2>
          {activeCount > 0 && (
            <span className="bg-accent text-accent-foreground text-xs font-bold px-2 py-0.5 rounded-full">
              {activeCount}
            </span>
          )}
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {/* Sort By */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Sort By</h3>
          <div className="flex flex-wrap gap-2">
            {sortOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => update("sortBy", opt.value)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                  local.sortBy === opt.value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-foreground hover:border-primary/40"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rental Plan */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Rental Plan</h3>
          <div className="flex bg-secondary rounded-full p-1">
            <button
              onClick={() => {
                update("mode", "monthly");
                update("priceRange", [1000, 8000]);
              }}
              className={cn(
                "flex-1 py-2 text-sm font-semibold rounded-full transition-all",
                local.mode === "monthly" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => {
                update("mode", "daily");
                update("priceRange", [50, 600]);
              }}
              className={cn(
                "flex-1 py-2 text-sm font-semibold rounded-full transition-all",
                local.mode === "daily" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              )}
            >
              Daily
            </button>
          </div>
        </div>

        {/* Price Category */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Price Category</h3>
          <PillGroup items={priceCategories} selected={local.categories} onToggle={(v) => toggleArr("categories", v)} />
        </div>

        {/* Body Type */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Body Type</h3>
          <PillGroup items={bodyTypes} selected={local.bodyTypes} onToggle={(v) => toggleArr("bodyTypes", v)} />
        </div>

        {/* Price Range */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">
            {local.mode === "monthly" ? "Monthly" : "Daily"} Price Range (AED)
          </h3>
          <Slider
            value={local.priceRange}
            onValueChange={(v) => update("priceRange", v)}
            min={local.mode === "monthly" ? 1000 : 50}
            max={local.mode === "monthly" ? 10000 : 800}
            step={local.mode === "monthly" ? 100 : 10}
            className="mb-3"
          />
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1 block">Min (AED)</label>
              <Input
                type="number"
                value={local.priceRange[0]}
                onChange={(e) => update("priceRange", [Number(e.target.value), local.priceRange[1]])}
                className="h-9 text-sm"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-muted-foreground mb-1 block">Max (AED)</label>
              <Input
                type="number"
                value={local.priceRange[1]}
                onChange={(e) => update("priceRange", [local.priceRange[0], Number(e.target.value)])}
                className="h-9 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Seats */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Number of Seats</h3>
          <div className="flex flex-wrap gap-2">
            {seatOptions.map((s) => (
              <button
                key={s}
                onClick={() => update("seats", local.seats === s ? null : s)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium border transition-all min-w-[48px]",
                  local.seats === s
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-foreground hover:border-primary/40"
                )}
              >
                {s}+
              </button>
            ))}
          </div>
        </div>

        {/* Make */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Make</h3>
          <PillGroup items={makes} selected={local.makes} onToggle={(v) => toggleArr("makes", v)} />
        </div>

        {/* Year Range */}
        <Collapsible>
          <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
            <h3 className="text-sm font-semibold text-foreground">Year Range</h3>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-2">
            <Slider
              value={local.yearRange}
              onValueChange={(v) => update("yearRange", v)}
              min={2018}
              max={2026}
              step={1}
              className="mb-2"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{local.yearRange[0]}</span>
              <span>{local.yearRange[1]}</span>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Fuel Type */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Fuel Type</h3>
          <PillGroup items={fuelTypes} selected={local.fuelTypes} onToggle={(v) => toggleArr("fuelTypes", v)} />
        </div>

        {/* Transmission */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Transmission</h3>
          <PillGroup items={transmissions} selected={local.transmissions} onToggle={(v) => toggleArr("transmissions", v)} />
        </div>

        {/* Availability */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Availability</h3>
          <div className="flex flex-wrap gap-2">
            {(["all", "available", "unavailable"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => update("availability", opt)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium border transition-all capitalize",
                  local.availability === opt
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-foreground hover:border-primary/40"
                )}
              >
                {opt === "all" ? "All" : opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="border-t border-border px-4 py-3 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={reset}>
          Reset {activeCount > 0 && `(${activeCount})`}
        </Button>
        <Button
          className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={() => {
            onApply(local);
            onClose();
          }}
        >
          Show {totalCars} cars
        </Button>
      </div>
    </div>
  );
};

export default FilterModal;
