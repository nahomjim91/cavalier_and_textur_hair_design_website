"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  BladeReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";

const BARBER_IMAGE_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/barber-service-lifestyle-B9vFHRvKRupmHZyFe2W3Eo.webp";

const POINTS = [
  {
    title: "Professional Team",
    body: "Experienced stylists and barbers dedicated to your satisfaction.",
  },
  {
    title: "Years of Experience",
    body: "Established excellence in hair design and grooming services.",
  },
  {
    title: "Attention to Detail",
    body: "Precision cuts and finishes tailored to your unique style.",
  },
  {
    title: "Relaxing Environment",
    body: "A clean, comfortable space designed for your peace of mind.",
  },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            className="relative h-96 lg:h-full min-h-96 lg:min-h-screen flex items-center justify-center order-2 lg:order-1 overflow-hidden rounded-lg shadow-lg"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img
              src={BARBER_IMAGE_URL}
              alt="Professional Barber Service"
              style={{ y: imageY }}
              className="w-full h-[116%] object-cover"
            />
          </motion.div>

          {/* Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <div className="md:hidden">

              <BladeReveal viewport={{ once: true, margin: "0px" }} className="text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
                More Than a Haircut.
              </BladeReveal>
              </div>
              <div className="hidden md:block">

              <BladeReveal viewport={{ once: true, margin: "0px" }} className="text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
                More Than a Haircut.
              </BladeReveal>
              </div>

              <motion.p
                className="text-lg text-cavalier-text leading-relaxed mb-6"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                At Cavalier and Textur Hair Design, we believe every client
                deserves a personalized experience. Our salon is a destination
                where precision meets comfort, and expertise meets warmth.
              </motion.p>
            </div>

            <StaggerGroup className="space-y-6">
              {POINTS.map((point) => (
                <StaggerItem key={point.title} className="flex gap-4">
                  <motion.div
                    className="flex-shrink-0 w-12 h-12 rounded-full bg-cavalier-blue/10 flex items-center justify-center"
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: "rgba(63,103,177,0.2)",
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-cavalier-blue font-bold">✓</span>
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-cavalier-black mb-2">
                      {point.title}
                    </h3>
                    <p className="text-cavalier-text">{point.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
