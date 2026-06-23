"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BladeReveal } from "@/components/motion/primitives";

// FIX: Next.js serves static assets from /public at the site ROOT, not
// relative to the component file. A relative path like "./images/x.png"
// resolves against the current URL the user is on (e.g. /about), so the
// image breaks the moment this section renders on any page other than the
// one it happened to work on. Drop your image at:
//   /public/images/cta-image.png
// and reference it from the root like this:
const CTA_IMAGE_URL = "/images/CTA-image.png";

export default function FinalCTA() {
  return (
    <section className="relative py-20 lg:py-32 bg-cavalier-black text-white overflow-hidden">
      {/*
        FIX: this wrapper now has `relative` so it establishes its own
        stacking context, and an explicit `z-0`. The content block below
        has `relative z-10` instead of the old `z-50` with no `position`
        set — a z-index with no position is a no-op, so the previous
        "z-50" was doing nothing; the content only happened to render on
        top because of DOM order, which is fragile and breaks the moment
        anything else gets added to the section.
      */}
      <div className="absolute inset-0 z-0">
        <img
          src={CTA_IMAGE_URL}
          alt="Cavalier Hair Design Salon Interior"
          className="w-full h-full object-cover"
        />
        {/*
          FIX: the original gradient was bg-gradient-to-r (dark on the
          left, fading to clear on the right) — that's correct for the
          Hero, where the text sits in a left-aligned column. This section's
          text is centered (`text-center`), so a left-heavy gradient left
          the right half of the headline sitting on a much lighter part of
          the image. Switched to a symmetric radial-style dark overlay plus
          a bottom scrim, so contrast is even across the whole headline
          regardless of where a word lands horizontally.
        */}
        <div className="absolute inset-0 bg-cavalier-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-cavalier-black/70 via-cavalier-black/20 to-cavalier-black/40" />
      </div>

      <div className="relative z-10 container text-center space-y-8">
        <h2 className=" hidden md:block text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight">
          <BladeReveal viewport={{ once: true, margin: "-80px" }} className="text-white">
            Your Best Hair Starts Here.
          </BladeReveal>
        </h2>
        <h2 className=" md:hidden  text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight">
          <BladeReveal viewport={{ once: true, margin: "0px" }}>
            Your Best Hair Starts Here.
          </BladeReveal>
        </h2>
        <motion.p
          className="text-lg text-white/80 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Join hundreds of satisfied clients who trust Cavalier and Textur Hair
          Design for premium grooming and styling services.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <Button
            className="bg-cavalier-blue hover:bg-blue-700 text-white font-medium px-8 py-6 text-base transition-transform hover:scale-[1.04] active:scale-[0.98]"
            onClick={() =>
              document
                .getElementById("booking-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Book Your Appointment
          </Button>
        </motion.div>
      </div>
    </section>
  );
}