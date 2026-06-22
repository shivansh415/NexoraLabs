import { motion } from "framer-motion";
import { Zap, Filter, TrendingUp, Minus, Clock } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import { useReducedMotion } from "../lib/constants";

const OUTCOMES = [
  { icon: Zap, text: "Faster response time on every inquiry" },
  { icon: Filter, text: "More qualified leads, less manual filtering" },
  { icon: TrendingUp, text: "Higher conversion from ad spend to booked visits" },
  { icon: Minus, text: "Less repetitive manual work for the team" },
  { icon: Clock, text: "24/7 availability without hiring a night-shift" },
];

export default function Results() {
  const reduced = useReducedMotion();

  return (
    <section id="results" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.4 }}
          className="mono-label mb-3"
        >
          [ OUTCOMES ]
        </motion.div>
        <motion.h2
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight max-w-2xl"
        >
          What Changes When The System Is Live
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {OUTCOMES.map((outcome, i) => {
            const Icon = outcome.icon;
            return (
              <motion.div
                key={i}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <GlassCard className="p-5 h-full">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-accent-blueline/10 border border-accent-blueline/20">
                      <Icon size={18} className="text-accent-blueline" strokeWidth={1.5} />
                    </div>
                    <p className="font-body text-sm text-text-heading leading-relaxed pt-1.5">
                      {outcome.text}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}

          {/* Placeholder card for future testimonials */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: OUTCOMES.length * 0.08 }}
          >
            <div className="p-5 h-full rounded-2xl border border-dashed border-border-hairline bg-bg-surface/30 flex items-center justify-center min-h-[88px]">
              <span className="font-mono text-xs uppercase tracking-widest text-text-muted text-center">
                Client testimonials — coming soon
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
