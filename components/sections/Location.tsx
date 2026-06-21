'use client';

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BladeReveal, StaggerGroup, StaggerItem } from "@/components/motion/primitives";
import { MapView } from "@/components/Map";
import { MapPin, Clock, Phone, Mail, Car, Navigation } from "lucide-react";

// Approximate coordinates for 612 Ellice Ave, Winnipeg — adjust to the
// salon's actual address if this needs to be pixel-precise.
const SALON_LOCATION = { lat: 49.8794, lng: -97.1597 };
const SALON_ADDRESS = "612 Ellice Ave, Winnipeg, MB";
const PHONE_NUMBER = "(204) 555-0123";
const EMAIL = "info@cavalierdesign.ca";

// Weekly hours, used both to render the schedule and to compute live
// open/closed status — this is the detail that makes the section feel
// like a real, current product rather than static printed text.
const HOURS: { day: string; open: number | null; close: number | null }[] = [
  { day: "Monday", open: 9, close: 19 },
  { day: "Tuesday", open: 9, close: 19 },
  { day: "Wednesday", open: 9, close: 19 },
  { day: "Thursday", open: 9, close: 19 },
  { day: "Friday", open: 9, close: 19 },
  { day: "Saturday", open: 10, close: 18 },
  { day: "Sunday", open: null, close: null },
];

function useOpenStatus() {
  const [status, setStatus] = useState<{ isOpen: boolean; label: string } | null>(null);

  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const todayIndex = (now.getDay() + 6) % 7; // Monday = 0
      const today = HOURS[todayIndex];
      const hour = now.getHours() + now.getMinutes() / 60;

      if (today.open === null || today.close === null) {
        setStatus({ isOpen: false, label: "Closed today" });
        return;
      }
      if (hour >= today.open && hour < today.close) {
        const closeHour = today.close > 12 ? today.close - 12 : today.close;
        setStatus({ isOpen: true, label: `Open now · until ${closeHour}${today.close >= 12 ? "PM" : "AM"}` });
      } else if (hour < today.open) {
        const openHour = today.open > 12 ? today.open - 12 : today.open;
        setStatus({ isOpen: false, label: `Opens at ${openHour}${today.open >= 12 ? "PM" : "AM"} today` });
      } else {
        setStatus({ isOpen: false, label: "Closed for the day" });
      }
    };
    compute();
    const interval = setInterval(compute, 60_000);
    return () => clearInterval(interval);
  }, []);

  return status;
}

function formatHour(h: number) {
  const period = h >= 12 ? "PM" : "AM";
  const display = h > 12 ? h - 12 : h;
  return `${display}:00 ${period}`;
}

export default function Location() {
  const status = useOpenStatus();
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${SALON_LOCATION.lat},${SALON_LOCATION.lng}`;

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif-accent leading-tight text-cavalier-black mb-6">
            <BladeReveal>Visit Our Downtown Salon</BladeReveal>
          </h2>

          {/* Live status pill — computed from real hours, refreshes every
              minute. This is the kind of detail that says "current",
              not "template text from 2019". */}
          {status && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cavalier-black/10 bg-cavalier-light-gray text-sm font-medium text-cavalier-black"
            >
              <span
                className={`w-2 h-2 rounded-full ${status.isOpen ? "bg-emerald-500" : "bg-cavalier-black/30"}`}
              />
              {status.label}
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information — icon-led cards instead of bare text blocks */}
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-5 h-fit">
            <StaggerItem>
              <motion.a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group block h-full bg-cavalier-light-gray rounded-lg p-6 space-y-3 border border-transparent hover:border-cavalier-blue/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-cavalier-blue/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-cavalier-blue" />
                </div>
                <h3 className="font-semibold text-cavalier-black">Location</h3>
                <p className="text-sm text-cavalier-text leading-relaxed">
                  {SALON_ADDRESS}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-cavalier-blue opacity-0 group-hover:opacity-100 transition-opacity">
                  Get directions <Navigation className="w-3.5 h-3.5" />
                </span>
              </motion.a>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full bg-cavalier-light-gray rounded-lg p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-cavalier-blue/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-cavalier-blue" />
                </div>
                <h3 className="font-semibold text-cavalier-black">Hours</h3>
                <div className="space-y-1 text-sm text-cavalier-text">
                  {HOURS.map((h) => (
                    <div key={h.day} className="flex justify-between gap-2">
                      <span className="text-cavalier-text/70">{h.day}</span>
                      <span className="font-medium text-right">
                        {h.open === null ? "Closed" : `${formatHour(h.open)} – ${formatHour(h.close!)}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full bg-cavalier-light-gray rounded-lg p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-cavalier-blue/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-cavalier-blue" />
                </div>
                <h3 className="font-semibold text-cavalier-black">Contact</h3>
                <div className="space-y-2 text-sm">
                  <a
                    href={`tel:${PHONE_NUMBER.replace(/[^0-9]/g, "")}`}
                    className="flex items-center gap-2 text-cavalier-text hover:text-cavalier-blue transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" /> {PHONE_NUMBER}
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-2 text-cavalier-text hover:text-cavalier-blue transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" /> {EMAIL}
                  </a>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full bg-cavalier-light-gray rounded-lg p-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-cavalier-blue/10 flex items-center justify-center">
                  <Car className="w-5 h-5 text-cavalier-blue" />
                </div>
                <h3 className="font-semibold text-cavalier-black">Parking</h3>
                <p className="text-sm text-cavalier-text leading-relaxed">
                  Convenient street parking and nearby public parking available. Easy downtown access.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* Live map */}
          <motion.div
            className="relative h-96 lg:h-full min-h-96 rounded-lg overflow-hidden border border-cavalier-black/10"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <MapView
              className="h-full min-h-96"
              initialCenter={SALON_LOCATION}
              initialZoom={15}
              onMapReady={(map) => {
                // Drop a marker at the salon once the map + marker library are ready.
                if (window.google?.maps?.marker) {
                  new window.google.maps.marker.AdvancedMarkerElement({
                    map,
                    position: SALON_LOCATION,
                    title: "Cavalier and Textur Hair Design",
                  });
                }
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}