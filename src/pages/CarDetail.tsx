import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Fuel, Settings2, Check, ChevronRight, Truck, Shield, Phone, Wrench, RefreshCw, X as XIcon } from "lucide-react";
import { cars } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const contractPeriods = [
  { label: "1 month", months: 1 },
  { label: "3 months", months: 3, discount: 5 },
  { label: "6 months", months: 6, discount: 10 },
  { label: "12 months", months: 12, discount: 15 },
];

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);
  const [selectedPeriod, setSelectedPeriod] = useState(0);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold mb-2">Car not found</h1>
          <Link to="/" className="text-accent underline">Go back</Link>
        </div>
      </div>
    );
  }

  const period = contractPeriods[selectedPeriod];
  const discountedPrice = period.discount
    ? Math.round(car.priceMonthly * (1 - period.discount / 100))
    : car.priceMonthly;
  const totalPrice = discountedPrice * period.months;

  const visibleFeatures = showAllFeatures ? car.features : car.features.slice(0, 6);

  const includedItems = [
    { icon: XIcon, label: "Free cancellation", sub: "48h notice" },
    { icon: Shield, label: "Full insurance", sub: "Included" },
    { icon: Phone, label: "Roadside help", sub: "24/7" },
    { icon: Wrench, label: "Car service", sub: "Included" },
    { icon: RefreshCw, label: "Flexible choice", sub: "Swap anytime" },
    { icon: Truck, label: "Doorstep delivery", sub: "AED 100" },
  ];

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Header */}
      <div className="relative">
        <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-56 sm:h-72 object-cover" />
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 bg-background/80 backdrop-blur rounded-full p-2">
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
      </div>

      <div className="px-4 pt-4">
        {/* Title */}
        <h1 className="text-xl font-bold text-foreground">{car.make} {car.model} {car.year}</h1>
        <p className="text-sm text-muted-foreground mb-3">{car.trim}</p>

        {/* Specs */}
        <div className="flex flex-wrap gap-2 mb-5">
          <Badge variant="secondary" className="gap-1"><Users className="h-3 w-3" /> {car.seats} seats</Badge>
          <Badge variant="secondary" className="gap-1"><Settings2 className="h-3 w-3" /> {car.transmission}</Badge>
          <Badge variant="secondary" className="gap-1"><Fuel className="h-3 w-3" /> {car.fuel}</Badge>
          {car.highlights.map((h) => <Badge key={h} variant="secondary">{h}</Badge>)}
        </div>

        {/* Contract Period */}
        <h2 className="text-base font-bold text-foreground mb-3">Select contract period</h2>
        <div className="grid grid-cols-2 gap-2 mb-4">
          {contractPeriods.map((p, i) => (
            <button
              key={p.label}
              onClick={() => setSelectedPeriod(i)}
              className={cn(
                "p-3 rounded-xl border text-left transition-all",
                i === selectedPeriod
                  ? "border-accent bg-accent/10"
                  : "border-border bg-card hover:border-primary/30"
              )}
            >
              <div className="font-semibold text-sm text-foreground">{p.label}</div>
              {p.discount && (
                <div className="text-xs text-accent font-medium">Save {p.discount}%</div>
              )}
            </button>
          ))}
        </div>

        <div className="bg-secondary rounded-xl p-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">AED {discountedPrice.toLocaleString()}/month × {period.months}</span>
            <span className="text-lg font-bold text-foreground">AED {totalPrice.toLocaleString()}</span>
          </div>
        </div>

        {/* Contract Terms */}
        <Accordion type="single" collapsible className="mb-6">
          <AccordionItem value="terms">
            <AccordionTrigger className="text-sm font-semibold">Contract Terms</AccordionTrigger>
            <AccordionContent className="space-y-2 text-sm text-muted-foreground">
              <p>• Auto-renews every 30 days unless cancelled</p>
              <p>• Minimum rental period: 30 days</p>
              <p>• 48-hour notice required for returns</p>
              <p>• Early cancellation fees may apply</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Features */}
        <h2 className="text-base font-bold text-foreground mb-3">Car Features</h2>
        <div className="grid grid-cols-2 gap-2 mb-2">
          {visibleFeatures.map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm text-foreground py-1.5">
              <Check className="h-4 w-4 text-accent flex-shrink-0" /> {f}
            </div>
          ))}
        </div>
        {car.features.length > 6 && (
          <button onClick={() => setShowAllFeatures(!showAllFeatures)} className="text-sm text-accent font-medium mb-6">
            {showAllFeatures ? "Show less" : `Show all ${car.features.length} features`}
          </button>
        )}

        {/* Good to Know */}
        <h2 className="text-base font-bold text-foreground mt-6 mb-3">Good to know before you drive</h2>
        <Accordion type="multiple" className="mb-6">
          <AccordionItem value="fees"><AccordionTrigger className="text-sm">Rental fees & extensions</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground">Extension rates apply at the same daily/monthly rate. Late returns incur a 20% surcharge.</AccordionContent></AccordionItem>
          <AccordionItem value="salik"><AccordionTrigger className="text-sm">Salik (tolls) & fines</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground">All Salik charges billed at AED 4 per crossing. Traffic fines passed through with AED 50 processing fee.</AccordionContent></AccordionItem>
          <AccordionItem value="fuel"><AccordionTrigger className="text-sm">Fuel policy</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground">Pick up full, return full. Refueling charge of AED 1/km if not returned full.</AccordionContent></AccordionItem>
          <AccordionItem value="cleaning"><AccordionTrigger className="text-sm">Cleaning & tyre repairs</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground">Excessive cleaning: AED 150–350. Tyre damage from negligence charged at replacement cost.</AccordionContent></AccordionItem>
        </Accordion>

        {/* Value Props */}
        <div className="bg-primary/5 rounded-xl p-4 mb-6">
          <h3 className="font-bold text-foreground text-sm mb-1">Zero deposit, zero hassle</h3>
          <p className="text-xs text-muted-foreground">No security deposit required. Instant booking confirmation.</p>
        </div>

        {/* Included */}
        <h2 className="text-base font-bold text-foreground mb-3">Included with your booking</h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {includedItems.map((item) => (
            <div key={item.label} className="flex items-start gap-2.5 p-3 bg-card rounded-lg border border-border">
              <item.icon className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-foreground">{item.label}</div>
                <div className="text-xs text-muted-foreground">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-3 flex items-center justify-between z-40">
        <div>
          <div className="text-lg font-bold text-foreground">AED {discountedPrice.toLocaleString()}<span className="text-xs font-normal text-muted-foreground">/month</span></div>
          {car.originalPriceMonthly && <div className="text-xs text-discount line-through">AED {car.originalPriceMonthly.toLocaleString()}</div>}
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8" onClick={() => navigate(`/booking/${car.id}`)}>
          Continue <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default CarDetail;
