'use client';

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BladeReveal, StaggerGroup, StaggerItem } from "@/components/motion/primitives";
import { ArrowUpRight, Clock, ShieldCheck } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// SQUARE APPOINTMENTS HANDOFF
//
// Replace this with your real Square booking site URL, e.g.:
//   "https://book.squareup.com/appointments/xxxxxxxx/location/xxxxxxxx"
//   "https://cavalierhairdesign.square.site"
//
// SQUARE_SERVICE_LINKS is optional — if your Square booking site supports
// deep-linking straight to a specific service (Square sometimes exposes
// this as a query param or distinct URL per service from your dashboard),
// drop those URLs in here and the quick-link buttons below will jump
// straight to that service's time slots instead of the general booking
// page. If you don't have per-service links, just leave every value as
// SQUARE_BOOKING_URL and all buttons go to the same general page.
// ─────────────────────────────────────────────────────────────────────────────
const SQUARE_BOOKING_URL = "https://book.squareup.com/appointments/REPLACE-ME";

const SQUARE_SERVICE_LINKS: Record<string, string> = {
  "Men's Haircut": SQUARE_BOOKING_URL,
  "Women's Haircut": SQUARE_BOOKING_URL,
  "Beard Grooming": SQUARE_BOOKING_URL,
  "Hot Towel Shave": SQUARE_BOOKING_URL,
};

function openSquareBooking(url: string = SQUARE_BOOKING_URL) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function BookingForm() {
  return (
    <section id="booking-form" className="py-20 lg:py-32 bg-cavalier-light-gray">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className=" hidden md:block text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal>Ready For Your Next Appointment?</BladeReveal>
          </h2>
          <h2 className=" md:hidden  text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal viewport={{ once: true, margin: "0px" }}>
              Ready For Your Next Appointment?
            </BladeReveal>
          </h2>
          <motion.p
            className="text-lg text-cavalier-text"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Pick a time that works for you — real-time availability, instant confirmation.
          </motion.p>
        </div>

        {/* Main card — one unmistakable action, not a form to fill out.
            Booking now happens on Square's own scheduling page, which
            already handles availability, reminders, and confirmations. */}
        <motion.div
          className="max-w-2xl mx-auto bg-white border border-cavalier-black/10 rounded-lg p-8 lg:p-12 text-center space-y-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-[0.15em] uppercase text-cavalier-blue">
              Book Online
            </p>
            <p className="text-cavalier-text max-w-md mx-auto">
              You&apos;ll see our real-time calendar, pick your stylist and time, and get an instant confirmation by email or text.
            </p>
          </div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
            <Button
              size="lg"
              onClick={() => openSquareBooking()}
              className="bg-cavalier-blue hover:bg-blue-700 text-white font-medium px-10 py-7 text-base rounded-md shadow-[0_8px_30px_rgba(63,103,177,0.35)] inline-flex items-center gap-2"
            >
              Book Your Appointment
              <ArrowUpRight className="w-5 h-5" />
            </Button>
          </motion.div>

          <div className="flex items-center justify-center gap-8 pt-2 text-sm text-cavalier-text/70">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cavalier-blue" />
              Takes under a minute
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cavalier-blue" />
              Secure, by Square
            </span>
          </div>
        </motion.div>

        {/* Quick links — for people who already know what they want, skip
            straight to that service's booking flow instead of a generic
            landing page. Each button opens the same handoff pattern. */}
        <div className="max-w-2xl mx-auto mt-10">
          <p className="text-center text-sm text-cavalier-text/60 mb-4">
            Or jump straight to a service:
          </p>
          <StaggerGroup className="flex flex-wrap justify-center gap-3">
            {Object.entries(SQUARE_SERVICE_LINKS).map(([label, url]) => (
              <StaggerItem key={label}>
                <button
                  onClick={() => openSquareBooking(url)}
                  className="px-5 py-2.5 rounded-full border border-cavalier-black/15 bg-white text-sm text-cavalier-black hover:border-cavalier-blue hover:text-cavalier-blue transition-colors"
                >
                  {label}
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}