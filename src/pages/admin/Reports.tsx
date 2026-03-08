import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const revenueData = [
  { month: "Sep", revenue: 85000 },
  { month: "Oct", revenue: 102000 },
  { month: "Nov", revenue: 98000 },
  { month: "Dec", revenue: 130000 },
  { month: "Jan", revenue: 115000 },
  { month: "Feb", revenue: 125000 },
];

const topCars = [
  { name: "Toyota Camry", bookings: 45 },
  { name: "Kia Sportage", bookings: 38 },
  { name: "Hyundai Accent", bookings: 32 },
  { name: "BMW X5", bookings: 22 },
  { name: "Mercedes C-Class", bookings: 18 },
];

const utilizationData = [
  { name: "Rented", value: 65 },
  { name: "Available", value: 25 },
  { name: "Maintenance", value: 10 },
];

const COLORS = ["hsl(252, 60%, 56%)", "hsl(220, 80%, 56%)", "hsl(240, 14%, 80%)"];

const Reports = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Reports Dashboard</h1>
        <p className="text-sm text-muted-foreground">Revenue, utilization & performance</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-foreground">AED 655,000</p><p className="text-xs text-accent">+12% vs last period</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Active Bookings</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-foreground">47</p><p className="text-xs text-muted-foreground">8 pending</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Fleet Utilization</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-foreground">65%</p><p className="text-xs text-accent">+5% this month</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Discount Savings</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-foreground">AED 42,300</p><p className="text-xs text-muted-foreground">258 uses</p></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader><CardTitle className="text-base">Monthly Revenue (AED)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(170, 15%, 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v: number) => `AED ${v.toLocaleString()}`} />
                <Bar dataKey="revenue" fill="hsl(152, 60%, 42%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Utilization Pie */}
        <Card>
          <CardHeader><CardTitle className="text-base">Fleet Utilization</CardTitle></CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={utilizationData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}%`}>
                  {utilizationData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Cars */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Most Booked Cars</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topCars.map((car, i) => (
                <div key={car.name} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground w-5">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-foreground">{car.name}</span>
                      <span className="text-sm text-muted-foreground">{car.bookings} bookings</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-accent rounded-full" style={{ width: `${(car.bookings / 45) * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
