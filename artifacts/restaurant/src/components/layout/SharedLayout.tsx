import React from "react";
import { Link } from "wouter";
import { useLocation } from "wouter";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isAdmin = location.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <span className={`text-2xl font-serif font-bold ${isScrolled ? "text-primary" : "text-white"}`}>
              Pancha Kattu Dosa
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {['About', 'Menu', 'Gallery', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isScrolled ? "text-foreground/80" : "text-white/90"
              }`}
            >
              {item}
            </a>
          ))}
          <a 
            href="https://wa.me/919704547536?text=Hi!%20I%20would%20like%20to%20order%20from%20Pancha%20Kattu%20Dosa"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg"
          >
            Order on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const [location] = useLocation();
  if (location.startsWith("/admin")) return null;

  return (
    <footer className="bg-secondary text-secondary-foreground py-12 border-t border-secondary-foreground/10">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-serif font-bold text-accent mb-4">Pancha Kattu Dosa</h3>
          <p className="text-secondary-foreground/80 max-w-sm">
            Hyderabad's go-to destination for authentic South Indian dosas — crispy, golden, and made with time-honored recipes.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-4">Visit Us</h4>
          <p className="text-secondary-foreground/80">Plot no 58, 59, Guttala Begumpet</p>
          <p className="text-secondary-foreground/80">Kavuri Hills, Jubilee Hills</p>
          <p className="text-secondary-foreground/80">Hyderabad, Telangana 500081</p>
          <p className="text-secondary-foreground/80 mt-2">Phone: +91 97045 47536</p>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-4">Hours</h4>
          <p className="text-secondary-foreground/80">Mon-Fri: 6:00 AM - 12:00 PM</p>
          <p className="text-secondary-foreground/80 ml-16">5:00 PM - 11:00 PM</p>
          <p className="text-secondary-foreground/80 mt-2">Sat-Sun: 6:00 AM - 12:00 PM</p>
          <p className="text-secondary-foreground/80 ml-16">4:00 PM - 11:00 PM</p>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 mt-12 pt-8 border-t border-secondary-foreground/10 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm text-secondary-foreground/60">
          © {new Date().getFullYear()} Pancha Kattu Dosa. All rights reserved.
        </p>
        <Link href="/admin" className="text-sm text-secondary-foreground/60 hover:text-accent transition-colors mt-4 md:mt-0">
          Admin Login
        </Link>
      </div>
    </footer>
  );
}
