import { motion } from "framer-motion";
import Icon3DTile from "./ui/Icon3DTile";
import { Phone, PenTool, Rocket, TrendingUp } from "lucide-react";
import { useReducedMotion } from "../lib/constants";

const STEPS = [
  {
    num: "01",
    title: "Strategy Call",
    desc: "We learn the business, the offers, the current bottlenecks.",
    icon: Phone,
    color: "#5C8AC4",
  },
  {
    num: "02",
    title: "Design & Build",
    desc: "Website, AI agent, and/or ad campaigns get built around the real sales process.",
    icon: PenTool,
    color: "#C8793C",
  },
  {
    num: "03",
    title: "Launch",
    desc: "Everything goes live, tested across devices, zero placeholder content.",
    icon: Rocket,
    color: "#5C8AC4",
  },
  {
    num: "04",
    title: "Optimize",
    desc: "Leads and ad performance get monitored and refined continuously.",
    icon: TrendingUp,
    color: "#C8793C",
  },
];

export default function HowItWorks() {
  const reduced = useReducedMotion();

  return (
    <section id="how-it-works" className="relative py-20 md:py-32 scroll-anchor">
      <div className="absolute inset-0 engineering-grid pointer-events-none opacity-50" />

      <div className="relative max-w-content mx-auto px-6 md:px-12">
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.4 }}
          className="mono-label mb-3"
        >
          [ PROCESS ]
        </motion.div>
        <motion.h2
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight max-w-2xl"
        >
          How It Works
        </motion.h2>

        <div className="mt-12 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col gap-4"
              >
                <Icon3DTile icon={Icon} color={step.color} />
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                    {step.num}
                  </span>
                  <h3 className="font-display font-medium text-text-heading text-lg tracking-tight mt-1">
                    {step.title}
                  </h3>
                </div>
                <p className="font-body text-sm text-text-body leading-relaxed">
                  {step.desc}
                </p>

                {/* Connector arrow */}
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-7 -right-2 text-accent-blueline/30">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8 L12 8 M8 4 L12 8 L8 12" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                    </svg>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
