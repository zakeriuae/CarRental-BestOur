import { Outlet, Link, useLocation } from "react-router-dom";
import { Car, Tag, ShoppingCart, Users, BarChart3, ChevronLeft, Menu, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "next-themes";

const navItems = [
  { label: "Fleet", path: "/admin/fleet", icon: Car },
  { label: "Discounts", path: "/admin/discounts", icon: Tag },
  { label: "Orders", path: "/admin/orders", icon: ShoppingCart },
  { label: "Users", path: "/admin/users", icon: Users },
  { label: "Reports", path: "/admin/reports", icon: BarChart3 },
];

const SidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => {
  const location = useLocation();
  return (
    <>
      <nav className="flex-1 py-2">
        {navItems.map((item) => {
          const active = location.pathname === item.path || (item.path === "/admin/fleet" && location.pathname === "/admin");
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors",
                active ? "bg-accent text-accent-foreground" : "text-primary-foreground/70 hover:bg-primary-foreground/10"
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-4 py-3 border-t border-primary-foreground/10">
        <Link to="/" onClick={onNavigate} className="text-xs text-primary-foreground/50 hover:text-primary-foreground">
          ← Back to App
        </Link>
      </div>
    </>
  );
};

const AdminLayout = () => {
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const ThemeButton = ({ className = "" }: { className?: string }) => (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={cn("text-primary-foreground hover:bg-primary-foreground/10", className)}
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );

  if (isMobile) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-primary text-primary-foreground flex items-center justify-between px-4 py-3">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 bg-primary text-primary-foreground border-none p-0">
              <div className="px-4 py-4 border-b border-primary-foreground/10">
                <span className="font-bold text-lg">Admin</span>
              </div>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>
          <span className="font-bold text-lg">Admin Panel</span>
          <ThemeButton />
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    );
  }

  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-background">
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
        <div className="px-4 py-3 border-t border-primary-foreground/10 flex items-center justify-between">
          <Link to="/" className={cn("text-xs text-primary-foreground/50 hover:text-primary-foreground", collapsed && "hidden")}>
            ← Back to App
          </Link>
          <ThemeButton />
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
