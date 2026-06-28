import React from "react";
import { Link } from "wouter";

export default function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = ["Menu", "Gallery", "Hours", "Contact"];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/">
          <span className={`text-xl font-serif font-bold cursor-pointer transition-colors ${scrolled ? "text-secondary" : "text-white"}`}>
            Sri Nithya Tiffins
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className={`text-sm font-medium transition-colors hover:text-primary ${scrolled ? "text-foreground/80" : "text-white/90"}`}>
              {l}
            </a>
          ))}
          <a href="#preorder" className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold shadow hover:bg-primary/90 transition-all">
            Pre-Order Pickup
          </a>
        </nav>
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <div className={`w-6 h-0.5 mb-1.5 transition-colors ${scrolled ? "bg-foreground" : "bg-white"}`} />
          <div className={`w-6 h-0.5 mb-1.5 transition-colors ${scrolled ? "bg-foreground" : "bg-white"}`} />
          <div className={`w-6 h-0.5 transition-colors ${scrolled ? "bg-foreground" : "bg-white"}`} />
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="block text-sm font-medium text-foreground/80" onClick={() => setMenuOpen(false)}>
              {l}
            </a>
          ))}
          <a href="#preorder" className="block bg-primary text-white text-center px-5 py-2 rounded-full text-sm font-semibold" onClick={() => setMenuOpen(false)}>
            Pre-Order Pickup
          </a>
        </div>
      )}
    </header>
  );
}
