import { motion } from "framer-motion";
import { PACKAGES, useReducedMotion } from "../lib/constants";
import PackageCard from "./PackageCard";

export default function Packages({ onQuoteOpen }) {
  const reduced = useReducedMotion();

  return (
    <section id="packages" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="mono-label mb-3"
          >
            [ PACKAGES ]
          </motion.div>
          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight"
          >
            Pick Your Starting Point
          </motion.h2>
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 font-body text-text-body text-base max-w-lg mx-auto"
          >
            Start with one service or go full system. Every package is custom-priced based on scope —
            no hidden templates, no cookie-cutter deliverables.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onQuoteOpen={onQuoteOpen} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
