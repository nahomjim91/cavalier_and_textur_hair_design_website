'use client';

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BladeReveal, StaggerGroup, StaggerItem } from "@/components/motion/primitives";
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
// Recommended aspect ratio: roughly 4:5 (portrait) or 1:1 — the card crops
// with object-cover, so anything reasonably close works.
// ─────────────────────────────────────────────────────────────────────────────
const FALLBACK_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/barber-service-lifestyle-B9vFHRvKRupmHZyFe2W3Eo.webp";

const services = [
  {
    title: "Men's Haircuts",
    description: "Precision cuts tailored to your style and face shape, from classic to contemporary.",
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
    description: "Expert styling for any occasion, from everyday to special events.",
    image: "/images/services/hair-styling.png",
  },
  {
    title: "Shampoo & Finish",
    description: "Premium wash and finishing services to complete your look.",
    image: "/images/services/shampoo-finish.png",
  },
  {
    title: "Hot Towel Shave",
    description: "Traditional hot towel shave experience with premium products.",
    image: "/images/services/hot-towel-shave.png",
  },
  {
    title: "Hair Coloring",
    description: "Professional coloring services with expert color matching.",
    image: "/images/services/hair-coloring.png",
  },
  {
    title: "Children's Haircuts",
    description: "Gentle, professional haircuts for children in a welcoming environment.",
    image: "/images/services/childrens-haircut.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-cavalier-light-gray">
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
            Comprehensive hair and grooming services for everyone, delivered with precision and care.
          </motion.p>
        </div>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <motion.div
                className="group relative rounded-lg overflow-hidden bg-cavalier-black"
                whileHover="hover"
                initial="rest"
                animate="rest"
              >
                {/* Image fills the card — this IS the card, not a header
                    bolted onto a text block. Fixed aspect so the grid stays
                    even regardless of source photo dimensions. */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    onError={(e) => {
                      // Falls back gracefully if you haven't dropped a real
                      // photo in yet, instead of showing a broken image icon.
                      (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                    variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* Permanent bottom scrim for legibility, deepens on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-cavalier-black/90 via-cavalier-black/20 to-transparent"
                    variants={{ rest: { opacity: 0.85 }, hover: { opacity: 1 } }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Caption block — large serif title sits over the image,
                    the way a real editorial/lookbook card would treat it,
                    instead of a small semibold label below a white panel.

                    Description + button are ALWAYS rendered (not hidden
                    until hover) — touch devices have no hover event, so a
                    hover-only reveal would mean mobile visitors never see
                    the description or the Book Now button at all. Instead,
                    the title lifts slightly and the scrim deepens on
                    hover/tap as a refinement, but the content underneath is
                    never gated behind an interaction some visitors can't
                    perform. */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <motion.h3
                    className="font-serif-accent text-3xl sm:text-[2rem] leading-[1.05] text-white mb-2"
                    variants={{ rest: { y: 0 }, hover: { y: -4 } }}
                    transition={{ duration: 0.3 }}
                  >
                    {service.title}
                  </motion.h3>

                  <p className="text-white/80 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <Button
                    size="sm"
                    className="bg-cavalier-blue hover:bg-blue-700 text-white font-medium w-full"
                    onClick={() => document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}