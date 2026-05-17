import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import orbionLogo from "@/assets/orbion_logo_1.png";

const navLinks: { key: string; label: React.ReactNode; href: string }[] = [
  { key: "silencio-advantage", label: <>THE SILENCIO<sup>®</sup></>, href: "/" },
  { key: "technology", label: "Technology", href: "/technology" },
  { key: "applications", label: "Applications", href: "/applications" },
  { key: "company", label: "Company", href: "/company" },
  { key: "contact", label: "Contact", href: "/contact" },
];


const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="echo-container flex items-center justify-between h-[72px] !pr-4">
        {/* Logo */}
        <Link to="/">
          <div
            className="h-20 md:h-32 aspect-square"
            role="img"
            aria-label="Orbion Technologies"
            style={{
              maskImage: `url(${orbionLogo})`,
              maskSize: "contain",
              maskRepeat: "no-repeat",
              maskPosition: "center",
              WebkitMaskImage: `url(${orbionLogo})`,
              WebkitMaskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              backgroundColor: "hsl(210, 100%, 40%)",
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.href}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
          <Link
            to="/datasheet"
            className="ml-2 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-primary/90 active:scale-[0.97] transition-colors whitespace-nowrap"
          >
            Download Datasheet
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open &&
      <nav className="lg:hidden bg-background border-t border-border py-4">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.href}
              className="block px-6 py-3 text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="px-6 pt-3">
            <Link
              to="/datasheet"
              className="inline-block bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors"
              onClick={() => setOpen(false)}
            >
              Download Datasheet
            </Link>
          </div>
        </nav>
      }
    </header>);

};

export default Navbar;
