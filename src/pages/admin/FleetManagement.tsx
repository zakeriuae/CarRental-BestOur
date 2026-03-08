import { useState } from "react";
import { Plus, Search, Edit, Trash2, Calendar, Eye, X, Clock, Check } from "lucide-react";
import { cars as mockCars, Car } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// Mock availability data
const mockAvailability: Record<string, { date: string; status: "available" | "booked" | "maintenance" }[]> = {
  "1": [
    { date: "2026-03-08", status: "booked" },
    { date: "2026-03-09", status: "booked" },
    { date: "2026-03-10", status: "available" },
    { date: "2026-03-11", status: "available" },
    { date: "2026-03-12", status: "maintenance" },
    { date: "2026-03-13", status: "available" },
    { date: "2026-03-14", status: "available" },
  ],
};

const getNext14Days = () => {
  const days = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
};

const FleetManagement = () => {
  const [search, setSearch] = useState("");
  const [carList, setCarList] = useState(mockCars);
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [showAvailability, setShowAvailability] = useState<string | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    make: "", model: "", year: "2024", trim: "",
    priceMonthly: "", priceDaily: "", originalPriceMonthly: "", originalPriceDaily: "",
    seats: "5", transmission: "Automatic", fuel: "Petrol", bodyType: "Sedan", category: "Comfort+",
    image: "", highlights: "", features: "",
  });

  const filtered = carList
    .filter((c) => `${c.make} ${c.model} ${c.trim}`.toLowerCase().includes(search.toLowerCase()))
    .filter((c) => filterCategory === "all" || c.category === filterCategory)
    .filter((c) => filterStatus === "all" || (filterStatus === "available" ? c.available : !c.available));

  const resetForm = () => {
    setFormData({ make: "", model: "", year: "2024", trim: "", priceMonthly: "", priceDaily: "", originalPriceMonthly: "", originalPriceDaily: "", seats: "5", transmission: "Automatic", fuel: "Petrol", bodyType: "Sedan", category: "Comfort+", image: "", highlights: "", features: "" });
    setSelectedCar(null);
  };

  const openEditDialog = (car: Car) => {
    setSelectedCar(car);
    setFormData({
      make: car.make, model: car.model, year: String(car.year), trim: car.trim,
      priceMonthly: String(car.priceMonthly), priceDaily: String(car.priceDaily),
      originalPriceMonthly: car.originalPriceMonthly ? String(car.originalPriceMonthly) : "",
      originalPriceDaily: car.originalPriceDaily ? String(car.originalPriceDaily) : "",
      seats: String(car.seats), transmission: car.transmission, fuel: car.fuel,
      bodyType: car.bodyType, category: car.category, image: car.image,
      highlights: car.highlights.join(", "), features: car.features.join(", "),
    });
    setEditDialogOpen(true);
  };

  const handleSave = () => {
    const carData: Car = {
      id: selectedCar?.id || String(Date.now()),
      make: formData.make, model: formData.model, year: Number(formData.year), trim: formData.trim,
      priceMonthly: Number(formData.priceMonthly), priceDaily: Number(formData.priceDaily),
      originalPriceMonthly: formData.originalPriceMonthly ? Number(formData.originalPriceMonthly) : undefined,
      originalPriceDaily: formData.originalPriceDaily ? Number(formData.originalPriceDaily) : undefined,
      seats: Number(formData.seats), transmission: formData.transmission as Car["transmission"],
      fuel: formData.fuel as Car["fuel"], bodyType: formData.bodyType as Car["bodyType"],
      category: formData.category as Car["category"],
      image: formData.image || "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=250&fit=crop",
      highlights: formData.highlights.split(",").map(s => s.trim()).filter(Boolean),
      features: formData.features.split(",").map(s => s.trim()).filter(Boolean),
      available: true,
    };
    if (selectedCar) {
      setCarList((prev) => prev.map((c) => (c.id === selectedCar.id ? carData : c)));
    } else {
      setCarList((prev) => [...prev, carData]);
    }
    setEditDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    setCarList((prev) => prev.filter((c) => c.id !== id));
  };

  const toggleAvailability = (id: string) => {
    setCarList((prev) => prev.map((c) => c.id === id ? { ...c, available: !c.available } : c));
  };

  const days14 = getNext14Days();

  return (
    <div className="p-3 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-foreground">Fleet Management</h1>
          <p className="text-sm text-muted-foreground">{carList.length} vehicles · {carList.filter(c => c.available).length} available</p>
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-1.5 w-full sm:w-auto" onClick={() => { resetForm(); setEditDialogOpen(true); }}>
          <Plus className="h-4 w-4" /> Add Car
        </Button>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search cars..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Budget">Budget</SelectItem>
            <SelectItem value="Comfort+">Comfort+</SelectItem>
            <SelectItem value="Luxury">Luxury</SelectItem>
            <SelectItem value="Sports">Sports</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="unavailable">Unavailable</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="list">
        <TabsList className="mb-4">
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="availability">Availability Calendar</TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          <div className="border border-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Car</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Monthly</TableHead>
                  <TableHead>Daily</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-36">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((car) => (
                  <TableRow key={car.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img src={car.image} alt="" className="w-14 h-10 object-cover rounded" />
                        <div>
                          <div className="font-medium text-foreground text-sm">{car.make} {car.model}</div>
                          <div className="text-xs text-muted-foreground">{car.year} · {car.trim} · {car.seats} seats</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">{car.category}</Badge></TableCell>
                    <TableCell className="text-sm">
                      <div>AED {car.priceMonthly.toLocaleString()}</div>
                      {car.originalPriceMonthly && <div className="text-xs text-discount line-through">AED {car.originalPriceMonthly.toLocaleString()}</div>}
                    </TableCell>
                    <TableCell className="text-sm">
                      <div>AED {car.priceDaily}</div>
                      {car.originalPriceDaily && <div className="text-xs text-discount line-through">AED {car.originalPriceDaily}</div>}
                    </TableCell>
                    <TableCell>
                      <button onClick={() => toggleAvailability(car.id)}>
                        <Badge className={cn("border-0 cursor-pointer", car.available ? "bg-accent/10 text-accent" : "bg-destructive/10 text-destructive")}>
                          {car.available ? "Available" : "Unavailable"}
                        </Badge>
                      </button>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowAvailability(showAvailability === car.id ? null : car.id)} title="Schedule">
                          <Calendar className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEditDialog(car)} title="Edit">
                          <Edit className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(car.id)} title="Delete">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="availability">
          <div className="border border-border rounded-lg overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-medium text-muted-foreground sticky left-0 bg-background min-w-[180px]">Car</th>
                  {days14.map((d) => {
                    const day = new Date(d);
                    return (
                      <th key={d} className="p-2 text-center font-medium text-muted-foreground min-w-[60px]">
                        <div className="text-[10px]">{day.toLocaleDateString("en", { weekday: "short" })}</div>
                        <div className="text-xs">{day.getDate()}</div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {carList.map((car) => {
                  const avail = mockAvailability[car.id] || [];
                  return (
                    <tr key={car.id} className="border-b border-border last:border-0">
                      <td className="p-3 sticky left-0 bg-background">
                        <div className="font-medium text-foreground text-xs">{car.make} {car.model}</div>
                        <div className="text-[10px] text-muted-foreground">{car.year}</div>
                      </td>
                      {days14.map((d) => {
                        const slot = avail.find((a) => a.date === d);
                        const status = slot?.status || (car.available ? "available" : "maintenance");
                        return (
                          <td key={d} className="p-1 text-center">
                            <div className={cn(
                              "w-8 h-8 rounded-lg mx-auto flex items-center justify-center text-[10px] font-medium",
                              status === "available" && "bg-accent/10 text-accent",
                              status === "booked" && "bg-primary/10 text-primary",
                              status === "maintenance" && "bg-warning/10 text-warning"
                            )}>
                              {status === "available" ? <Check className="h-3 w-3" /> : status === "booked" ? "B" : "M"}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-accent/10" /> Available</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-primary/10" /> Booked</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-warning/10" /> Maintenance</div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Car Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedCar ? "Edit Car" : "Add New Car"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Make</label>
                <Input value={formData.make} onChange={(e) => setFormData({ ...formData, make: e.target.value })} placeholder="Toyota" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Model</label>
                <Input value={formData.model} onChange={(e) => setFormData({ ...formData, model: e.target.value })} placeholder="Camry" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Year</label>
                <Input type="number" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Trim</label>
                <Input value={formData.trim} onChange={(e) => setFormData({ ...formData, trim: e.target.value })} placeholder="SE" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Seats</label>
                <Input type="number" value={formData.seats} onChange={(e) => setFormData({ ...formData, seats: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Body Type</label>
                <Select value={formData.bodyType} onValueChange={(v) => setFormData({ ...formData, bodyType: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Sedan", "SUV", "Hatchback", "Coupe", "Sports"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Fuel</label>
                <Select value={formData.fuel} onValueChange={(v) => setFormData({ ...formData, fuel: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Petrol", "Diesel", "Electric", "Hybrid"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Transmission</label>
                <Select value={formData.transmission} onValueChange={(v) => setFormData({ ...formData, transmission: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Automatic">Automatic</SelectItem>
                    <SelectItem value="Manual">Manual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Category</label>
              <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Budget", "Comfort+", "Luxury", "Sports"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Monthly Price (AED)</label>
                <Input type="number" value={formData.priceMonthly} onChange={(e) => setFormData({ ...formData, priceMonthly: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Daily Price (AED)</label>
                <Input type="number" value={formData.priceDaily} onChange={(e) => setFormData({ ...formData, priceDaily: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Original Monthly (strike-through)</label>
                <Input type="number" value={formData.originalPriceMonthly} onChange={(e) => setFormData({ ...formData, originalPriceMonthly: e.target.value })} placeholder="Optional" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Original Daily (strike-through)</label>
                <Input type="number" value={formData.originalPriceDaily} onChange={(e) => setFormData({ ...formData, originalPriceDaily: e.target.value })} placeholder="Optional" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Image URL</label>
              <Input value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Highlights (comma-separated)</label>
              <Input value={formData.highlights} onChange={(e) => setFormData({ ...formData, highlights: e.target.value })} placeholder="Apple CarPlay, Cruise Control" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Features (comma-separated)</label>
              <Input value={formData.features} onChange={(e) => setFormData({ ...formData, features: e.target.value })} placeholder="Bluetooth, USB, Camera..." />
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1" onClick={() => setEditDialogOpen(false)}>Cancel</Button>
              <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleSave}>
                {selectedCar ? "Update Car" : "Add Car"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FleetManagement;
