import { cn } from "@/lib/utils";

interface RentalToggleProps {
  mode: "monthly" | "daily";
  onModeChange: (mode: "monthly" | "daily") => void;
}

const RentalToggle = ({ mode, onModeChange }: RentalToggleProps) => {
  return (
    <div className="flex items-center justify-center mx-4 md:mx-6 lg:mx-8 mt-5">
      <div className="flex bg-secondary rounded-full p-1 w-full max-w-xs">
        <button
          onClick={() => onModeChange("monthly")}
          className={cn(
            "flex-1 py-2.5 text-sm font-semibold rounded-full transition-all",
            mode === "monthly"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground"
          )}
        >
          Monthly
        </button>
        <button
          onClick={() => onModeChange("daily")}
          className={cn(
            "flex-1 py-2.5 text-sm font-semibold rounded-full transition-all",
            mode === "daily"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground"
          )}
        >
          Daily
        </button>
      </div>
    </div>
  );
};

export default RentalToggle;
