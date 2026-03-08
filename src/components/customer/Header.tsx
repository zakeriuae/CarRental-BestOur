import { Menu, Search, User } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
      <div className="flex items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold tracking-tight">
          CarRental
        </Link>

        <div className="flex items-center gap-1">
          <div className="hidden md:flex items-center gap-1">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary/80">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary/80">
              <User className="h-5 w-5" />
            </Button>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary/80">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-primary text-primary-foreground border-none p-0">
              <nav className="flex flex-col gap-1 pt-12 px-4">
                <Link to="/" className="px-4 py-3 rounded-lg hover:bg-accent/20 font-medium">Home</Link>
                <Link to="/support" className="px-4 py-3 rounded-lg hover:bg-accent/20 font-medium">Support & FAQ</Link>
                <Link to="/booking" className="px-4 py-3 rounded-lg hover:bg-accent/20 font-medium">My Bookings</Link>
                <div className="border-t border-primary-foreground/20 my-4" />
                <Link to="/admin" className="px-4 py-3 rounded-lg hover:bg-accent/20 font-medium text-accent">Admin Panel</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
