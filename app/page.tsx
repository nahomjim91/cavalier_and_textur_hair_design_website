
// app/page.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Homepage — layout.tsx handles metadata + schema.
// This file is purely compositional.
// ─────────────────────────────────────────────────────────────────────────────
'use client';
import Nav from "@/components/layout/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import InteriorExperience from "@/components/sections/InteriorExperience";
import SocialProof from "@/components/sections/SocialProof";
import Gallery from "@/components/sections/Gallery";
import BookingForm from "@/components/sections/BookingForm";
import Location from "@/components/sections/Location";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";

// overflow-x fix — layout.tsx handles fonts + schema
const globalCSS = `
  html, body {
    overflow-x: hidden;
    max-width: 100vw;
  }
`;

export default function Home() {
  return (
    <div
      className="min-h-screen overflow-x-hidden"
    >
      <style>{globalCSS}</style>

      {/* Skip to main content — accessibility + SEO */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-[#49C5F6] focus:text-[#10253F] focus:font-semibold focus:text-sm"
      >
        Skip to main content
      </a>

      <Nav />

      <main id="main-content" className="overflow-x-hidden">
        {/*
          Each section has an aria-label so screen readers + Google
          can understand the page structure without seeing the visual headings.
        */}
 <Hero />
     <About />
        <Services />
        <WhyChooseUs />
        <InteriorExperience />
        <SocialProof />
        <Gallery />
        <BookingForm />
        <Location />
        <FinalCTA />
       
      </main>

      <Footer />
    </div>
  );
}
