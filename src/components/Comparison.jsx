import { motion } from "framer-motion";
import { Check, X, Clock, Zap, Users, Bot, Phone, MessageSquare, Calendar, BarChart3 } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import { useReducedMotion } from "../lib/constants";

const ROWS = [
  { label: "Response time", traditional: "Hours to days", nexora: "Under 5 seconds", icon: Clock },
  { label: "Availability", traditional: "Business hours only", nexora: "24/7, every day", icon: Zap },
  { label: "Lead qualification", traditional: "Manual, inconsistent", nexora: "Automatic, consistent", icon: Users },
  { label: "Follow-ups", traditional: "Forgotten or delayed", nexora: "Automated sequences", icon: MessageSquare },
  { label: "Site visit booking", traditional: "Back-and-forth calls", nexora: "Self-scheduled, synced to calendar", icon: Calendar },
  { label: "Call handling", traditional: "Missed calls = missed leads", nexora: "AI voice agent answers every call", icon: Phone },
  { label: "Lead insights", traditional: "Gut feel", nexora: "Data-driven dashboard", icon: BarChart3 },
  { label: "Cost", traditional: "Full-time hire(s)", nexora: "Fraction of a salary", icon: Bot },
];

export default function Comparison() {
  const reduced = useReducedMotion();

  return (
    <section id="comparison" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="mono-label mb-3"
          >
            [ COMPARISON ]
          </motion.div>
          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight"
          >
            Traditional Team vs Nexora AI
          </motion.h2>
        </div>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard hover={false} className="overflow-hidden p-0">
            {/* Header row */}
            <div className="grid grid-cols-[1.5fr_1fr_1fr] md:grid-cols-[2fr_1.5fr_1.5fr]">
              <div className="p-4 md:p-6" />
              <div className="p-4 md:p-6 border-l border-border-hairline text-center">
                <div className="flex items-center justify-center gap-2">
                  <Users size={16} className="text-text-muted" />
                  <span className="font-display font-medium text-text-muted text-sm md:text-base">Traditional Team</span>
                </div>
              </div>
              <div className="p-4 md:p-6 border-l border-border-hairline text-center bg-accent-copper/5">
                <div className="flex items-center justify-center gap-2">
                  <Bot size={16} className="text-accent-copper" />
                  <span className="font-display font-medium text-accent-copper text-sm md:text-base">Nexora AI</span>
                </div>
              </div>
            </div>

            {/* Data rows */}
            {ROWS.map((row, i) => {
              const Icon = row.icon;
              return (
                <motion.div
                  key={i}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className={`grid grid-cols-[1.5fr_1fr_1fr] md:grid-cols-[2fr_1.5fr_1.5fr] border-t border-border-hairline ${
                    i % 2 === 1 ? "bg-bg-surface/30" : ""
                  }`}
                >
                  <div className="p-4 md:p-5 flex items-center gap-3">
                    <Icon size={15} className="text-text-muted shrink-0" strokeWidth={1.5} />
                    <span className="font-body text-xs md:text-sm text-text-body">{row.label}</span>
                  </div>
                  <div className="p-4 md:p-5 border-l border-border-hairline flex items-center gap-2">
                    <X size={14} className="text-red-400/60 shrink-0" strokeWidth={2.5} />
                    <span className="font-body text-xs md:text-sm text-text-muted">{row.traditional}</span>
                  </div>
                  <div className="p-4 md:p-5 border-l border-border-hairline bg-accent-copper/5 flex items-center gap-2">
                    <Check size={14} className="text-accent-copper shrink-0" strokeWidth={2.5} />
                    <span className="font-body text-xs md:text-sm text-text-heading">{row.nexora}</span>
                  </div>
                </motion.div>
              );
            })}
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
