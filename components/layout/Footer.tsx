import { Button } from "@/components/ui/button";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/Wb3bqgdPyBmZnHdTpjzMNY/cavalier-logo-mark-Pe9u6oyKXyZ3knQELqUod4.webp";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="Cavalier Logo" className="w-8 h-8" />
              <span className="font-serif-accent text-lg font-bold text-cavalier-black">
                Cavalier
              </span>
            </div>
            <p className="text-sm text-cavalier-text">
              Premium barbering and salon services in downtown Winnipeg.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-cavalier-black">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="text-cavalier-text hover:text-cavalier-blue transition-colors">Services</a></li>
              <li><a href="#about" className="text-cavalier-text hover:text-cavalier-blue transition-colors">About</a></li>
              <li><a href="#gallery" className="text-cavalier-text hover:text-cavalier-blue transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-cavalier-text hover:text-cavalier-blue transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-semibold text-cavalier-black">Hours</h4>
            <ul className="space-y-2 text-sm text-cavalier-text">
              <li>Mon–Fri: 9 AM – 7 PM</li>
              <li>Sat: 10 AM – 6 PM</li>
              <li>Sun: Closed</li>
            </ul>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <h4 className="font-semibold text-cavalier-black">Ready to Book?</h4>
            <Button
              className="w-full bg-cavalier-blue hover:bg-blue-700 text-white font-medium"
              onClick={() => document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" })}
            >
              Book Now
            </Button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cavalier-text/60">
          <p>&copy; 2026 Cavalier and Textur Hair Design. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cavalier-blue transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cavalier-blue transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
