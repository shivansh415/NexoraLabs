import { motion } from "framer-motion";
import { X, Check, Clock, Zap, Filter, Repeat, CalendarCheck, PhoneMissed } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import { useReducedMotion } from "../lib/constants";

const BEFORE = [
  { icon: PhoneMissed, text: "Leads missed after hours" },
  { icon: Clock, text: "Slow manual responses" },
  { icon: Repeat, text: "Repetitive follow-ups by hand" },
];

const AFTER = [
  { icon: Zap, text: "Instant response, 24/7" },
  { icon: Filter, text: "Leads qualified automatically" },
  { icon: Repeat, text: "Automated follow-up sequences" },
  { icon: CalendarCheck, text: "Site visits booked on autopilot" },
];

export default function BeforeAfter() {
  const reduced = useReducedMotion();

  return (
    <section id="before-after" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="mono-label mb-3"
          >
            [ THE TRANSFORMATION ]
          </motion.div>
          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight"
          >
            Before vs After Nexora
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto">
          {/* Before */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hover={false} className="p-6 md:p-8 h-full border-red-500/15">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <X size={16} className="text-red-400/80" strokeWidth={2.5} />
                </span>
                <h3 className="font-display font-medium text-text-heading text-xl tracking-tight">
                  Before
                </h3>
              </div>
              <ul className="flex flex-col gap-4">
                {BEFORE.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.li
                      key={i}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="shrink-0 mt-0.5 w-7 h-7 rounded-lg bg-red-500/8 border border-red-500/15 flex items-center justify-center">
                        <Icon size={14} className="text-red-400/70" strokeWidth={1.5} />
                      </div>
                      <span className="font-body text-sm text-text-body leading-relaxed pt-1">
                        {item.text}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </GlassCard>
          </motion.div>

          {/* After */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <GlassCard hover={false} className="p-6 md:p-8 h-full border-accent-copper/30 shadow-glow">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-8 rounded-lg bg-accent-copper/15 border border-accent-copper/25 flex items-center justify-center">
                  <Check size={16} className="text-accent-copper" strokeWidth={2.5} />
                </span>
                <h3 className="font-display font-medium text-text-heading text-xl tracking-tight">
                  After
                </h3>
                <span className="ml-auto font-mono text-[0.6rem] uppercase tracking-widest text-accent-copper">
                  [ WITH NEXORA ]
                </span>
              </div>
              <ul className="flex flex-col gap-4">
                {AFTER.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.li
                      key={i}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="shrink-0 mt-0.5 w-7 h-7 rounded-lg bg-accent-copper/12 border border-accent-copper/20 flex items-center justify-center">
                        <Icon size={14} className="text-accent-copper" strokeWidth={1.5} />
                      </div>
                      <span className="font-body text-sm text-text-heading leading-relaxed pt-1">
                        {item.text}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
