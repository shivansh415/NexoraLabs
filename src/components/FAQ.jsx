import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import { FAQ_ITEMS, useReducedMotion } from "../lib/constants";

export default function FAQ() {
  const reduced = useReducedMotion();

  return (
    <section id="faq" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.4 }}
              className="mono-label mb-3"
            >
              [ FAQ ]
            </motion.div>
            <motion.h2
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-medium text-text-heading text-3xl md:text-4xl lg:text-5xl tracking-tight"
            >
              Questions, answered.
            </motion.h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={i} item={item} index={i} reduced={reduced} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ item, index, reduced }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <GlassCard hover={false} rounded="rounded-2xl" className="overflow-hidden">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between gap-4 p-5 text-left"
          aria-expanded={open}
        >
          <div className="flex items-start gap-3">
            <span className="font-mono text-xs text-text-muted pt-0.5 shrink-0">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-body text-text-heading text-sm md:text-base font-medium">
              {item.q}
            </span>
          </div>
          <motion.div
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.2 }}
            className="shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-text-muted"
          >
            <Plus size={16} />
          </motion.div>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="px-5 pb-5 pl-12 font-body text-sm text-text-body leading-relaxed">
                {item.a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </motion.div>
  );
}
