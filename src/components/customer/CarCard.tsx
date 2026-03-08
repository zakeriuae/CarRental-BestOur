import { Link } from "react-router-dom";
import { Users, Fuel, Settings2 } from "lucide-react";
import { Car } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";

interface CarCardProps {
  car: Car;
  mode: "monthly" | "daily";
}

const CarCard = ({ car, mode }: CarCardProps) => {
  const price = mode === "monthly" ? car.priceMonthly : car.priceDaily;
  const originalPrice = mode === "monthly" ? car.originalPriceMonthly : car.originalPriceDaily;
  const period = mode === "monthly" ? "/month" : "/day";

  return (
    <Link to={`/car/${car.id}`} className="block">
      <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg hover:shadow-glow/10 transition-all duration-300 hover:-translate-y-0.5">
        <div className="relative">
          <img
            src={car.image}
            alt={`${car.make} ${car.model}`}
            className="w-full h-44 object-cover"
            loading="lazy"
          />
          {originalPrice && (
            <span className="absolute top-3 left-3 bg-discount text-white text-xs font-bold px-2 py-1 rounded-full">
              DEAL
            </span>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-bold text-base text-foreground">
            {car.make} {car.model} {car.year}
          </h3>
          <p className="text-xs text-muted-foreground mb-3">{car.trim}</p>

          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="secondary" className="text-xs gap-1 font-normal">
              <Users className="h-3 w-3" /> {car.seats}
            </Badge>
            <Badge variant="secondary" className="text-xs gap-1 font-normal">
              <Settings2 className="h-3 w-3" /> {car.transmission}
            </Badge>
            <Badge variant="secondary" className="text-xs gap-1 font-normal">
              <Fuel className="h-3 w-3" /> {car.fuel}
            </Badge>
            {car.highlights.slice(0, 1).map((h) => (
              <Badge key={h} variant="secondary" className="text-xs font-normal">
                {h}
              </Badge>
            ))}
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">
              AED {price.toLocaleString()}
            </span>
            <span className="text-xs text-muted-foreground">{period}</span>
            {originalPrice && (
              <span className="text-xs text-discount line-through ml-auto">
                AED {originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CarCard;
