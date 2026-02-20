import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const mockOrders = [
  { id: "CR-001234", car: "Toyota Camry 2024", customer: "Ahmed Al-Rashid", period: "1 month", status: "Active", payment: "Paid", total: "AED 2,200", date: "2026-02-15" },
  { id: "CR-001235", car: "BMW X5 2024", customer: "Sarah Johnson", period: "3 months", status: "Confirmed", payment: "Paid", total: "AED 19,380", date: "2026-02-14" },
  { id: "CR-001236", car: "Hyundai Accent 2024", customer: "Omar Khaled", period: "1 month", status: "Pending", payment: "Pending", total: "AED 1,400", date: "2026-02-13" },
  { id: "CR-001237", car: "Kia Sportage 2024", customer: "Lisa Chen", period: "6 months", status: "Completed", payment: "Paid", total: "AED 15,120", date: "2026-01-20" },
  { id: "CR-001238", car: "Ford Mustang 2024", customer: "Mike Roberts", period: "Daily", status: "Cancelled", payment: "Refunded", total: "AED 500", date: "2026-02-10" },
];

const statusColors: Record<string, string> = {
  Active: "bg-accent/10 text-accent",
  Confirmed: "bg-blue-50 text-blue-600",
  Pending: "bg-warning/10 text-warning",
  Completed: "bg-muted text-muted-foreground",
  Cancelled: "bg-destructive/10 text-destructive",
};

const Orders = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Orders / Bookings</h1>
        <p className="text-sm text-muted-foreground">{mockOrders.length} bookings</p>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {["All", "Pending", "Confirmed", "Active", "Completed", "Cancelled"].map((s) => (
          <Button key={s} variant={s === "All" ? "default" : "outline"} size="sm" className={s === "All" ? "bg-primary" : ""}>
            {s}
          </Button>
        ))}
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booking ID</TableHead>
              <TableHead>Car</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-16">View</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockOrders.map((o) => (
              <TableRow key={o.id}>
                <TableCell className="font-mono text-sm text-foreground">{o.id}</TableCell>
                <TableCell className="text-sm text-foreground">{o.car}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{o.customer}</TableCell>
                <TableCell className="text-sm">{o.period}</TableCell>
                <TableCell className="text-sm font-medium">{o.total}</TableCell>
                <TableCell><Badge variant="secondary" className="text-xs">{o.payment}</Badge></TableCell>
                <TableCell><Badge className={cn("border-0 text-xs", statusColors[o.status])}>{o.status}</Badge></TableCell>
                <TableCell><Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-3.5 w-3.5" /></Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Orders;
