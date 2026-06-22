import { motion } from "framer-motion";
import { Instagram, MapPin } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { buildWhatsAppLink } from "../lib/whatsapp";
import { INSTAGRAM_URL } from "../lib/constants";
import { useReducedMotion } from "../lib/constants";

export default function FounderSection() {
  const reduced = useReducedMotion();

  return (
    <section id="founder" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard hover={false} className="p-8 md:p-12 max-w-3xl mx-auto">
            <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-8 items-center">
              {/* Avatar */}
              <div className="flex justify-center md:justify-start">
                <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-gradient-to-br from-accent-copper/30 to-accent-blueline/20 border border-border-hairline flex items-center justify-center shadow-tile">
                  <span className="font-display font-medium text-3xl md:text-4xl text-text-heading tracking-tight">
                    S
                  </span>
                  {/* Corner ticks */}
                  <span className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-accent-blueline/50" />
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r border-accent-blueline/50" />
                  <span className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l border-accent-blueline/50" />
                  <span className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-accent-blueline/50" />
                </div>
              </div>

              {/* Content */}
              <div className="text-center md:text-left">
                <div className="mono-label mb-2">[ FOUNDER ]</div>
                <h3 className="font-display font-medium text-text-heading text-2xl md:text-3xl tracking-tight">
                  Shivansh Patidar
                </h3>
                <p className="font-body text-sm text-accent-copper mt-0.5 mb-3">
                  Founder, Nexora Labs
                </p>
                <p className="font-body text-sm text-text-body leading-relaxed mb-4">
                  "I built Nexora Labs because I kept seeing real estate businesses lose deals to slow
                  responses and manual processes. We run our own AI agents to run our own studio —
                  this site's WhatsApp button is the proof, not just the pitch. Message me directly
                  and let's build your growth system."
                </p>
                <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                  <span className="flex items-center gap-1.5 font-body text-xs text-text-muted">
                    <MapPin size={12} /> Indore, India
                  </span>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 font-body text-xs text-text-body hover:text-text-heading transition-colors"
                  >
                    <WhatsAppIcon size={13} className="text-accent-copper" /> WhatsApp directly
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 font-body text-xs text-text-body hover:text-text-heading transition-colors"
                  >
                    <Instagram size={13} className="text-accent-copper" /> @shivansh.js
                  </a>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
