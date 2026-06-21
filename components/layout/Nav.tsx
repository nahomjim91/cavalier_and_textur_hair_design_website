import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/cavalier-logo-mark-Pe9u6oyKXyZ3knQELqUod4.webp";

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Cavalier Logo" className="w-10 h-10" />
          <span className="font-serif-accent text-xl font-bold text-cavalier-black hidden sm:inline">
            Cavalier
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-cavalier-text hover:text-cavalier-blue transition-colors">
            Services
          </a>
          <a href="#about" className="text-sm font-medium text-cavalier-text hover:text-cavalier-blue transition-colors">
            About
          </a>
          <a href="#gallery" className="text-sm font-medium text-cavalier-text hover:text-cavalier-blue transition-colors">
            Gallery
          </a>
          <a href="#contact" className="text-sm font-medium text-cavalier-text hover:text-cavalier-blue transition-colors">
            Contact
          </a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex">
          <Button
            className="bg-cavalier-blue hover:bg-blue-700 text-white font-medium"
            onClick={() => document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" })}
          >
            Book Your Appointment
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <nav className="container py-4 flex flex-col gap-4">
            <a href="#services" className="text-sm font-medium text-cavalier-text hover:text-cavalier-blue transition-colors">
              Services
            </a>
            <a href="#about" className="text-sm font-medium text-cavalier-text hover:text-cavalier-blue transition-colors">
              About
            </a>
            <a href="#gallery" className="text-sm font-medium text-cavalier-text hover:text-cavalier-blue transition-colors">
              Gallery
            </a>
            <a href="#contact" className="text-sm font-medium text-cavalier-text hover:text-cavalier-blue transition-colors">
              Contact
            </a>
            <Button
              className="w-full bg-cavalier-blue hover:bg-blue-700 text-white font-medium"
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Book Your Appointment
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
