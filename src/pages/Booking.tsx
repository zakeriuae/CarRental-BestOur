import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, User, CreditCard, CheckCircle2, Clock, MapPin, Shield, Truck, ChevronRight, Phone, Mail } from "lucide-react";
import { cars } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/animations/MotionWrappers";

const steps = [
  { label: "Dates", icon: Calendar },
  { label: "Account", icon: User },
  { label: "Payment", icon: CreditCard },
  { label: "Confirmed", icon: CheckCircle2 },
];

const deliveryOptions = [
  { id: "pickup", label: "Self Pickup", sub: "From our office", price: 0, icon: MapPin },
  { id: "delivery", label: "Doorstep Delivery", sub: "We bring it to you", price: 100, icon: Truck },
];

const timeSlots = ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"];

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);
  const [step, setStep] = useState(0);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [pickupTime, setPickupTime] = useState("10:00 AM");
  const [deliveryOption, setDeliveryOption] = useState("pickup");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emiratesId, setEmiratesId] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [bookingId] = useState(`CR-${Date.now().toString().slice(-6)}`);

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Car not found. <button onClick={() => navigate("/")} className="text-accent underline">Go home</button></p>
      </div>
    );
  }

  const deliveryFee = deliveryOption === "delivery" ? 100 : 0;
  const subtotal = car.priceMonthly;
  const total = subtotal + deliveryFee;

  const canProceedStep0 = pickupDate && returnDate && pickupTime;
  const canProceedStep1 = fullName && email && phone && emiratesId && agreeTerms;

  const stepVariants = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 bg-primary text-primary-foreground px-4 py-3 flex items-center gap-3"
      >
        <button onClick={() => step > 0 ? setStep(step - 1) : navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="font-bold text-sm">Book {car.make} {car.model}</h1>
          <p className="text-xs text-primary-foreground/70">{car.year} · {car.trim}</p>
        </div>
      </motion.div>

      {/* Progress */}
      <div className="px-4 py-4 bg-card border-b border-border">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center">
              <div className="flex flex-col items-center gap-1">
                <motion.div
                  animate={{ scale: i === step ? 1.1 : 1 }}
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                    i < step ? "bg-accent text-accent-foreground" :
                    i === step ? "bg-accent text-accent-foreground ring-4 ring-accent/20" :
                    "bg-secondary text-muted-foreground"
                  )}
                >
                  {i < step ? <CheckCircle2 className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                </motion.div>
                <span className={cn("text-[10px]", i <= step ? "text-foreground font-medium" : "text-muted-foreground")}>{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={cn("w-8 sm:w-12 h-0.5 mx-1 mb-4 rounded-full", i < step ? "bg-accent" : "bg-border")} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {/* Step 0: Dates */}
          {step === 0 && (
            <motion.div key="step0" {...stepVariants} transition={{ duration: 0.3 }} className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-foreground mb-1">When do you need the car?</h2>
                <p className="text-sm text-muted-foreground mb-4">Select your pickup and return dates</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Pick-up Date</label>
                  <Input type="date" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className="w-full" min={new Date().toISOString().split("T")[0]} />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Return Date</label>
                  <Input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} className="w-full" min={pickupDate || new Date().toISOString().split("T")[0]} />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Pick-up Time</label>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((t) => (
                    <button
                      key={t}
                      onClick={() => setPickupTime(t)}
                      className={cn(
                        "px-3 py-2 rounded-lg text-xs font-medium border transition-all",
                        pickupTime === t ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground hover:border-primary/30"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Delivery Option</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {deliveryOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setDeliveryOption(opt.id)}
                      className={cn(
                        "p-4 rounded-xl border text-left transition-all flex items-start gap-3",
                        deliveryOption === opt.id ? "border-accent bg-accent/5" : "border-border bg-card hover:border-primary/30"
                      )}
                    >
                      <opt.icon className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-foreground">{opt.label}</div>
                        <div className="text-xs text-muted-foreground">{opt.sub}</div>
                        <div className="text-xs font-medium text-accent mt-1">{opt.price === 0 ? "Free" : `AED ${opt.price}`}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {deliveryOption === "delivery" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Delivery Address</label>
                  <Input placeholder="Enter your full address" value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} />
                </motion.div>
              )}

              <Button
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12"
                onClick={() => setStep(1)}
                disabled={!canProceedStep0}
              >
                Continue <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </motion.div>
          )}

          {/* Step 1: Account */}
          {step === 1 && (
            <motion.div key="step1" {...stepVariants} transition={{ duration: 0.3 }} className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-foreground mb-1">Your Details</h2>
                <p className="text-sm text-muted-foreground mb-4">We need some info to complete your booking</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
                  <Input placeholder="e.g. Ahmed Al-Rashid" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> Email</label>
                    <Input placeholder="you@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> Phone</label>
                    <Input placeholder="+971 50 123 4567" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Emirates ID / Passport Number</label>
                  <Input placeholder="784-XXXX-XXXXXXX-X" value={emiratesId} onChange={(e) => setEmiratesId(e.target.value)} />
                </div>
              </div>

              <div className="bg-secondary/60 rounded-xl p-4 text-sm text-muted-foreground space-y-1">
                <p>📋 You'll need to present your original Emirates ID / Passport and driving license at pickup.</p>
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="mt-1 rounded border-border" />
                <span className="text-sm text-muted-foreground">I agree to the <span className="text-accent underline">Terms & Conditions</span> and <span className="text-accent underline">Privacy Policy</span></span>
              </label>

              <Button
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12"
                onClick={() => setStep(2)}
                disabled={!canProceedStep1}
              >
                Continue <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <motion.div key="step2" {...stepVariants} transition={{ duration: 0.3 }} className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-foreground mb-1">Payment Summary</h2>
                <p className="text-sm text-muted-foreground mb-4">Review your booking details</p>
              </div>

              {/* Booking Summary Card */}
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="flex gap-3 p-4 border-b border-border">
                  <img src={car.image} alt={car.model} className="w-20 h-14 object-cover rounded-lg" />
                  <div>
                    <p className="font-bold text-sm text-foreground">{car.make} {car.model} {car.year}</p>
                    <p className="text-xs text-muted-foreground">{car.trim}</p>
                  </div>
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Dates</span>
                    <span className="text-foreground font-medium">{pickupDate} → {returnDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Pickup</span>
                    <span className="text-foreground font-medium">{pickupTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground flex items-center gap-1.5"><Truck className="h-3.5 w-3.5" /> Delivery</span>
                    <span className="text-foreground font-medium">{deliveryOption === "delivery" ? "Doorstep" : "Self Pickup"}</span>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-card border border-border rounded-xl p-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{car.make} {car.model} — 1 month</span>
                  <span className="text-foreground font-medium">AED {subtotal.toLocaleString()}</span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Doorstep delivery</span>
                    <span className="text-foreground font-medium">AED {deliveryFee}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Insurance</span>
                  <span className="text-accent font-medium">Included</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deposit</span>
                  <span className="text-accent font-medium">AED 0</span>
                </div>

                {/* Promo */}
                <div className="border-t border-border pt-3">
                  <div className="flex gap-2">
                    <Input placeholder="Promo code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} className="flex-1 h-9" />
                    <Button variant="outline" size="sm" className="h-9">Apply</Button>
                  </div>
                </div>

                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-bold text-foreground text-base">Total Due</span>
                  <span className="font-bold text-foreground text-base">AED {total.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-secondary/60 rounded-xl p-4 text-center">
                <p className="text-sm text-muted-foreground">💳 Stripe payment integration coming in Phase 2</p>
                <p className="text-xs text-muted-foreground mt-1">Secure payment powered by Stripe</p>
              </div>

              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12" onClick={() => setStep(3)}>
                Confirm Booking — AED {total.toLocaleString()}
              </Button>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div key="step3" {...stepVariants} transition={{ duration: 0.3 }} className="text-center py-8 space-y-5">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto"
              >
                <CheckCircle2 className="h-10 w-10 text-accent" />
              </motion.div>

              <FadeIn delay={0.3}>
                <h2 className="text-2xl font-bold text-foreground">Booking Confirmed! 🎉</h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Your {car.make} {car.model} is reserved. Check your email for full details.
                </p>
              </FadeIn>

              <FadeIn delay={0.5}>
                <div className="bg-card border border-border rounded-xl p-4 text-left space-y-3 text-sm max-w-sm mx-auto">
                  <div className="flex justify-between"><span className="text-muted-foreground">Booking ID</span><span className="font-mono font-medium text-foreground">#{bookingId}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Car</span><span className="font-medium text-foreground">{car.make} {car.model} {car.year}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Pickup</span><span className="font-medium text-foreground">{pickupDate} at {pickupTime}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Return</span><span className="font-medium text-foreground">{returnDate}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Total Paid</span><span className="font-bold text-accent">AED {total.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Status</span><span className="font-medium text-accent">✓ Confirmed</span></div>
                </div>
              </FadeIn>

              <FadeIn delay={0.7}>
                <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
                  <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => navigate("/")}>
                    Browse More Cars
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => navigate("/support")}>
                    Need Help?
                  </Button>
                </div>
              </FadeIn>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;
