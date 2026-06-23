"use client";

import { motion } from "framer-motion";
import {
  BladeReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";

const ITEMS = [
  {
    mark: "01",
    title: "Professional Stylists",
    body: "Our team of experienced professionals is dedicated to delivering exceptional results every single visit.",
  },
  {
    mark: "02",
    title: "Consistent Quality",
    body: "We maintain the highest standards in every service, ensuring you leave satisfied every time.",
  },
  {
    mark: "03",
    title: "Comfortable Experience",
    body: "Relax in our clean, welcoming salon designed for your comfort and peace of mind.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className=" hidden md:block text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal viewport={{ once: true, margin: "-80px" }}>
              Precision. Experience. Confidence.
            </BladeReveal>
          </h2>
          <h2 className=" md:hidden  text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal viewport={{ once: true, margin: "0px" }}>
              Precision. Experience. Confidence.
            </BladeReveal>
          </h2>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {ITEMS.map((item) => (
            <StaggerItem
              key={item.mark}
              className="text-center space-y-6 group"
            >
              <motion.div
                className="display-number"
                whileHover={{ color: "#3F67B1", scale: 1.08 }}
                transition={{ duration: 0.2 }}
              >
                {item.mark}
              </motion.div>
              {/* underline that draws in on scroll — reinforces "precision" theme */}
              <motion.div
                className="h-[2px] bg-cavalier-blue mx-auto w-10 origin-center"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
              <h3 className="text-2xl font-serif-accent text-cavalier-black">
                {item.title}
              </h3>
              <p className="text-cavalier-text leading-relaxed">{item.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
