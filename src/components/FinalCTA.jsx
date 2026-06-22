import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { useReducedMotion } from "../lib/constants";

const BENEFITS = [
  "See the AI agent reply to a real inquiry",
  "Get a personalized implementation plan",
  "Ask anything — no pressure, no sales script",
];

export default function FinalCTA({ onQuoteOpen }) {
  const reduced = useReducedMotion();

  return (
    <section id="final-cta" className="relative py-20 md:py-32 scroll-anchor overflow-hidden">
      {/* Heavy glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-accent-copper/12 blur-[140px]" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-accent-blueline/8 blur-[100px]" />
      </div>
      <div className="absolute inset-0 engineering-grid-lg pointer-events-none opacity-30" />

      <div className="relative max-w-content mx-auto px-6 md:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span className="mono-label">[ FREE DEMO — NO COMMITMENT ]</span>
          </motion.div>

          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-4xl md:text-6xl lg:text-7xl tracking-tighter leading-[1.05]"
          >
            Stop Losing Leads.
            <br />
            <span className="text-accent-copper">Start Booking Visits.</span>
          </motion.h2>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 font-body text-text-body text-base md:text-lg max-w-lg mx-auto"
          >
            Book a free demo on WhatsApp. See the AI agent handle a real inquiry live, and get a
            personalized plan for your business.
          </motion.p>

          {/* Benefits */}
          <motion.ul
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col gap-2 mt-6 mb-8"
          >
            {BENEFITS.map((b, i) => (
              <li key={i} className="flex items-center justify-center gap-2">
                <Check size={14} className="text-accent-copper shrink-0" strokeWidth={2.5} />
                <span className="font-body text-sm text-text-body">{b}</span>
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col items-center gap-3"
          >
            <Button size="lg" icon={<WhatsAppIcon size={18} />} className="w-full sm:w-auto">
              Book Free Demo on WhatsApp
            </Button>
            <button
              onClick={() => onQuoteOpen()}
              className="font-body text-sm text-text-muted hover:text-accent-blueline transition-colors underline underline-offset-4 decoration-border-hairline"
            >
              Or get a custom quote first
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
