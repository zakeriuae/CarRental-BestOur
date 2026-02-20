import { Search, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { useState } from "react";

const mockUsers = [
  { id: "1", name: "Ahmed Al-Rashid", email: "ahmed@example.com", phone: "+971 50 123 4567", verified: true, rentals: 5, status: "Active" },
  { id: "2", name: "Sarah Johnson", email: "sarah@example.com", phone: "+971 55 987 6543", verified: true, rentals: 3, status: "Active" },
  { id: "3", name: "Omar Khaled", email: "omar@example.com", phone: "+971 52 456 7890", verified: false, rentals: 1, status: "Pending" },
  { id: "4", name: "Lisa Chen", email: "lisa@example.com", phone: "+971 54 321 0987", verified: true, rentals: 8, status: "Active" },
  { id: "5", name: "Mike Roberts", email: "mike@example.com", phone: "+971 56 654 3210", verified: true, rentals: 2, status: "Flagged" },
];

const Users = () => {
  const [search, setSearch] = useState("");
  const filtered = mockUsers.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Users Management</h1>
        <p className="text-sm text-muted-foreground">{mockUsers.length} registered users</p>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 max-w-sm" />
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Verified</TableHead>
              <TableHead>Rentals</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-16">View</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="font-medium text-foreground">{u.name}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{u.phone}</TableCell>
                <TableCell>{u.verified ? <Badge className="bg-accent/10 text-accent border-0 text-xs">Yes</Badge> : <Badge variant="secondary" className="text-xs">No</Badge>}</TableCell>
                <TableCell className="text-sm">{u.rentals}</TableCell>
                <TableCell>
                  <Badge className={u.status === "Flagged" ? "bg-destructive/10 text-destructive border-0 text-xs" : u.status === "Pending" ? "bg-warning/10 text-warning border-0 text-xs" : "bg-accent/10 text-accent border-0 text-xs"}>
                    {u.status}
                  </Badge>
                </TableCell>
                <TableCell><Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-3.5 w-3.5" /></Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Users;
