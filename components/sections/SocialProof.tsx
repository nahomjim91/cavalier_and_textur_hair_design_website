'use client';

import { motion } from "framer-motion";
import { BladeReveal, StaggerGroup, StaggerItem } from "@/components/motion/primitives";
import { CountUp } from "@/components/motion/CountUp";

const testimonials = [
  { quote: "Professional service every visit. The attention to detail is unmatched.", author: "James M." },
  { quote: "Always leave with a perfect haircut. Highly recommend Cavalier.", author: "Sarah T." },
  { quote: "Friendly staff and excellent attention to detail. Worth every penny.", author: "Michael R." },
];

export default function SocialProof() {
  return (
    <section className="py-20 lg:py-32 bg-cavalier-light-gray">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className=" hidden md:block text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal viewport={{ once: true, margin: "-80px" }} >Trusted Across Winnipeg</BladeReveal>
          </h2>
          <h2 className=" md:hidden  text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal viewport={{ once: true, margin: "0px" }}>Trusted Across Winnipeg</BladeReveal>
          </h2>
          <motion.div
            className="flex justify-center items-center gap-1 mb-4 text-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0, rotate: -90 },
                  visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 15 } },
                }}
              >
                ★
              </motion.span>
            ))}
          </motion.div>
          <p className="text-lg text-cavalier-text">
            Over <CountUp value={315} suffix="+" className="font-semibold text-cavalier-black" /> five-star reviews from satisfied clients
          </p>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.author}>
              <motion.div
                className="bg-white border border-cavalier-black/10 rounded-lg p-8 space-y-4 h-full"
                whileHover={{ y: -6, boxShadow: "0 16px 32px -12px rgba(0,0,0,0.12)" }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-cavalier-blue">★</span>
                  ))}
                </div>
                <p className="text-cavalier-text italic leading-relaxed">&quot;{testimonial.quote}&quot;</p>
                <p className="text-sm font-semibold text-cavalier-black">— {testimonial.author}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-cavalier-text">
            Join hundreds of satisfied clients who trust Cavalier for their hair care needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
