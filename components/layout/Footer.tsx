// components/Footer.tsx
import { SiInstagram, SiFacebook } from "@icons-pack/react-simple-icons";
import {
  BUSINESS_NAME,
  LOGO_URL,
  SALON_ADDRESS_DISPLAY,
  PHONE_NUMBER,
  PHONE_NUMBER_TEL,
  EMAIL,
  HOURS,
  SOCIAL_LINKS,
  formatHourShort,
} from "@/lib/business";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram: SiInstagram,
  Facebook: SiFacebook,
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border relative overflow-hidden">

      {/* Watermark — faint on white */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 font-serif-accent font-bold leading-none whitespace-nowrap text-cavalier-black opacity-[0.1]"
        style={{ fontSize: "clamp(72px, 14vw, 160px)", letterSpacing: "-0.02em" }}
      >
        CAVALIER
      </span>

      <div className="container relative z-10">

        {/* Top bar — brand + socials */}
        <div className="flex items-center justify-between py-10 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-cavalier-blue flex items-center justify-center shrink-0">
              <img src={LOGO_URL} alt="" className="w-4 h-4 object-contain" />
            </div>
            <div>
              <span className="font-serif-accent text-[1.1rem] font-bold text-cavalier-black leading-tight block">
                Cavalier &amp; Textur
              </span>
              <span className="text-[13px] uppercase tracking-[0.14em] text-cavalier-text/70 leading-none">
                Hair Design · Winnipeg
              </span>
            </div>
          </div>
          <div className="flex gap-2.5">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.label];
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${BUSINESS_NAME} on ${social.label}`}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-cavalier-text hover:border-cavalier-blue hover:text-cavalier-blue transition-colors"
                >
                  {Icon ? <Icon className="w-4 h-4" /> : social.label[0]}
                </a>
              );
            })}
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 py-10">

          {/* About */}
          <div className="space-y-3">
            <p className="text-[16px] uppercase tracking-[0.14em] text-cavalier-blue font-semibold">
              About
            </p>
            <p className="text-[14px] leading-relaxed text-cavalier-text/80">
              Premium barbering and salon services in the heart of downtown Winnipeg.
              Precision cuts, hot towel shaves, and expert colour — every visit, every time.
            </p>
          </div>

          {/* Navigate */}
          <div className="space-y-3">
            <p className="text-[16px] uppercase tracking-[0.14em] text-cavalier-blue font-semibold">
              Navigate
            </p>
            <ul className="space-y-2">
              {(["services", "about", "gallery", "contact"] as const).map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-[14px] text-cavalier-text/80 hover:text-cavalier-black transition-colors capitalize"
                  >
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Find Us */}
          <div className="space-y-3 md:col-span-2">
            <p className="text-[16px] uppercase tracking-[0.14em] text-cavalier-blue font-semibold">
              Find Us
            </p>
            <address className="text-[14px] text-cavalier-text/80 not-italic leading-relaxed space-y-1">
              <p>{SALON_ADDRESS_DISPLAY}</p>
              <p>
                <a
                  href={`tel:${PHONE_NUMBER_TEL}`}
                  className="hover:text-cavalier-black transition-colors"
                >
                  {PHONE_NUMBER}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="hover:text-cavalier-black transition-colors"
                >
                  {EMAIL}
                </a>
              </p>
            </address>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            <ul className="space-y-1 pt-2">
              {HOURS.map((h) => (
                <li key={h.day} className="flex justify-between text-[14px]">
                  <span className="text-cavalier-text/80">{h.day}</span>
                  <span className="text-cavalier-text/90">
                    {h.open === null
                      ? "Closed"
                      : `${formatHourShort(h.open)}–${formatHourShort(h.close!)}`}
                  </span>
                </li>
              ))}
            </ul>
            <div></div>
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <p className="text-[16px] uppercase tracking-[0.14em] text-cavalier-blue font-semibold">
              Book a Visit
            </p>
            <button
              onClick={() =>
                document
                  .getElementById("booking-form")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={[
                "w-full py-3 bg-cavalier-blue hover:bg-blue-700 text-white",
                "text-[14px] font-semibold uppercase tracking-[0.06em]",
                "rounded-sm transition-colors duration-200",
              ].join(" ")}
            >
              Reserve Your Chair
            </button>
            <p className="text-[13px] text-cavalier-text/60 text-center leading-relaxed">
              Walk-ins welcome&nbsp;·&nbsp;Same-day slots available
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[13px] text-cavalier-text/60">
            &copy; 2026 {BUSINESS_NAME}. All rights reserved.
          </p>
          <nav className="flex gap-5" aria-label="Legal links">
            <a
              href="#"
              className="text-[13px] text-cavalier-text/60 hover:text-cavalier-black transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[13px] text-cavalier-text/60 hover:text-cavalier-black transition-colors"
            >
              Terms of Service
            </a>
          </nav>
        </div>
      </div>

      {/* Closing blue rule — the blade */}
      <div className="h-[3px] bg-cavalier-blue" aria-hidden />
    </footer>
  );
}