import { categories, needCategories } from "@/data/mockData";
import { cn } from "@/lib/utils";
import suvIcon from "@/assets/category-suv.png";
import comfortIcon from "@/assets/category-comfort.png";
import budgetIcon from "@/assets/category-budget.png";
import sportsIcon from "@/assets/category-sports.png";
import luxuryIcon from "@/assets/icon-luxury.png";
import economyIcon from "@/assets/icon-economy.png";
import familyIcon from "@/assets/icon-family.png";
import businessIcon from "@/assets/icon-business.png";

const iconMap: Record<string, string> = {
  suv: suvIcon,
  comfort: comfortIcon,
  budget: budgetIcon,
  sports: sportsIcon,
};

const needIconMap: Record<string, string> = {
  luxury: luxuryIcon,
  economy: economyIcon,
  family: familyIcon,
  business: businessIcon,
};

interface CategoryRowProps {
  selected: string | null;
  onSelect: (id: string | null) => void;
}

const CategoryRow = ({ selected, onSelect }: CategoryRowProps) => {
  return (
    <div className="mt-5 px-4 md:px-6 lg:px-8">
      {/* Body Type Categories */}
      <div className="flex gap-3 overflow-x-auto scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(selected === cat.id ? null : cat.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 min-w-[80px] py-3 px-3 rounded-xl transition-all border",
              selected === cat.id
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border hover:border-primary/30"
            )}
          >
            <img
              src={iconMap[cat.id]}
              alt={cat.label}
              className="h-10 w-16 object-contain"
            />
            <span className="text-xs font-medium whitespace-nowrap">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Need-based Categories */}
      <div className="flex gap-2 mt-3 overflow-x-auto scrollbar-hide">
        {needCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(selected === cat.id ? null : cat.id)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-full transition-all border text-xs font-semibold whitespace-nowrap",
              selected === cat.id
                ? "bg-accent text-accent-foreground border-accent"
                : "bg-card border-border hover:border-accent/30 text-foreground"
            )}
          >
            <img
              src={needIconMap[cat.id]}
              alt={cat.label}
              className="h-5 w-5 object-contain"
            />
            <span>{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryRow;
