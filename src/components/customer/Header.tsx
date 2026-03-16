import { Menu, Calendar, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import ThemeToggle from "@/components/ThemeToggle";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
      <div className="flex items-center justify-between px-4 py-3 max-w-6xl mx-auto">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="BEST OUR" className="h-[46px] w-[52px] object-contain drop-shadow-md" />
          <div className="flex flex-col justify-center">
            <span className="text-xl md:text-2xl font-black tracking-wider text-[#27405E] drop-shadow-sm uppercase leading-none">BEST OUR</span>
            <span className="text-[11px] md:text-xs font-bold tracking-[0.2em] text-[#D1434D] uppercase mt-0.5">CAR RENTAL</span>
          </div>
        </Link>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <div className="hidden md:flex items-center gap-1">
            <Link to="/my-bookings">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Calendar className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/support">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <HelpCircle className="h-5 w-5" />
              </Button>
            </Link>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-primary text-primary-foreground border-none p-0">
              <nav className="flex flex-col gap-1 pt-12 px-4">
                <Link to="/" className="px-4 py-3 rounded-lg hover:bg-primary-foreground/10 font-medium">Home</Link>
                <Link to="/my-bookings" className="px-4 py-3 rounded-lg hover:bg-primary-foreground/10 font-medium">My Bookings</Link>
                <Link to="/support" className="px-4 py-3 rounded-lg hover:bg-primary-foreground/10 font-medium">Support & FAQ</Link>
                <div className="border-t border-primary-foreground/20 my-4" />
                <Link to="/admin" className="px-4 py-3 rounded-lg hover:bg-primary-foreground/10 font-medium text-accent">Admin Panel</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
