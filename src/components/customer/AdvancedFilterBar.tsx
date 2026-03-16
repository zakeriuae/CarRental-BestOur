import { useState } from "react";
import { ChevronDown, SlidersHorizontal, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { FilterState, defaultFilters } from "./FilterModal";

export interface AdvancedFilterBarProps {
    filters: FilterState;
    onApply: (filters: FilterState) => void;
    totalCars: number;
}

const bodyTypes = ["Sedan", "SUV", "Hatchback", "Coupe", "Sports"];
const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"];
const transmissions = ["Automatic", "Manual"];
const priceCategories = ["Budget", "Comfort+", "Luxury"];
const makes = ["Toyota", "Nissan", "Hyundai", "BMW", "Mercedes-Benz", "Kia", "Ford", "Chevrolet"];
const seatOptions = [4, 5, 7, 8];

const AdvancedFilterBar = ({ filters, onApply, totalCars }: AdvancedFilterBarProps) => {
    const [local, setLocal] = useState<FilterState>(filters);

    const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
        const next = { ...local, [key]: value };
        setLocal(next);
        onApply(next); // Auto-apply for inline filters
    };

    const toggleArr = (key: "bodyTypes" | "fuelTypes" | "transmissions" | "categories" | "makes", val: string) => {
        const next = {
            ...local,
            [key]: local[key].includes(val) ? local[key].filter((x) => x !== val) : [...local[key], val],
        };
        setLocal(next);
        onApply(next);
    };

    const PillGroup = ({ items, selected, onToggle }: { items: string[]; selected: string[]; onToggle: (v: string) => void }) => (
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

    const activeCount = [
        local.bodyTypes.length,
        local.fuelTypes.length,
        local.transmissions.length,
        local.categories.length,
        local.makes.length,
        local.seats ? 1 : 0,
    ].reduce((a, b) => a + b, 0);

    return (
        <div className="flex flex-col gap-4 mb-6">
            <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">

                {/* Make Filter */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="rounded-full gap-2 whitespace-nowrap bg-background">
                            Brand {local.makes.length > 0 && <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">{local.makes.length}</span>}
                            <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-4" align="start">
                        <h4 className="font-semibold mb-3">Brands</h4>
                        <PillGroup items={makes} selected={local.makes} onToggle={(v) => toggleArr("makes", v)} />
                    </PopoverContent>
                </Popover>

                {/* Body Type Filter */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="rounded-full gap-2 whitespace-nowrap bg-background">
                            Body Type {local.bodyTypes.length > 0 && <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">{local.bodyTypes.length}</span>}
                            <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-4" align="start">
                        <h4 className="font-semibold mb-3">Body Types</h4>
                        <PillGroup items={bodyTypes} selected={local.bodyTypes} onToggle={(v) => toggleArr("bodyTypes", v)} />
                    </PopoverContent>
                </Popover>

                {/* Price Modal Filter */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="rounded-full gap-2 whitespace-nowrap bg-background">
                            Price Range
                            {local.priceRange[0] > (local.mode === "monthly" ? 1000 : 50) || local.priceRange[1] < (local.mode === "monthly" ? 10000 : 800) ? (
                                <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">•</span>
                            ) : null}
                            <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-4" align="start">
                        <h4 className="font-semibold mb-3">{local.mode === "monthly" ? "Monthly" : "Daily"} Price (AED)</h4>
                        <Slider
                            value={local.priceRange}
                            onValueChange={(v) => update("priceRange", v)}
                            min={local.mode === "monthly" ? 500 : 50}
                            max={local.mode === "monthly" ? 10000 : 800}
                            step={local.mode === "monthly" ? 100 : 10}
                            className="mb-4"
                        />
                        <div className="flex gap-2">
                            <Input type="number" value={local.priceRange[0]} onChange={(e) => update("priceRange", [Number(e.target.value), local.priceRange[1]])} className="h-8 text-sm" />
                            <Input type="number" value={local.priceRange[1]} onChange={(e) => update("priceRange", [local.priceRange[0], Number(e.target.value)])} className="h-8 text-sm" />
                        </div>
                    </PopoverContent>
                </Popover>

                {/* Category Filter */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="rounded-full gap-2 whitespace-nowrap bg-background">
                            Category {local.categories.length > 0 && <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">{local.categories.length}</span>}
                            <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-4" align="start">
                        <h4 className="font-semibold mb-3">Vehicle Class</h4>
                        <PillGroup items={priceCategories} selected={local.categories} onToggle={(v) => toggleArr("categories", v)} />
                    </PopoverContent>
                </Popover>

                {/* Seats Filter */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="rounded-full gap-2 whitespace-nowrap bg-background">
                            Seats {local.seats && <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">{local.seats}+</span>}
                            <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-64 p-4" align="start">
                        <h4 className="font-semibold mb-3">Seats</h4>
                        <div className="flex flex-wrap gap-2">
                            {seatOptions.map((s) => (
                                <button
                                    key={s}
                                    onClick={() => update("seats", local.seats === s ? null : s)}
                                    className={cn(
                                        "px-4 py-2 rounded-full text-sm font-medium border transition-all",
                                        local.seats === s ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary/40"
                                    )}
                                >
                                    {s}+
                                </button>
                            ))}
                        </div>
                    </PopoverContent>
                </Popover>

                {activeCount > 0 && (
                    <Button
                        variant="ghost"
                        className="rounded-full text-muted-foreground whitespace-nowrap ml-1 hover:text-foreground"
                        onClick={() => {
                            setLocal({ ...defaultFilters, mode: local.mode });
                            onApply({ ...defaultFilters, mode: local.mode });
                        }}
                    >
                        Clear Filters
                    </Button>
                )}
            </div>
        </div>
    );
};

export default AdvancedFilterBar;
