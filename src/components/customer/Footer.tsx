import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="hidden md:block bg-card border-t border-border mt-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block mt-2">
              <img src="/logo.png" alt="BEST OUR CAR RENTAL" className="h-28 md:h-36 w-auto object-contain drop-shadow-sm" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium car rental experience. Monthly & daily plans with flexible options for every need.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/bestouruae/" },
                { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61580271518949" },
                { Icon: Twitter, href: "#" },
                { Icon: Youtube, href: "#" }
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Quick Links</h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { label: "Home", path: "/" },
                { label: "My Bookings", path: "/my-bookings" },
                { label: "Support & FAQ", path: "/support" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Categories</h4>
            <nav className="flex flex-col gap-2.5">
              {["SUV", "Comfort+", "Budget", "Sports", "Luxury"].map((cat) => (
                <span key={cat} className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  {cat}
                </span>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Contact Us</h4>
            <div className="flex flex-col gap-3">
              {[
                { icon: Phone, text: "+971 56 767 8867" },
                { icon: Mail, text: "info@bestourcar.ae" },
                { icon: MapPin, text: "Al Mamzar - 44th St - Dubai" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Icon className="h-4 w-4 text-accent shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-10 pt-6 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Best Our Car Rental L.L.C. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
