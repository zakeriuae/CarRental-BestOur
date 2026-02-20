import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

const mockDiscounts = [
  { id: "1", name: "Ramadan Special", type: "Percentage", value: "30%", status: "Active", expiry: "2026-04-01", usage: "124/500" },
  { id: "2", name: "Weekend Warrior", type: "Fixed", value: "AED 200", status: "Active", expiry: "2026-03-15", usage: "45/100" },
  { id: "3", name: "NEW2026", type: "Percentage", value: "15%", status: "Expired", expiry: "2026-01-31", usage: "89/200" },
];

const Discounts = () => {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Discounts & Promotions</h1>
          <p className="text-sm text-muted-foreground">Manage campaigns and coupon codes</p>
        </div>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-1.5">
          <Plus className="h-4 w-4" /> New Campaign
        </Button>
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Usage</TableHead>
              <TableHead>Expiry</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-20">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockDiscounts.map((d) => (
              <TableRow key={d.id}>
                <TableCell className="font-medium text-foreground">{d.name}</TableCell>
                <TableCell><Badge variant="secondary">{d.type}</Badge></TableCell>
                <TableCell className="text-sm">{d.value}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{d.usage}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{d.expiry}</TableCell>
                <TableCell>
                  <Badge className={d.status === "Active" ? "bg-accent/10 text-accent border-0" : "bg-muted text-muted-foreground border-0"}>
                    {d.status}
                  </Badge>
                </TableCell>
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

export default Discounts;
