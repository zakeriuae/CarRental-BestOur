import { useState } from "react";
import { Search, Eye, Mail, Phone, Calendar, Shield, AlertTriangle, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  emiratesId: string;
  verified: boolean;
  rentals: number;
  totalSpent: number;
  status: "Active" | "Pending" | "Flagged" | "Blocked";
  joinDate: string;
  lastRental: string;
  notes: string;
  history: { car: string; period: string; total: string; status: string; date: string }[];
}

const mockUsers: UserData[] = [
  { id: "1", name: "Ahmed Al-Rashid", email: "ahmed@example.com", phone: "+971 50 123 4567", emiratesId: "784-****-*****1", verified: true, rentals: 5, totalSpent: 18700, status: "Active", joinDate: "2025-06-15", lastRental: "2026-02-15", notes: "VIP customer, always on time", history: [
    { car: "Toyota Camry 2024", period: "1 month", total: "AED 2,200", status: "Active", date: "2026-02-15" },
    { car: "Kia Sportage 2024", period: "3 months", total: "AED 8,400", status: "Completed", date: "2025-11-01" },
  ] },
  { id: "2", name: "Sarah Johnson", email: "sarah@example.com", phone: "+971 55 987 6543", emiratesId: "784-****-*****2", verified: true, rentals: 3, totalSpent: 25580, status: "Active", joinDate: "2025-08-20", lastRental: "2026-02-14", notes: "", history: [
    { car: "BMW X5 2024", period: "3 months", total: "AED 19,380", status: "Confirmed", date: "2026-02-14" },
  ] },
  { id: "3", name: "Omar Khaled", email: "omar@example.com", phone: "+971 52 456 7890", emiratesId: "784-****-*****3", verified: false, rentals: 1, totalSpent: 1400, status: "Pending", joinDate: "2026-02-10", lastRental: "2026-02-13", notes: "First-time customer, pending verification", history: [
    { car: "Hyundai Accent 2024", period: "1 month", total: "AED 1,400", status: "Pending", date: "2026-02-13" },
  ] },
  { id: "4", name: "Lisa Chen", email: "lisa@example.com", phone: "+971 54 321 0987", emiratesId: "784-****-*****4", verified: true, rentals: 8, totalSpent: 42300, status: "Active", joinDate: "2025-03-10", lastRental: "2026-01-20", notes: "Loyal customer, prefers SUVs", history: [
    { car: "Kia Sportage 2024", period: "6 months", total: "AED 15,120", status: "Completed", date: "2026-01-20" },
    { car: "BMW X5 2024", period: "3 months", total: "AED 19,380", status: "Completed", date: "2025-08-15" },
  ] },
  { id: "5", name: "Mike Roberts", email: "mike@example.com", phone: "+971 56 654 3210", emiratesId: "784-****-*****5", verified: true, rentals: 2, totalSpent: 1500, status: "Flagged", joinDate: "2025-12-01", lastRental: "2026-02-10", notes: "Cancelled last booking, late return on previous", history: [
    { car: "Ford Mustang 2024", period: "Daily", total: "AED 500", status: "Cancelled", date: "2026-02-10" },
    { car: "Toyota Yaris 2024", period: "Monthly", total: "AED 1,200", status: "Completed", date: "2025-12-15" },
  ] },
];

