'use client';

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BUSINESS_NAME, LOGO_URL } from "@/lib/business";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About",    href: "#about"    },
  { label: "Gallery",  href: "#gallery"  },
  { label: "Contact",  href: "#contact"  },
] as const;

export default function Nav() {
  const [scrolled, setScrolled]     = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  function scrollToBooking() {
    setDrawerOpen(false);
    document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50 bg-white border-b border-border transition-shadow duration-300",
          scrolled ? "shadow-[0_4px_16px_rgba(0,0,0,0.06)]" : "",
        ].join(" ")}
      >
        <div className="container flex items-center justify-between h-[72px]">

          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 shrink-0"
            aria-label={`${BUSINESS_NAME} home`}
          >
            <div className="w-9 h-9 rounded-full border border-cavalier-blue flex items-center justify-center shrink-0">
              <img src={LOGO_URL} alt="" className="w-4 h-4 object-contain" />
            </div>
            <div className="hidden sm:block">
              <span className="font-serif-accent text-[1.1rem] font-bold text-cavalier-black leading-tight block">
                Cavalier &amp; Textur
              </span>
              <span className="text-[9px] uppercase tracking-[0.14em] text-cavalier-text/40 leading-none">
                Hair Design · Winnipeg
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={[
                  "text-[13px] font-medium tracking-[0.01em] text-cavalier-text/60",
                  "relative pb-0.5 transition-colors duration-200 hover:text-cavalier-black",
                  "after:absolute after:bottom-[-1px] after:left-0 after:h-px after:bg-cavalier-blue",
                  "after:right-full after:transition-[right] after:duration-[250ms] after:ease-out",
                  "hover:after:right-0",
                ].join(" ")}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <button
            onClick={scrollToBooking}
            className={[
              "hidden md:block px-4 py-2.5",
              "bg-cavalier-blue hover:bg-blue-700 text-white",
              "text-[12px] font-semibold uppercase tracking-[0.06em]",
              "rounded-sm transition-colors duration-200",
            ].join(" ")}
          >
            Book Your Appointment
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-1.5 text-cavalier-text/80 hover:text-cavalier-black transition-colors"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        aria-hidden
        onClick={() => setDrawerOpen(false)}
        className={[
          "fixed inset-0 z-[60] bg-black/25 md:hidden transition-opacity duration-300",
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      />

      {/* Mobile drawer — white */}
      <aside
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={[
          "fixed top-0 right-0 bottom-0 z-[70] w-[280px] md:hidden",
          "bg-white border-l border-border",
          "flex flex-col transition-transform duration-[350ms] ease-[cubic-bezier(0.77,0,0.18,1)]",
          drawerOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-border shrink-0">
          <span className="font-serif-accent text-[1rem] font-bold text-cavalier-black">
            Cavalier
          </span>
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-1 text-cavalier-text/30 hover:text-cavalier-black transition-colors"
            aria-label="Close menu"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Drawer links */}
        <nav aria-label="Mobile" className="flex flex-col flex-1 px-6 py-6">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setDrawerOpen(false)}
              className={[
                "font-serif-accent text-[1.75rem] font-bold text-cavalier-black/80",
                "hover:text-cavalier-black transition-colors duration-200",
                "py-2.5 border-b border-border last:border-b-0",
                "tracking-[-0.01em]",
              ].join(" ")}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Drawer CTA */}
        <div className="px-6 py-6 border-t border-border shrink-0">
          <button
            onClick={scrollToBooking}
            className={[
              "w-full py-3 bg-cavalier-blue hover:bg-blue-700 text-white",
              "text-[12px] font-semibold uppercase tracking-[0.06em]",
              "rounded-sm transition-colors duration-200",
            ].join(" ")}
          >
            Reserve Your Chair
          </button>
          <p className="text-sm text-cavalier-text/80 text-center mt-2 tracking-[0.04em]">
            Walk-ins welcome · Same-day slots available
          </p>
        </div>
      </aside>
    </>
  );
}