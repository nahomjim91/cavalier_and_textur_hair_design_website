"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BladeReveal, DiagonalReveal } from "@/components/motion/primitives";
import { ArrowRight } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE IMAGES — replace each placeholder below with your own photo.
//
// Drop your files at public/images/services/<name>.jpg and point each
// entry at the root path, e.g. "/images/services/mens-haircut.jpg".
// Until then, these fall back to the existing salon interior photo so the
// layout never breaks or shows a missing-image icon — but every card will
// look identical until you swap these in.
//
// Recommended aspect ratio: roughly 3:4 (portrait) — cards crop with
// object-cover, so close is fine, but portrait shots will look best given
// how large these now render.
// ─────────────────────────────────────────────────────────────────────────────
const FALLBACK_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/barber-service-lifestyle-B9vFHRvKRupmHZyFe2W3Eo.webp";

const services = [
  {
    title: "Men's Haircuts",
    description:
      "Precision cuts tailored to your style and face shape, from classic to contemporary.",
    image: "/images/services/mens-haircut.png",
  },
  {
    title: "Women's Haircuts",
    description: "Expert styling and cutting for all hair types and lengths.",
    image: "/images/services/womens-haircut.png",
  },
  {
    title: "Beard Grooming",
    description: "Professional beard trimming, shaping, and maintenance.",
    image: "/images/services/beard-grooming.png",
  },
  {
    title: "Hair Styling",
    description:
      "Expert styling for any occasion, from everyday to special events.",
    image: "/images/services/hair-styling.png",
  },

  {
    title: "Hot Towel Shave",
    description:
      "Traditional hot towel shave experience with premium products.",
    image: "/images/services/beard-grooming.png",
  },

  {
    title: "Children's Haircuts",
    description:
      "Gentle, professional haircuts for children in a welcoming environment.",
    image: "/images/services/beard-grooming.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-cavalier-light-gray">
      {" "}
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal>Our Services</BladeReveal>
          </h2>
          <motion.p
            className="text-lg text-cavalier-text max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Comprehensive hair and grooming services for everyone, delivered
            with precision and care.
          </motion.p>
        </div>

        {/* 3-up max instead of 4 — fewer columns, each card gets real size.
            Each card's DiagonalReveal fires with a small stagger based on
            its index so the row sweeps in left-to-right rather than every
            card revealing in lockstep. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <DiagonalReveal
              key={service.title}
              delay={(index % 3) * 0.12}
              className="rounded-lg"
            >
              <motion.div
                className="group relative rounded-lg overflow-hidden bg-cavalier-black"
                whileHover="hover"
                initial="rest"
                animate="rest"
              >
                {/* Large fixed-aspect image — this is the card. */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                    variants={{ rest: { scale: 1 }, hover: { scale: 1.07 } }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-cavalier-black/95 via-cavalier-black/30 to-transparent"
                    variants={{ rest: { opacity: 0.9 }, hover: { opacity: 1 } }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Big, eye-catching serif title over the image — sized
                    close to a small headline rather than a card label, plus
                    description and CTA always visible (not hover-gated, so
                    touch devices see the full card without needing a hover
                    event that doesn't exist on mobile). */}
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <motion.h3
                    className="font-serif-accent text-4xl sm:text-[2.75rem] leading-[0.95] text-white mb-3"
                    variants={{ rest: { y: 0 }, hover: { y: -4 } }}
                    transition={{ duration: 0.3 }}
                  >
                    {service.title}
                  </motion.h3>

                  <p className="text-white/80 text-sm leading-relaxed mb-5 max-w-[85%]">
                    {service.description}
                  </p>

                  <Button
                    size="sm"
                    className="bg-cavalier-blue hover:bg-blue-700 text-white font-medium"
                    onClick={() =>
                      document
                        .getElementById("booking-form")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </motion.div>
            </DiagonalReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
