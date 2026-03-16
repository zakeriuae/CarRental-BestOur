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
    <div className="mt-5 px-4 md:px-6 lg:px-8 overflow-x-auto scrollbar-hide">
      <div className="flex gap-2.5 w-max md:w-auto md:flex-wrap">
        {/* Body Type Categories */}
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(selected === cat.id ? null : cat.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 min-w-[72px] py-2.5 px-2.5 rounded-xl transition-all border",
              selected === cat.id
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border hover:border-primary/30"
            )}
          >
            <img
              src={iconMap[cat.id]}
              alt={cat.label}
              className="h-9 w-14 object-contain"
            />
            <span className="text-[11px] font-medium whitespace-nowrap">{cat.label}</span>
          </button>
        ))}

        {/* Divider */}
        <div className="w-px min-h-[48px] bg-border self-center mx-1 shrink-0" />

        {/* Need-based Categories */}
        {needCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(selected === cat.id ? null : cat.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 min-w-[72px] py-2.5 px-2.5 rounded-xl transition-all border",
              selected === cat.id
                ? "bg-accent text-accent-foreground border-accent"
                : "bg-card border-border hover:border-accent/30 text-foreground"
            )}
          >
            <img
              src={needIconMap[cat.id]}
              alt={cat.label}
              className={cn(
                "h-9 w-9 object-contain drop-shadow-sm",
                selected !== cat.id && "dark:invert dark:opacity-80"
              )}
            />
            <span className="text-[11px] font-medium whitespace-nowrap">{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryRow;
