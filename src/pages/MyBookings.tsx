import { useNavigate } from "react-router-dom";
import Header from "@/components/customer/Header";
import BottomNav from "@/components/customer/BottomNav";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/MotionWrappers";
import { Calendar, Car, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const mockBookings = [
  { id: "CR-847291", car: "Toyota Camry 2024", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=200&h=120&fit=crop", pickup: "2026-03-01", return: "2026-04-01", status: "Active", total: "AED 2,200" },
  { id: "CR-629103", car: "Kia Sportage 2024", image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=200&h=120&fit=crop", pickup: "2025-11-01", return: "2026-02-01", status: "Completed", total: "AED 8,400" },
];

const statusColors: Record<string, string> = {
  Active: "bg-accent/10 text-accent",
  Completed: "bg-muted text-muted-foreground",
  Cancelled: "bg-destructive/10 text-destructive",
};

const MyBookings = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-6">
      <Header />
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 md:px-6 pt-4">
          <FadeIn>
            <h1 className="text-xl font-bold text-foreground mb-1">My Bookings</h1>
            <p className="text-sm text-muted-foreground mb-5">Track your current and past rentals</p>
          </FadeIn>

          {mockBookings.length === 0 ? (
            <FadeIn className="text-center py-16">
              <Car className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="font-medium text-foreground">No bookings yet</p>
              <p className="text-sm text-muted-foreground mb-4">Browse our fleet and book your first car!</p>
              <Button className="bg-accent text-accent-foreground" onClick={() => navigate("/")}>Browse Cars</Button>
            </FadeIn>
          ) : (
            <StaggerContainer className="space-y-4">
              {mockBookings.map((b) => (
                <StaggerItem key={b.id}>
                  <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                    <div className="flex gap-3 p-4">
                      <img src={b.image} alt={b.car} className="w-24 h-16 object-cover rounded-lg" />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-bold text-sm text-foreground">{b.car}</p>
                            <p className="text-xs text-muted-foreground font-mono">{b.id}</p>
                          </div>
                          <Badge className={cn("border-0 text-xs", statusColors[b.status])}>{b.status}</Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {b.pickup} → {b.return}</span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-sm text-foreground">{b.total}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </PageTransition>
      <BottomNav />
    </div>
  );
};

export default MyBookings;
