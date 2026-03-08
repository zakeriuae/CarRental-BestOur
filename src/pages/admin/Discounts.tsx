import { useState } from "react";
import { Plus, Edit, Trash2, Search, Copy, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface Discount {
  id: string;
  name: string;
  code: string;
  type: "Percentage" | "Fixed";
  value: number;
  status: "Active" | "Expired" | "Scheduled";
  expiry: string;
  usageCount: number;
  usageLimit: number;
  minRental: string;
  applicableTo: string;
  description: string;
}

const mockDiscounts: Discount[] = [
  { id: "1", name: "Ramadan Special", code: "RAMADAN30", type: "Percentage", value: 30, status: "Active", expiry: "2026-04-01", usageCount: 124, usageLimit: 500, minRental: "Monthly", applicableTo: "All cars", description: "30% off all monthly rentals during Ramadan" },
  { id: "2", name: "Weekend Warrior", code: "WEEKEND200", type: "Fixed", value: 200, status: "Active", expiry: "2026-03-15", usageCount: 45, usageLimit: 100, minRental: "Daily", applicableTo: "Budget, Comfort+", description: "AED 200 off daily rentals on weekends" },
  { id: "3", name: "New Year 2026", code: "NEW2026", type: "Percentage", value: 15, status: "Expired", expiry: "2026-01-31", usageCount: 89, usageLimit: 200, minRental: "Monthly", applicableTo: "All cars", description: "15% off for new year celebrations" },
  { id: "4", name: "Summer SUV Deal", code: "SUMMERSUV", type: "Percentage", value: 20, status: "Scheduled", expiry: "2026-09-30", usageCount: 0, usageLimit: 300, minRental: "Monthly", applicableTo: "SUV only", description: "20% off SUV monthly rentals during summer" },
];

const Discounts = () => {
  const [discounts, setDiscounts] = useState(mockDiscounts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState<Discount | null>(null);
  const [form, setForm] = useState({
    name: "", code: "", type: "Percentage" as "Percentage" | "Fixed", value: "",
    expiry: "", usageLimit: "100", minRental: "Monthly", applicableTo: "All cars", description: "",
  });

  const filtered = discounts
    .filter(d => statusFilter === "all" || d.status === statusFilter)
    .filter(d => `${d.name} ${d.code}`.toLowerCase().includes(search.toLowerCase()));

  const openNew = () => {
    setEditingDiscount(null);
    setForm({ name: "", code: "", type: "Percentage", value: "", expiry: "", usageLimit: "100", minRental: "Monthly", applicableTo: "All cars", description: "" });
    setDialogOpen(true);
  };

  const openEdit = (d: Discount) => {
    setEditingDiscount(d);
    setForm({ name: d.name, code: d.code, type: d.type, value: String(d.value), expiry: d.expiry, usageLimit: String(d.usageLimit), minRental: d.minRental, applicableTo: d.applicableTo, description: d.description });
    setDialogOpen(true);
  };

  const handleSave = () => {
    const data: Discount = {
      id: editingDiscount?.id || String(Date.now()),
      name: form.name, code: form.code.toUpperCase(), type: form.type, value: Number(form.value),
      status: "Active", expiry: form.expiry, usageCount: editingDiscount?.usageCount || 0,
      usageLimit: Number(form.usageLimit), minRental: form.minRental, applicableTo: form.applicableTo,
      description: form.description,
    };
    if (editingDiscount) {
      setDiscounts(prev => prev.map(d => d.id === editingDiscount.id ? data : d));
    } else {
      setDiscounts(prev => [...prev, data]);
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setDiscounts(prev => prev.filter(d => d.id !== id));
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({ title: "Copied!", description: `${code} copied to clipboard` });
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Discounts & Promotions</h1>
          <p className="text-sm text-muted-foreground">{discounts.length} campaigns · {discounts.filter(d => d.status === "Active").length} active</p>
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-1.5" onClick={openNew}>
          <Plus className="h-4 w-4" /> New Campaign
        </Button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search campaigns..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Scheduled">Scheduled</SelectItem>
            <SelectItem value="Expired">Expired</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Usage</TableHead>
              <TableHead>Expiry</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-20">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((d) => (
              <TableRow key={d.id}>
                <TableCell>
                  <div className="font-medium text-foreground text-sm">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.applicableTo} · {d.minRental}</div>
                </TableCell>
                <TableCell>
                  <button onClick={() => copyCode(d.code)} className="flex items-center gap-1.5 font-mono text-sm text-accent hover:underline">
                    {d.code} <Copy className="h-3 w-3" />
                  </button>
                </TableCell>
                <TableCell><Badge variant="secondary">{d.type}</Badge></TableCell>
                <TableCell className="text-sm font-medium">{d.type === "Percentage" ? `${d.value}%` : `AED ${d.value}`}</TableCell>
                <TableCell>
                  <div className="text-sm">{d.usageCount}/{d.usageLimit}</div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden mt-1 w-16">
                    <div className="h-full bg-accent rounded-full" style={{ width: `${(d.usageCount / d.usageLimit) * 100}%` }} />
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{d.expiry}</TableCell>
                <TableCell>
                  <Badge className={cn("border-0 text-xs",
                    d.status === "Active" ? "bg-accent/10 text-accent" :
                    d.status === "Scheduled" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                    "bg-muted text-muted-foreground"
                  )}>{d.status}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(d)}><Edit className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(d.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingDiscount ? "Edit Campaign" : "New Campaign"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Campaign Name</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Summer Sale" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Promo Code</label>
                <Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="SUMMER20" className="uppercase" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Expiry Date</label>
                <Input type="date" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Type</label>
                <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as any })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Percentage">Percentage</SelectItem>
                    <SelectItem value="Fixed">Fixed Amount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">{form.type === "Percentage" ? "Discount %" : "Amount (AED)"}</label>
                <Input type="number" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Usage Limit</label>
                <Input type="number" value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Min. Rental Plan</label>
                <Select value={form.minRental} onValueChange={(v) => setForm({ ...form, minRental: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Daily">Daily</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Any">Any</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Applicable To</label>
                <Select value={form.applicableTo} onValueChange={(v) => setForm({ ...form, applicableTo: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All cars">All Cars</SelectItem>
                    <SelectItem value="Budget">Budget Only</SelectItem>
                    <SelectItem value="Comfort+">Comfort+ Only</SelectItem>
                    <SelectItem value="Luxury">Luxury Only</SelectItem>
                    <SelectItem value="SUV only">SUV Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Description</label>
              <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Brief campaign description" />
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" className="flex-1" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleSave}>
                {editingDiscount ? "Update" : "Create"} Campaign
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Discounts;
