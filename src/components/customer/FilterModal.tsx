import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface FilterModalProps {
  open: boolean;
  onClose: () => void;
  mode: "monthly" | "daily";
  onModeChange: (m: "monthly" | "daily") => void;
  totalCars: number;
}

const bodyTypes = ["Sedan", "SUV", "Hatchback", "Coupe", "Sports"];
const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"];
const transmissions = ["Automatic", "Manual"];
const priceCategories = ["Budget", "Comfort+", "Luxury"];
const makes = ["Toyota", "Nissan", "Hyundai", "BMW", "Mercedes-Benz", "Kia", "Ford", "Chevrolet"];

const FilterModal = ({ open, onClose, mode, onModeChange, totalCars }: FilterModalProps) => {
  const [selectedBody, setSelectedBody] = useState<string[]>([]);
  const [selectedFuel, setSelectedFuel] = useState<string[]>([]);
  const [selectedTrans, setSelectedTrans] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>(mode === "monthly" ? [1000, 8000] : [50, 600]);

  const toggle = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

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
        <h2 className="text-lg font-bold text-foreground">Filters</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {/* Rental Plan */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Rental Plan</h3>
          <div className="flex bg-secondary rounded-full p-1">
            <button
              onClick={() => onModeChange("monthly")}
              className={cn("flex-1 py-2 text-sm font-semibold rounded-full transition-all",
                mode === "monthly" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              )}
            >Monthly</button>
            <button
              onClick={() => onModeChange("daily")}
              className={cn("flex-1 py-2 text-sm font-semibold rounded-full transition-all",
                mode === "daily" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              )}
            >Daily</button>
          </div>
        </div>

        {/* Price Category */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Price Category</h3>
          <PillGroup items={priceCategories} selected={selectedCategory} onToggle={(v) => toggle(selectedCategory, v, setSelectedCategory)} />
        </div>

        {/* Body Type */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Body Type</h3>
          <PillGroup items={bodyTypes} selected={selectedBody} onToggle={(v) => toggle(selectedBody, v, setSelectedBody)} />
        </div>

        {/* Price Range */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">
            {mode === "monthly" ? "Monthly" : "Daily"} Price Range (AED)
          </h3>
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            min={mode === "monthly" ? 1000 : 50}
            max={mode === "monthly" ? 10000 : 800}
            step={mode === "monthly" ? 100 : 10}
            className="mb-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>AED {priceRange[0]?.toLocaleString()}</span>
            <span>AED {priceRange[1]?.toLocaleString()}</span>
          </div>
        </div>

        {/* Make */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Make</h3>
          <PillGroup items={makes} selected={[]} onToggle={() => {}} />
        </div>

        {/* Fuel Type */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Fuel Type</h3>
          <PillGroup items={fuelTypes} selected={selectedFuel} onToggle={(v) => toggle(selectedFuel, v, setSelectedFuel)} />
        </div>

        {/* Transmission */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Transmission</h3>
          <PillGroup items={transmissions} selected={selectedTrans} onToggle={(v) => toggle(selectedTrans, v, setSelectedTrans)} />
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="border-t border-border px-4 py-3 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={() => {
          setSelectedBody([]); setSelectedFuel([]); setSelectedTrans([]); setSelectedCategory([]);
        }}>
          Reset
        </Button>
        <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90" onClick={onClose}>
          Show {totalCars} cars
        </Button>
      </div>
    </div>
  );
};

export default FilterModal;