const Users = () => {
  const isMobile = useIsMobile();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [users, setUsers] = useState(mockUsers);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);

  const filtered = users
    .filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
    .filter(u => statusFilter === "all" || u.status === statusFilter);

  const updateUserStatus = (id: string, status: UserData["status"]) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u));
    if (selectedUser?.id === id) setSelectedUser(prev => prev ? { ...prev, status } : null);
  };

  return (
    <div className="p-4 md:p-6">
      <div className="mb-4 md:mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-foreground">Users Management</h1>
        <p className="text-sm text-muted-foreground">{users.length} registered users · {users.filter(u => u.verified).length} verified</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Flagged">Flagged</SelectItem>
            <SelectItem value="Blocked">Blocked</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Mobile: Card Layout */}
      {isMobile ? (
        <div className="space-y-3">
          {filtered.map((u) => (
            <div key={u.id} className="border border-border rounded-lg p-3 bg-card cursor-pointer active:bg-muted/50" onClick={() => setSelectedUser(u)}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-medium text-sm text-foreground">{u.name}</span>
                <Badge className={cn("border-0 text-xs",
                  u.status === "Active" ? "bg-accent/10 text-accent" :
                  u.status === "Pending" ? "bg-warning/10 text-warning" :
                  u.status === "Flagged" ? "bg-destructive/10 text-destructive" :
                  "bg-muted text-muted-foreground"
                )}>{u.status}</Badge>
              </div>
              <div className="text-xs text-muted-foreground mb-2">{u.email}</div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  {u.verified
                    ? <Badge className="bg-accent/10 text-accent border-0 text-[10px] gap-1"><Shield className="h-3 w-3" />Verified</Badge>
                    : <Badge variant="secondary" className="text-[10px]">Unverified</Badge>
                  }
                  <span className="text-muted-foreground">{u.rentals} rentals</span>
                </div>
                <span className="font-semibold text-foreground">AED {u.totalSpent.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Verified</TableHead>
                <TableHead>Rentals</TableHead>
                <TableHead>Total Spent</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="w-20">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((u) => (
                <TableRow key={u.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedUser(u)}>
                  <TableCell className="font-medium text-foreground">{u.name}</TableCell>
                  <TableCell>
                    <div className="text-xs text-muted-foreground">{u.email}</div>
                    <div className="text-xs text-muted-foreground">{u.phone}</div>
                  </TableCell>
                  <TableCell>
                    {u.verified
                      ? <Badge className="bg-accent/10 text-accent border-0 text-xs gap-1"><Shield className="h-3 w-3" />Verified</Badge>
                      : <Badge variant="secondary" className="text-xs">Pending</Badge>
                    }
                  </TableCell>
                  <TableCell className="text-sm">{u.rentals}</TableCell>
                  <TableCell className="text-sm font-medium">AED {u.totalSpent.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={cn("border-0 text-xs",
                      u.status === "Active" ? "bg-accent/10 text-accent" :
                      u.status === "Pending" ? "bg-warning/10 text-warning" :
                      u.status === "Flagged" ? "bg-destructive/10 text-destructive" :
                      "bg-muted text-muted-foreground"
                    )}>{u.status}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{u.joinDate}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedUser(u); }}>View Profile</DropdownMenuItem>
                        {u.verified ? null : <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setUsers(prev => prev.map(x => x.id === u.id ? { ...x, verified: true } : x)); }}>Verify</DropdownMenuItem>}
                        {u.status !== "Blocked" && <DropdownMenuItem onClick={(e) => { e.stopPropagation(); updateUserStatus(u.id, "Blocked"); }} className="text-destructive">Block User</DropdownMenuItem>}
                        {u.status === "Blocked" && <DropdownMenuItem onClick={(e) => { e.stopPropagation(); updateUserStatus(u.id, "Active"); }}>Unblock User</DropdownMenuItem>}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* User Detail Dialog */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedUser?.name}
              {selectedUser && <Badge className={cn("border-0 text-xs",
                selectedUser.status === "Active" ? "bg-accent/10 text-accent" :
                selectedUser.status === "Flagged" ? "bg-destructive/10 text-destructive" :
                "bg-muted text-muted-foreground"
              )}>{selectedUser.status}</Badge>}
            </DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4 text-sm">
              {/* Contact */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-secondary/50 rounded-lg p-3">
                  <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1"><Mail className="h-3 w-3" /> Email</div>
                  <div className="font-medium text-foreground text-xs">{selectedUser.email}</div>
                </div>
                <div className="bg-secondary/50 rounded-lg p-3">
                  <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1"><Phone className="h-3 w-3" /> Phone</div>
                  <div className="font-medium text-foreground text-xs">{selectedUser.phone}</div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-card border border-border rounded-lg p-3 text-center">
                  <div className="text-lg font-bold text-foreground">{selectedUser.rentals}</div>
                  <div className="text-[10px] text-muted-foreground">Rentals</div>
                </div>
                <div className="bg-card border border-border rounded-lg p-3 text-center">
                  <div className="text-lg font-bold text-foreground">AED {selectedUser.totalSpent.toLocaleString()}</div>
                  <div className="text-[10px] text-muted-foreground">Total Spent</div>
                </div>
                <div className="bg-card border border-border rounded-lg p-3 text-center">
                  <div className="text-lg font-bold text-foreground">{selectedUser.verified ? "✓" : "✗"}</div>
                  <div className="text-[10px] text-muted-foreground">{selectedUser.verified ? "Verified" : "Unverified"}</div>
                </div>
              </div>

              {/* Notes */}
              {selectedUser.notes && (
                <div className="bg-warning/5 border border-warning/20 rounded-lg p-3 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Notes:</span> {selectedUser.notes}
                </div>
              )}

              {/* Rental History */}
              <div>
                <h4 className="font-semibold text-foreground mb-2">Rental History</h4>
                <div className="space-y-2">
                  {selectedUser.history.map((h, i) => (
                    <div key={i} className="flex items-center justify-between bg-card border border-border rounded-lg p-3">
                      <div>
                        <div className="font-medium text-foreground text-xs">{h.car}</div>
                        <div className="text-[10px] text-muted-foreground">{h.period} · {h.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-foreground text-xs">{h.total}</div>
                        <Badge className={cn("border-0 text-[10px]",
                          h.status === "Active" || h.status === "Confirmed" ? "bg-accent/10 text-accent" :
                          h.status === "Completed" ? "bg-muted text-muted-foreground" :
                          h.status === "Cancelled" ? "bg-destructive/10 text-destructive" :
                          "bg-warning/10 text-warning"
                        )}>{h.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                {!selectedUser.verified && (
                  <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => {
                    setUsers(prev => prev.map(u => u.id === selectedUser.id ? { ...u, verified: true } : u));
                    setSelectedUser(prev => prev ? { ...prev, verified: true } : null);
                  }}>Verify User</Button>
                )}
                {selectedUser.status !== "Blocked" ? (
                  <Button size="sm" variant="destructive" onClick={() => updateUserStatus(selectedUser.id, "Blocked")}>Block User</Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => updateUserStatus(selectedUser.id, "Active")}>Unblock User</Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Users;
