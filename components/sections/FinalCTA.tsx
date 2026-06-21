"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BladeReveal } from "@/components/motion/primitives";

export default function FinalCTA() {
  return (
    <section className="py-20 lg:py-32 bg-cavalier-black relative text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="./images/CTO-image.png"
          alt="Cavalier Hair Design Salon Interior"
          className="w-full h-full object-cover"
        />
       
        <div className="absolute inset-0 bg-gradient-to-r from-cavalier-black/90 via-cavalier-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cavalier-black/60 via-transparent to-transparent" />
      </div>
      <div className="container text-center space-y-8 z-50">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight">
          <BladeReveal className="text-white">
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
