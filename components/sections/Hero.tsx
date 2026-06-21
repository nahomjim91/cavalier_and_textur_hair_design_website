'use client';

import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BladeRevealOnMount } from "@/components/motion/primitives";
import { CountUp } from "@/components/motion/CountUp";

const HERO_IMAGE_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/hero-salon-interior-eibSJgC24HxWHPi85VkrCr.webp";

const STATS = [
  { value: 300, suffix: "+", label: "Happy Clients" },
  { value: null, display: "Expert", label: "Professional Stylists" },
  { value: null, display: "Downtown", label: "Winnipeg Location" },
  { value: null, display: "Premium", label: "Hair Services" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={sectionRef} className="relative bg-cavalier-black overflow-hidden">
      {/* Fixed height (not min-h-screen) so the trust bar always sits
          predictably below it, and the floating chip below always has a
          stable boundary to anchor against. */}
      <div className="relative h-[640px] lg:h-[760px] overflow-hidden">
        {/*
          FIX: the image and its gradient overlays now live in the SAME
          div, with NO independent transform on the image. Previously the
          image had its own `style={{ y: imageY }}` parallax while the
          gradient overlays were separate sibling divs pinned to the
          container — so scrolling moved the image but not the gradient,
          and the two drifted apart, producing a hard seam where the
          (now-uncovered) raw image showed through below the gradient's
          edge. A parallax drift inside a short, FIXED-height hero like
          this one isn't doing useful work anyway — it's not a tall
          scroll-through section — so the simplest correct fix is to drop
          the image parallax here entirely and keep image + gradients
          permanently locked together in one absolutely-positioned layer.
        */}
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE_URL}
            alt="Cavalier Hair Design Salon Interior"
            className="w-full h-full object-cover"
          />
          {/* Gradients now inside the same layer as the image — they can
              never become misaligned with it again. */}
          <div className="absolute inset-0 bg-gradient-to-r from-cavalier-black/90 via-cavalier-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-cavalier-black/60 via-transparent to-transparent" />
        </div>

        {/* Content column — constrained width, vertically centered, with
            its own z-index so it's never reachable by anything else. */}
        <div className="relative z-10 h-full container flex items-center">
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="max-w-lg space-y-7 py-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <span className="h-px w-8 bg-cavalier-blue" />
              <span className="text-sm font-medium tracking-[0.2em] uppercase text-white/70">
                Downtown Winnipeg
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif-accent leading-[1.05] text-white">
              <BladeRevealOnMount className="text-white">Hair Designed</BladeRevealOnMount>
              <br />
              <BladeRevealOnMount delay={0.2} className="text-white">Around You.</BladeRevealOnMount>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="text-lg text-white/85 leading-relaxed max-w-md"
            >
              Premium barbering and salon services for men and women who appreciate precision, consistency, and exceptional service.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              <Button
                size="lg"
                className="bg-cavalier-blue hover:bg-blue-700 text-white font-medium px-10 py-7 text-base rounded-md shadow-[0_8px_30px_rgba(63,103,177,0.45)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
                onClick={() => document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" })}
              >
                Book Your Appointment
              </Button>
              <button
                onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
                className="text-white/85 hover:text-white text-sm font-medium underline-offset-4 underline transition-colors"
              >
                See our work
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating trust chip — pinned to the bottom-right corner of the
            hero's fixed-height image area, well clear of the text column's
            max-w-lg boundary, so it can never overlap the headline/body. */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:flex absolute bottom-8 right-6 lg:right-12 z-20 items-center gap-4 bg-white/95 backdrop-blur rounded-xl px-6 py-4 shadow-2xl"
        >
          <div className="text-cavalier-blue text-2xl tracking-tight leading-none">★★★★★</div>
          <div className="h-8 w-px bg-cavalier-black/10" />
          <div>
            <p className="text-sm font-semibold text-cavalier-black leading-tight">
              <CountUp value={315} suffix="+" /> reviews
            </p>
            <p className="text-xs text-cavalier-text/60">Trusted across Winnipeg</p>
          </div>
        </motion.div>
      </div>

      {/* Trust Bar — plain white strip, always directly below the fixed-
          height image block above, never competing for the same space. */}
      <div className="bg-white border-t border-border">
        <div className="container py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <p className="text-3xl font-bold text-cavalier-blue">
                  {stat.value !== null ? (
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  ) : (
                    stat.display
                  )}
                </p>
                <p className="text-sm text-cavalier-text">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}