import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, Search, ArrowUpDown, Calendar, MapPin, CreditCard, X, ChevronRight, Clock, Truck, Phone, Mail } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

interface Order {
  id: string;
  car: string;
  carImage: string;
  customer: string;
  email: string;
  phone: string;
  period: string;
  status: "Active" | "Confirmed" | "Pending" | "Completed" | "Cancelled";
  payment: string;
  total: string;
  totalNum: number;
  date: string;
  pickupDate: string;
  returnDate: string;
  pickupTime: string;
  delivery: string;
  notes: string;
}

const mockOrders: Order[] = [
  { id: "CR-001234", car: "Toyota Camry 2024", carImage: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=100&h=60&fit=crop", customer: "Ahmed Al-Rashid", email: "ahmed@example.com", phone: "+971 50 123 4567", period: "1 month", status: "Active", payment: "Paid", total: "AED 2,200", totalNum: 2200, date: "2026-02-15", pickupDate: "2026-02-15", returnDate: "2026-03-15", pickupTime: "10:00 AM", delivery: "Self Pickup", notes: "" },
  { id: "CR-001235", car: "BMW X5 2024", carImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=100&h=60&fit=crop", customer: "Sarah Johnson", email: "sarah@example.com", phone: "+971 55 987 6543", period: "3 months", status: "Confirmed", payment: "Paid", total: "AED 19,380", totalNum: 19380, date: "2026-02-14", pickupDate: "2026-03-01", returnDate: "2026-06-01", pickupTime: "09:00 AM", delivery: "Doorstep", notes: "VIP customer" },
  { id: "CR-001236", car: "Hyundai Accent 2024", carImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=100&h=60&fit=crop", customer: "Omar Khaled", email: "omar@example.com", phone: "+971 52 456 7890", period: "1 month", status: "Pending", payment: "Pending", total: "AED 1,400", totalNum: 1400, date: "2026-02-13", pickupDate: "2026-02-20", returnDate: "2026-03-20", pickupTime: "11:00 AM", delivery: "Self Pickup", notes: "First-time customer" },
  { id: "CR-001237", car: "Kia Sportage 2024", carImage: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=100&h=60&fit=crop", customer: "Lisa Chen", email: "lisa@example.com", phone: "+971 54 321 0987", period: "6 months", status: "Completed", payment: "Paid", total: "AED 15,120", totalNum: 15120, date: "2026-01-20", pickupDate: "2025-09-20", returnDate: "2026-03-20", pickupTime: "02:00 PM", delivery: "Self Pickup", notes: "" },
  { id: "CR-001238", car: "Ford Mustang 2024", carImage: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=100&h=60&fit=crop", customer: "Mike Roberts", email: "mike@example.com", phone: "+971 56 654 3210", period: "Daily", status: "Cancelled", payment: "Refunded", total: "AED 500", totalNum: 500, date: "2026-02-10", pickupDate: "2026-02-10", returnDate: "2026-02-11", pickupTime: "08:00 AM", delivery: "Doorstep", notes: "Cancelled due to schedule change" },
  { id: "CR-001239", car: "Nissan Patrol 2024", carImage: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=100&h=60&fit=crop", customer: "Fatima Hassan", email: "fatima@example.com", phone: "+971 50 555 1234", period: "1 month", status: "Active", payment: "Paid", total: "AED 5,500", totalNum: 5500, date: "2026-03-01", pickupDate: "2026-03-01", returnDate: "2026-04-01", pickupTime: "10:00 AM", delivery: "Doorstep", notes: "Repeat customer" },
];

const statusColors: Record<string, string> = {
  Active: "bg-accent/10 text-accent",
  Confirmed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Pending: "bg-warning/10 text-warning",
  Completed: "bg-muted text-muted-foreground",
  Cancelled: "bg-destructive/10 text-destructive",
};

const statusActions: Record<string, string[]> = {
  Pending: ["Confirm", "Cancel"],
  Confirmed: ["Mark Active", "Cancel"],
  Active: ["Complete", "Extend", "Cancel"],
  Completed: [],
  Cancelled: [],
};

const Orders = () => {
  const isMobile = useIsMobile();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState(mockOrders);
  const [sortBy, setSortBy] = useState<"date" | "total">("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = orders
    .filter((o) => statusFilter === "All" || o.status === statusFilter)
    .filter((o) => `${o.id} ${o.car} ${o.customer}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      if (sortBy === "date") return dir * (new Date(a.date).getTime() - new Date(b.date).getTime());
      return dir * (a.totalNum - b.totalNum);
    });

  const toggleSort = (key: "date" | "total") => {
    if (sortBy === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortBy(key); setSortDir("desc"); }
  };

  const updateStatus = (id: string, newStatus: Order["status"]) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    if (selectedOrder?.id === id) setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
  };

  const statusCounts = {
    All: orders.length,
    Pending: orders.filter(o => o.status === "Pending").length,
    Confirmed: orders.filter(o => o.status === "Confirmed").length,
    Active: orders.filter(o => o.status === "Active").length,
    Completed: orders.filter(o => o.status === "Completed").length,
    Cancelled: orders.filter(o => o.status === "Cancelled").length,
  };

  return (
    <div className="p-4 md:p-6">
      <div className="mb-4 md:mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-foreground">Orders / Bookings</h1>
        <p className="text-sm text-muted-foreground">{orders.length} total bookings · {orders.filter(o => o.status === "Active").length} active</p>
      </div>

      {/* Status Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {(["All", "Pending", "Confirmed", "Active", "Completed", "Cancelled"] as const).map((s) => (
          <Button
            key={s}
            variant={statusFilter === s ? "default" : "outline"}
            size="sm"
            className={cn("shrink-0", statusFilter === s ? "bg-primary" : "")}
            onClick={() => setStatusFilter(s)}
          >
            {s}
            <span className="ml-1.5 text-xs opacity-70">({statusCounts[s]})</span>
          </Button>
        ))}
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by ID, car, or customer..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      {/* Mobile: Card Layout */}
      {isMobile ? (
        <div className="space-y-3">
          {filtered.map((o) => (
            <div key={o.id} className="border border-border rounded-lg p-3 bg-card cursor-pointer active:bg-muted/50" onClick={() => setSelectedOrder(o)}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-muted-foreground">{o.id}</span>
                <Badge className={cn("border-0 text-xs", statusColors[o.status])}>{o.status}</Badge>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <img src={o.carImage} alt="" className="w-12 h-8 object-cover rounded" />
                <div>
                  <p className="text-sm font-medium text-foreground">{o.car}</p>
                  <p className="text-xs text-muted-foreground">{o.customer}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{o.period} · {o.date}</span>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">{o.payment}</Badge>
                  <span className="font-semibold text-foreground">{o.total}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Car</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>
                  <button className="flex items-center gap-1" onClick={() => toggleSort("total")}>
                    Total <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <button className="flex items-center gap-1" onClick={() => toggleSort("date")}>
                    Date <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead className="w-16">View</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((o) => (
                <TableRow key={o.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedOrder(o)}>
                  <TableCell className="font-mono text-sm text-foreground">{o.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <img src={o.carImage} alt="" className="w-10 h-7 object-cover rounded" />
                      <span className="text-sm text-foreground">{o.car}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.customer}</TableCell>
                  <TableCell className="text-sm">{o.period}</TableCell>
                  <TableCell className="text-sm font-medium">{o.total}</TableCell>
                  <TableCell><Badge variant="secondary" className="text-xs">{o.payment}</Badge></TableCell>
                  <TableCell><Badge className={cn("border-0 text-xs", statusColors[o.status])}>{o.status}</Badge></TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
                  <TableCell><Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-3.5 w-3.5" /></Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              Booking {selectedOrder?.id}
              {selectedOrder && <Badge className={cn("border-0 text-xs", statusColors[selectedOrder.status])}>{selectedOrder.status}</Badge>}
            </DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 text-sm">
              {/* Car Info */}
              <div className="flex gap-3 bg-secondary/50 rounded-lg p-3">
                <img src={selectedOrder.carImage} alt="" className="w-16 h-11 object-cover rounded" />
                <div>
                  <p className="font-semibold text-foreground">{selectedOrder.car}</p>
                  <p className="text-xs text-muted-foreground">{selectedOrder.period} rental</p>
                </div>
              </div>

              {/* Customer */}
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground">Customer</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground"><Mail className="h-3.5 w-3.5" /> {selectedOrder.email}</div>
                  <div className="flex items-center gap-1.5 text-muted-foreground"><Phone className="h-3.5 w-3.5" /> {selectedOrder.phone}</div>
                </div>
              </div>

              {/* Schedule */}
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground">Schedule</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-card border border-border rounded-lg p-2.5">
                    <div className="text-xs text-muted-foreground mb-0.5">Pickup</div>
                    <div className="font-medium text-foreground text-xs">{selectedOrder.pickupDate}</div>
                    <div className="text-xs text-muted-foreground">{selectedOrder.pickupTime}</div>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-2.5">
                    <div className="text-xs text-muted-foreground mb-0.5">Return</div>
                    <div className="font-medium text-foreground text-xs">{selectedOrder.returnDate}</div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="flex justify-between items-center bg-secondary/50 rounded-lg p-3">
                <div>
                  <div className="text-xs text-muted-foreground">Total Amount</div>
                  <div className="font-bold text-foreground text-lg">{selectedOrder.total}</div>
                </div>
                <Badge variant="secondary">{selectedOrder.payment}</Badge>
              </div>

              {selectedOrder.notes && (
                <div className="bg-warning/5 border border-warning/20 rounded-lg p-3 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Note:</span> {selectedOrder.notes}
                </div>
              )}

              {/* Actions */}
              {statusActions[selectedOrder.status]?.length > 0 && (
                <div className="flex gap-2 pt-2">
                  {statusActions[selectedOrder.status].map((action) => {
                    const newStatus: Record<string, Order["status"]> = {
                      "Confirm": "Confirmed", "Mark Active": "Active", "Complete": "Completed",
                      "Extend": "Active", "Cancel": "Cancelled",
                    };
                    const isDestructive = action === "Cancel";
                    return (
                      <Button
                        key={action}
                        variant={isDestructive ? "destructive" : "default"}
                        size="sm"
                        className={!isDestructive ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}
                        onClick={() => updateStatus(selectedOrder.id, newStatus[action])}
                      >
                        {action}
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Orders;
