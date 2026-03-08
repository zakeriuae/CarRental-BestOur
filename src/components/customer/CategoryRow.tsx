import { categories } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface CategoryRowProps {
  selected: string | null;
  onSelect: (id: string | null) => void;
}

const CategoryRow = ({ selected, onSelect }: CategoryRowProps) => {
  return (
    <div className="flex gap-3 px-4 md:px-6 lg:px-8 mt-5 overflow-x-auto scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(selected === cat.id ? null : cat.id)}
          className={cn(
            "flex flex-col items-center gap-1.5 min-w-[72px] py-3 px-3 rounded-xl transition-all border",
            selected === cat.id
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-card border-border hover:border-primary/30"
          )}
        >
          <span className="text-2xl">{cat.icon}</span>
          <span className="text-xs font-medium whitespace-nowrap">{cat.label}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryRow;
