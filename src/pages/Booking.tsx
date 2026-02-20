import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, User, CreditCard, CheckCircle2 } from "lucide-react";
import { cars } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Dates", icon: Calendar },
  { label: "Account", icon: User },
  { label: "Payment", icon: CreditCard },
  { label: "Confirmed", icon: CheckCircle2 },
];

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);
  const [step, setStep] = useState(0);

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Car not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-primary text-primary-foreground px-4 py-3 flex items-center gap-3">
        <button onClick={() => step > 0 ? setStep(step - 1) : navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="font-bold">Book {car.make} {car.model}</h1>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between px-6 py-4 bg-card border-b border-border">
        {steps.map((s, i) => (
          <div key={s.label} className="flex flex-col items-center gap-1">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
              i <= step ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"
            )}>
              {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
            </div>
            <span className={cn("text-xs", i <= step ? "text-foreground font-medium" : "text-muted-foreground")}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className="px-4 py-6">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-foreground">Select your dates</h2>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Pick-up Date</label>
              <Input type="date" className="w-full" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">Return Date</label>
              <Input type="date" className="w-full" />
            </div>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 mt-4" onClick={() => setStep(1)}>
              Continue
            </Button>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-foreground">Create your account</h2>
            <Input placeholder="Full name" />
            <Input placeholder="Email address" type="email" />
            <Input placeholder="Phone number" type="tel" />
            <Input placeholder="Emirates ID / Passport" />
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 mt-4" onClick={() => setStep(2)}>
              Continue
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-foreground">Payment Summary</h2>
            <div className="bg-card border border-border rounded-xl p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{car.make} {car.model} — 1 month</span>
                <span className="text-foreground font-medium">AED {car.priceMonthly.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Insurance</span>
                <span className="text-accent font-medium">Included</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Deposit</span>
                <span className="text-accent font-medium">AED 0</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between">
                <span className="font-bold text-foreground">Total</span>
                <span className="font-bold text-foreground">AED {car.priceMonthly.toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-secondary rounded-xl p-4 text-center text-sm text-muted-foreground">
              💳 Stripe payment integration coming in Phase 2
            </div>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setStep(3)}>
              Confirm Booking
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Booking Confirmed!</h2>
            <p className="text-sm text-muted-foreground">
              Your {car.make} {car.model} is reserved. You'll receive a confirmation email shortly.
            </p>
            <div className="bg-card border border-border rounded-xl p-4 text-left space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Booking ID</span><span className="font-medium text-foreground">#CR-{Date.now().toString().slice(-6)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Car</span><span className="font-medium text-foreground">{car.make} {car.model}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Status</span><span className="font-medium text-accent">Confirmed</span></div>
            </div>
            <Button className="w-full" variant="outline" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
