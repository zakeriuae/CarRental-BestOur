import { Outlet, Link, useLocation } from "react-router-dom";
import { Car, Tag, ShoppingCart, Users, BarChart3, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const navItems = [
  { label: "Fleet", path: "/admin/fleet", icon: Car },
  { label: "Discounts", path: "/admin/discounts", icon: Tag },
  { label: "Orders", path: "/admin/orders", icon: ShoppingCart },
  { label: "Users", path: "/admin/users", icon: Users },
  { label: "Reports", path: "/admin/reports", icon: BarChart3 },
];

const AdminLayout = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className={cn(
        "bg-primary text-primary-foreground flex flex-col transition-all duration-300",
        collapsed ? "w-16" : "w-56"
      )}>
        <div className="flex items-center justify-between px-4 py-4 border-b border-primary-foreground/10">
          {!collapsed && <Link to="/admin" className="font-bold text-lg">Admin</Link>}
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10" onClick={() => setCollapsed(!collapsed)}>
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </Button>
        </div>
        <nav className="flex-1 py-2">
          {navItems.map((item) => {
            const active = location.pathname === item.path || (item.path === "/admin/fleet" && location.pathname === "/admin");
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors",
                  active ? "bg-accent text-accent-foreground" : "text-primary-foreground/70 hover:bg-primary-foreground/10"
                )}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
        <div className="px-4 py-3 border-t border-primary-foreground/10">
          <Link to="/" className={cn("text-xs text-primary-foreground/50 hover:text-primary-foreground", collapsed && "hidden")}>
            ← Back to App
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
