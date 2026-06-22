import { Instagram } from "lucide-react";
import BrandLockup from "./BrandLockup";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { buildWhatsAppLink } from "../lib/whatsapp";

const INSTAGRAM_URL = "https://www.instagram.com/shivansh.js/";

export default function Footer() {
  return (
    <footer className="relative border-t border-border-hairline py-12 md:py-16">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center gap-6">
          <BrandLockup size="lg" />

          <p className="font-body text-sm text-text-muted max-w-md">
            Engineering growth systems for modern businesses, from Indore, India.
          </p>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-body text-sm text-text-body hover:text-text-heading transition-colors"
            >
              <WhatsAppIcon size={15} className="text-text-muted" />
              WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-body text-sm text-text-body hover:text-text-heading transition-colors"
            >
              <Instagram size={15} className="text-text-muted" strokeWidth={1.5} />
              Instagram
            </a>
            <a
              href="#"
              className="font-body text-sm text-text-muted hover:text-text-body transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="font-body text-sm text-text-muted hover:text-text-body transition-colors"
            >
              Terms
            </a>
          </div>

          <div className="mt-4 pt-6 border-t border-border-hairline w-full max-w-xs">
            <p className="font-mono text-[0.65rem] uppercase tracking-widest text-text-muted/60">
              © {new Date().getFullYear()} Nexora Labs — by Shivansh
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
