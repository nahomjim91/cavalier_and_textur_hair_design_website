'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BladeReveal, StaggerGroup, StaggerItem } from "@/components/motion/primitives";

const INTERIOR_IMAGE_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/salon-waiting-area-UL7CCRoK53kw45sAaUofL8.webp";

const FEATURES = [
  { title: "Bright & Spacious", body: "Natural light and high ceilings create an airy, premium environment." },
  { title: "Modern Design", body: "Contemporary styling stations with professional-grade equipment." },
  { title: "Welcoming Atmosphere", body: "Comfortable seating and a relaxing environment for your visit." },
];

export default function InteriorExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className=" hidden md:block text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal viewport={{ once: true, margin: "-80px" }}>A Space Designed For Comfort.</BladeReveal>
          </h2>
          <h2 className=" md:hidden  text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal viewport={{ once: true, margin: "0px" }}>
              A Space Designed For Comfort.
            </BladeReveal>
          </h2>
          <motion.p
            className="text-lg text-cavalier-text max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Our downtown salon features bright, open interiors with natural light, polished finishes, and a welcoming atmosphere.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          className="relative h-96 lg:h-screen rounded-lg overflow-hidden shadow-xl"
          initial={{ clipPath: "inset(0 0 0 50%)" }}
          whileInView={{ clipPath: "inset(0 0 0 0%)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.77, 0, 0.18, 1] }}
        >
          <motion.img
            src={INTERIOR_IMAGE_URL}
            alt="Cavalier Salon Interior"
            style={{ y: imageY }}
            className="w-full h-[124%] object-cover absolute -top-[12%]"
          />
        </motion.div>

        <StaggerGroup className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((f) => (
            <StaggerItem key={f.title} className="space-y-3">
              <h3 className="text-xl font-semibold text-cavalier-black">{f.title}</h3>
              <p className="text-cavalier-text">{f.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
