import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Fuel, Settings2, Check, ChevronRight, ChevronLeft, Truck, Shield, Phone, Wrench, RefreshCw, X as XIcon, Star, MapPin, Gauge } from "lucide-react";
import { cars } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, SlideUp, StaggerContainer, StaggerItem } from "@/components/animations/MotionWrappers";
import BottomNav from "@/components/customer/BottomNav";

const contractPeriods = [
  { label: "1 month", months: 1, discount: 0 },
  { label: "3 months", months: 3, discount: 5 },
  { label: "6 months", months: 6, discount: 10 },
  { label: "12 months", months: 12, discount: 15 },
];

// Mock gallery images per car
const getGalleryImages = (car: typeof cars[0]) => [
  car.image,
  car.image.replace("w=400", "w=600"),
  car.image.replace("h=250", "h=350"),
];

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);
  const [selectedPeriod, setSelectedPeriod] = useState(0);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [rentalMode, setRentalMode] = useState<"monthly" | "daily">("monthly");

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

  const galleryImages = getGalleryImages(car);
  const period = contractPeriods[selectedPeriod];
  const basePrice = rentalMode === "monthly" ? car.priceMonthly : car.priceDaily;
  const discountedPrice = period.discount ? Math.round(basePrice * (1 - period.discount / 100)) : basePrice;
  const totalPrice = rentalMode === "monthly" ? discountedPrice * period.months : discountedPrice;
  const originalPrice = rentalMode === "monthly" ? car.originalPriceMonthly : car.originalPriceDaily;

  const visibleFeatures = showAllFeatures ? car.features : car.features.slice(0, 6);

  const includedItems = [
    { icon: XIcon, label: "Free cancellation", sub: "48h notice" },
    { icon: Shield, label: "Full insurance", sub: "Included" },
    { icon: Phone, label: "Roadside help", sub: "24/7" },
    { icon: Wrench, label: "Car service", sub: "Included" },
    { icon: RefreshCw, label: "Flexible choice", sub: "Swap anytime" },
    { icon: Truck, label: "Doorstep delivery", sub: "AED 100" },
  ];

  const specs = [
    { icon: Users, label: `${car.seats} seats` },
    { icon: Settings2, label: car.transmission },
    { icon: Fuel, label: car.fuel },
    { icon: Gauge, label: car.bodyType },
  ];

  return (
    <div className="min-h-screen bg-background pb-28 md:pb-6">
      <div className="max-w-4xl mx-auto">
        {/* Image Gallery */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={galleryImages[currentImage]}
              alt={`${car.make} ${car.model}`}
              className="w-full h-64 sm:h-80 md:h-96 object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          </AnimatePresence>

          <button onClick={() => navigate(-1)} className="absolute top-4 left-4 bg-background/80 backdrop-blur rounded-full p-2.5 shadow-md">
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>

          {/* Image dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {galleryImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentImage(i)}
                className={cn("h-2 rounded-full transition-all", i === currentImage ? "w-6 bg-accent" : "w-2 bg-background/60")}
              />
            ))}
          </div>

          {/* Nav arrows */}
          {currentImage > 0 && (
            <button onClick={() => setCurrentImage(currentImage - 1)} className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/70 backdrop-blur rounded-full p-1.5 hidden md:block">
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          {currentImage < galleryImages.length - 1 && (
            <button onClick={() => setCurrentImage(currentImage + 1)} className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/70 backdrop-blur rounded-full p-1.5 hidden md:block">
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {/* Deal badge */}
          {originalPrice && (
            <span className="absolute top-4 right-4 bg-discount text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
              DEAL
            </span>
          )}
        </div>

        <div className="px-4 md:px-6 pt-5">
          <FadeIn>
            {/* Title & Rating */}
            <div className="flex items-start justify-between mb-1">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{car.make} {car.model} {car.year}</h1>
                <p className="text-sm text-muted-foreground">{car.trim}</p>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-semibold text-foreground">4.8</span>
                <span className="text-muted-foreground">(24)</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
              <MapPin className="h-3.5 w-3.5" />
              <span>Dubai, UAE · Free delivery</span>
            </div>
          </FadeIn>

          {/* Specs Row */}
          <FadeIn delay={0.1}>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide mb-6">
              {specs.map((spec) => (
                <div key={spec.label} className="flex items-center gap-2 bg-secondary rounded-lg px-3.5 py-2.5 min-w-fit">
                  <spec.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground whitespace-nowrap">{spec.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Rental Mode Toggle */}
          <FadeIn delay={0.15}>
            <div className="flex bg-secondary rounded-full p-1 mb-5">
              <button
                onClick={() => setRentalMode("monthly")}
                className={cn("flex-1 py-2.5 text-sm font-semibold rounded-full transition-all",
                  rentalMode === "monthly" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
                )}
              >Monthly</button>
              <button
                onClick={() => setRentalMode("daily")}
                className={cn("flex-1 py-2.5 text-sm font-semibold rounded-full transition-all",
                  rentalMode === "daily" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
                )}
              >Daily</button>
            </div>
          </FadeIn>

          {/* Contract Period (monthly only) */}
          {rentalMode === "monthly" && (
            <FadeIn delay={0.2}>
              <h2 className="text-base font-bold text-foreground mb-3">Select contract period</h2>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {contractPeriods.map((p, i) => (
                  <motion.button
                    key={p.label}
                    onClick={() => setSelectedPeriod(i)}
                    whileTap={{ scale: 0.97 }}
                    className={cn(
                      "p-3.5 rounded-xl border text-left transition-all",
                      i === selectedPeriod
                        ? "border-accent bg-accent/10 shadow-sm"
                        : "border-border bg-card hover:border-primary/30"
                    )}
                  >
                    <div className="font-semibold text-sm text-foreground">{p.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      AED {Math.round(car.priceMonthly * (1 - p.discount / 100)).toLocaleString()}/mo
                    </div>
                    {p.discount > 0 && (
                      <div className="text-xs text-accent font-semibold mt-0.5">Save {p.discount}%</div>
                    )}
                  </motion.button>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Price Summary */}
          <FadeIn delay={0.25}>
            <div className="bg-secondary rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">
                  {rentalMode === "monthly" ? `AED ${discountedPrice.toLocaleString()}/month × ${period.months}` : `AED ${discountedPrice.toLocaleString()}/day`}
                </span>
                <div className="text-right">
                  <span className="text-lg font-bold text-foreground">AED {totalPrice.toLocaleString()}</span>
                  {originalPrice && (
                    <div className="text-xs text-discount line-through">AED {(rentalMode === "monthly" ? originalPrice * period.months : originalPrice).toLocaleString()}</div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-accent">
                <Shield className="h-3.5 w-3.5" />
                <span>Insurance & roadside assistance included</span>
              </div>
            </div>
          </FadeIn>

          {/* Contract Terms */}
          <FadeIn delay={0.3}>
            <Accordion type="single" collapsible className="mb-6">
              <AccordionItem value="terms">
                <AccordionTrigger className="text-sm font-semibold">Contract Terms & Conditions</AccordionTrigger>
                <AccordionContent className="space-y-2 text-sm text-muted-foreground">
                  <p>• Auto-renews every 30 days unless cancelled</p>
                  <p>• Minimum rental period: {rentalMode === "monthly" ? "30 days" : "1 day"}</p>
                  <p>• 48-hour notice required for returns</p>
                  <p>• Early cancellation: Free within first 48h, then AED 500 fee</p>
                  <p>• Mileage limit: 4,000 km/month (AED 0.50/km extra)</p>
                  <p>• Driver must be 21+ with valid UAE license</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </FadeIn>

          {/* Features */}
          <FadeIn delay={0.35}>
            <h2 className="text-base font-bold text-foreground mb-3">Car Features</h2>
            <StaggerContainer className="grid grid-cols-2 gap-2 mb-2">
              {visibleFeatures.map((f) => (
                <StaggerItem key={f}>
                  <div className="flex items-center gap-2 text-sm text-foreground py-1.5">
                    <Check className="h-4 w-4 text-accent flex-shrink-0" /> {f}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            {car.features.length > 6 && (
              <button onClick={() => setShowAllFeatures(!showAllFeatures)} className="text-sm text-accent font-medium mb-6">
                {showAllFeatures ? "Show less" : `Show all ${car.features.length} features`}
              </button>
            )}
          </FadeIn>

          {/* Good to Know */}
          <FadeIn delay={0.4}>
            <h2 className="text-base font-bold text-foreground mt-6 mb-3">Good to know before you drive</h2>
            <Accordion type="multiple" className="mb-6">
              <AccordionItem value="fees"><AccordionTrigger className="text-sm">Rental fees & extensions</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground space-y-1"><p>Extension rates apply at the same daily/monthly rate.</p><p>Late returns incur a 20% surcharge per day.</p><p>Early return: Minimum commitment charges apply.</p></AccordionContent></AccordionItem>
              <AccordionItem value="salik"><AccordionTrigger className="text-sm">Salik (tolls) & fines</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground space-y-1"><p>Salik charges: AED 4 per crossing, billed weekly.</p><p>Traffic fines: Full fine amount + AED 50 processing fee.</p><p>Parking fines: Renter responsibility.</p></AccordionContent></AccordionItem>
              <AccordionItem value="fuel"><AccordionTrigger className="text-sm">Fuel policy</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground space-y-1"><p>Pick up full, return full.</p><p>Refueling charge: AED 1/km if not returned full.</p></AccordionContent></AccordionItem>
              <AccordionItem value="cleaning"><AccordionTrigger className="text-sm">Cleaning & maintenance</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground space-y-1"><p>Excessive cleaning: AED 150–350.</p><p>Tyre damage from negligence: replacement cost + labor.</p><p>Interior smoking damage: AED 500 fee.</p></AccordionContent></AccordionItem>
              <AccordionItem value="parking"><AccordionTrigger className="text-sm">Parking & storage</AccordionTrigger><AccordionContent className="text-sm text-muted-foreground space-y-1"><p>Parking fines are the renter's responsibility.</p><p>Car must be parked in designated areas only.</p></AccordionContent></AccordionItem>
            </Accordion>
          </FadeIn>

          {/* Value Props */}
          <FadeIn delay={0.45}>
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-5 mb-6 border border-accent/20"
            >
              <h3 className="font-bold text-foreground text-base mb-1">💎 Zero deposit, zero hassle</h3>
              <p className="text-sm text-muted-foreground">No security deposit. Instant booking. Free delivery to your doorstep.</p>
            </motion.div>
          </FadeIn>

          {/* Included */}
          <FadeIn delay={0.5}>
            <h2 className="text-base font-bold text-foreground mb-3">Included with your booking</h2>
            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {includedItems.map((item) => (
                <StaggerItem key={item.label}>
                  <div className="flex items-start gap-2.5 p-3 bg-card rounded-lg border border-border hover:border-accent/30 transition-colors">
                    <item.icon className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-foreground">{item.label}</div>
                      <div className="text-xs text-muted-foreground">{item.sub}</div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>

          {/* Similar Cars */}
          <FadeIn delay={0.55}>
            <h2 className="text-base font-bold text-foreground mb-3">Similar cars</h2>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-4">
              {cars.filter(c => c.id !== car.id && c.category === car.category).slice(0, 4).map(c => (
                <Link key={c.id} to={`/car/${c.id}`} className="min-w-[200px]">
                  <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow">
                    <img src={c.image} alt={`${c.make} ${c.model}`} className="w-full h-28 object-cover" loading="lazy" />
                    <div className="p-3">
                      <p className="font-semibold text-sm text-foreground">{c.make} {c.model}</p>
                      <p className="text-xs text-muted-foreground">{c.year} · {c.trim}</p>
                      <p className="text-sm font-bold text-foreground mt-1">AED {(rentalMode === "monthly" ? c.priceMonthly : c.priceDaily).toLocaleString()}<span className="text-xs font-normal text-muted-foreground">/{rentalMode === "monthly" ? "mo" : "day"}</span></p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Sticky Bottom */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 25 }}
        className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-3 flex items-center justify-between z-40 md:bottom-0"
      >
        <div>
          <div className="text-lg font-bold text-foreground">
            AED {discountedPrice.toLocaleString()}
            <span className="text-xs font-normal text-muted-foreground">/{rentalMode === "monthly" ? "month" : "day"}</span>
          </div>
          {originalPrice && <div className="text-xs text-discount line-through">AED {originalPrice.toLocaleString()}</div>}
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8" onClick={() => navigate(`/booking/${car.id}`)}>
          Continue <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </motion.div>
    </div>
  );
};

export default CarDetail;
