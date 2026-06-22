import { motion } from "framer-motion";
import { Check } from "lucide-react";
import BlueprintSchematic from "./BlueprintSchematic";
import { useReducedMotion } from "../lib/constants";

const VALUES = [
  "One team, not five freelancers — website, ads, and AI agents built to work together.",
  "Real, custom-built UI — not a templated AI-generated site.",
  "We run our own AI agents to run our own studio — this site's WhatsApp button is the proof, not just the pitch.",
  "Direct access to your builder on WhatsApp — not a ticket queue.",
];

export default function WhyNexoraLabs() {
  const reduced = useReducedMotion();

  return (
    <section id="why-nexora" className="relative py-20 md:py-32 scroll-anchor">
      <div className="absolute inset-0 engineering-grid-lg pointer-events-none opacity-40" />

      <div className="relative max-w-content mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: values */}
          <div>
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.4 }}
              className="mono-label mb-3"
            >
              [ WHY NEXORA LABS ]
            </motion.div>
            <motion.h2
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-medium text-text-heading text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight"
            >
              Not an agency. A build team that runs its own systems.
            </motion.h2>

            <div className="mt-8 flex flex-col gap-4">
              {VALUES.map((value, i) => (
                <motion.div
                  key={i}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 mt-0.5 w-6 h-6 rounded-md flex items-center justify-center bg-accent-copper/15 border border-accent-copper/25">
                    <Check size={13} className="text-accent-copper" strokeWidth={2.5} />
                  </div>
                  <p className="font-body text-sm md:text-base text-text-body leading-relaxed">
                    {value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: system diagram */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl border border-border-hairline bg-bg-surface/60 backdrop-blur-sm"
          >
            <div className="mono-label mb-6 text-center">
              [ INPUTS → SYSTEM ]
            </div>
            <BlueprintSchematic variant="why" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
