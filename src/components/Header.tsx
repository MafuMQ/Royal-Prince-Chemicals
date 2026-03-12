import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { WHATSAPP_ORDER } from "@/data/products";

const navLinks = [
  { label: "Car Care", href: "#car-care" },
  { label: "Household", href: "#household" },
  { label: "Maintenance", href: "#maintenance" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm shadow-card">
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="font-bold text-lg tracking-tight text-foreground">
          Royal Prince<span className="text-primary"> Chemicals</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-lg text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_ORDER}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-medium text-sm transition-colors hover:bg-primary/90 active:scale-[0.98]"
          >
            <Phone className="w-4 h-4" />
            Order Now
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden border-t border-border bg-card pb-4 px-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_ORDER}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-lg font-medium text-sm min-h-[44px]"
          >
            <Phone className="w-4 h-4" />
            Order Now
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
