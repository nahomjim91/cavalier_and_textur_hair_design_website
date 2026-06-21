'use client';

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BladeReveal, StaggerGroup, StaggerItem } from "@/components/motion/primitives";

const services = [
  { title: "Men's Haircuts", description: "Precision cuts tailored to your style and face shape, from classic to contemporary." },
  { title: "Women's Haircuts", description: "Expert styling and cutting for all hair types and lengths." },
  { title: "Beard Grooming", description: "Professional beard trimming, shaping, and maintenance." },
  { title: "Hair Styling", description: "Expert styling for any occasion, from everyday to special events." },
  { title: "Shampoo & Finish", description: "Premium wash and finishing services to complete your look." },
  { title: "Hot Towel Shave", description: "Traditional hot towel shave experience with premium products." },
  { title: "Hair Coloring", description: "Professional coloring services with expert color matching." },
  { title: "Children's Haircuts", description: "Gentle, professional haircuts for children in a welcoming environment." },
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

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <motion.div
                className="bg-white border border-cavalier-black/20 rounded-lg p-8 h-full flex flex-col"
                whileHover={{
                  y: -8,
                  borderColor: "#3F67B1",
                  boxShadow: "0 20px 40px -12px rgba(63,103,177,0.25)",
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <h3 className="text-xl font-semibold text-cavalier-black mb-3 transition-colors group-hover:text-cavalier-blue">
                  {service.title}
                </h3>
                <p className="text-cavalier-text mb-6 text-sm leading-relaxed flex-1">
                  {service.description}
                </p>
                <Button
                  variant="outline"
                  className="w-full border-cavalier-blue text-cavalier-blue hover:bg-cavalier-blue hover:text-white transition-all"
                  onClick={() => document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Book Now
                </Button>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
