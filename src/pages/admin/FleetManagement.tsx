import { useState } from "react";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { cars } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const FleetManagement = () => {
  const [search, setSearch] = useState("");
  const filtered = cars.filter((c) =>
    `${c.make} ${c.model}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Fleet Management</h1>
          <p className="text-sm text-muted-foreground">{cars.length} vehicles</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-1.5">
              <Plus className="h-4 w-4" /> Add Car
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Car</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 pt-2">
              <Input placeholder="Make (e.g. Toyota)" />
              <Input placeholder="Model (e.g. Camry)" />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Year" type="number" />
                <Input placeholder="Trim" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="Monthly Price (AED)" type="number" />
                <Input placeholder="Daily Price (AED)" type="number" />
              </div>
              <Button className="w-full bg-accent text-accent-foreground">Save Car</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search cars..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 max-w-sm" />
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Car</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Monthly</TableHead>
              <TableHead>Daily</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-20">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((car) => (
              <TableRow key={car.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={car.image} alt="" className="w-12 h-8 object-cover rounded" />
                    <div>
                      <div className="font-medium text-foreground text-sm">{car.make} {car.model}</div>
                      <div className="text-xs text-muted-foreground">{car.year} · {car.trim}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell><Badge variant="secondary">{car.category}</Badge></TableCell>
                <TableCell className="text-sm">AED {car.priceMonthly.toLocaleString()}</TableCell>
                <TableCell className="text-sm">AED {car.priceDaily}</TableCell>
                <TableCell><Badge className="bg-accent/10 text-accent border-0">Available</Badge></TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default FleetManagement;
