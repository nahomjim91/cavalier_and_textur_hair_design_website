'use client';

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BladeReveal, StaggerGroup, StaggerItem } from "@/components/motion/primitives";

const GALLERY_IMAGES = [
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/barber-service-lifestyle-B9vFHRvKRupmHZyFe2W3Eo.webp",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/salon-styling-detail-jdducJd2YkaY9afC64gD5H.webp",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/hero-salon-interior-eibSJgC24HxWHPi85VkrCr.webp",
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/salon-waiting-area-UL7CCRoK53kw45sAaUofL8.webp",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 lg:py-32 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal>Our Work</BladeReveal>
          </h2>
          <motion.p
            className="text-lg text-cavalier-text max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Explore our portfolio of precision haircuts, styling, and salon services.
          </motion.p>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {GALLERY_IMAGES.map((image, index) => (
            <StaggerItem key={index}>
              <motion.div
                className="relative h-64 lg:h-80 rounded-lg overflow-hidden cursor-pointer"
                whileHover="hover"
              >
                <motion.img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover"
                  variants={{ hover: { scale: 1.08 } }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.div
                  className="absolute inset-0 bg-cavalier-black/0"
                  variants={{ hover: { backgroundColor: "rgba(17,17,17,0.25)" } }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Button
            className="bg-cavalier-blue hover:bg-blue-700 text-white font-medium px-8 py-6 text-base transition-transform hover:scale-[1.03] active:scale-[0.98]"
            onClick={() => document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" })}
          >
            Ready to Book?
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
