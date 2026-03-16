import { Home, MessageCircle, CalendarDays, HelpCircle, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", path: "/", isWhatsApp: false },
  { icon: CalendarDays, label: "Bookings", path: "/my-bookings", isWhatsApp: false },
  { icon: MessageCircle, label: "WhatsApp", path: "https://wa.me/+971567678867", isWhatsApp: true },
  { icon: HelpCircle, label: "Support", path: "/support", isWhatsApp: false },
  { icon: User, label: "Profile", path: "/profile", isWhatsApp: false },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-xl border-t border-border/50 md:hidden">
      <div className="flex items-center justify-around py-2 pb-[env(safe-area-inset-bottom)]">
        {navItems.map((item) => {
          const isActive = !item.isWhatsApp && (
            location.pathname === item.path ||
            (item.path === "/" && location.pathname === "/")
          );

          if (item.isWhatsApp) {
            return (
              <a
                key={item.label}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors min-w-[60px] -mt-5"
              >
                <div className="bg-[#25D366] rounded-full p-2.5 shadow-lg">
                  <item.icon className="h-5 w-5 text-white" />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground">
                  {item.label}
                </span>
              </a>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors min-w-[60px]",
                isActive
                  ? "text-accent"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
