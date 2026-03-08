import { cars } from "@/data/mockData";
import CarCard from "./CarCard";

interface DealsSectionProps {
  mode: "monthly" | "daily";
}

const DealsSection = ({ mode }: DealsSectionProps) => {
  const deals = cars.filter(
    (c) => (mode === "monthly" ? c.originalPriceMonthly : c.originalPriceDaily)
  );

  if (deals.length === 0) return null;

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 mb-3">
        <h2 className="text-lg font-bold text-foreground">🔥 Deals</h2>
        <span className="text-xs text-muted-foreground">{deals.length} cars</span>
      </div>
      <div className="flex gap-3 px-4 md:px-6 lg:px-8 overflow-x-auto scrollbar-hide pb-2">
        {deals.map((car) => (
          <div key={car.id} className="min-w-[280px] max-w-[280px]">
            <CarCard car={car} mode={mode} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default DealsSection;
