import { motion } from "framer-motion";
import { Code, Layers, MessageCircle, Phone, Target } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import Icon3DTile from "./ui/Icon3DTile";
import { SERVICES, useReducedMotion } from "../lib/constants";

const ICON_MAP = {
  code: Code,
  layers: Layers,
  "message-circle": MessageCircle,
  phone: Phone,
  target: Target,
};

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = (reduced) => ({
  hidden: reduced ? { opacity: 1 } : { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
});

export default function ServicesGrid() {
  const reduced = useReducedMotion();

  return (
    <section id="services" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-12 md:mb-16">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="mono-label mb-3"
          >
            [ SERVICES ]
          </motion.div>
          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight max-w-2xl"
          >
            Five services. One system built to grow your business.
          </motion.h2>
        </div>

        {/* Service cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div key={service.title} variants={itemVariants(reduced)}>
                <GlassCard className="p-6 h-full flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <Icon3DTile icon={Icon} color={service.color} />
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest text-text-muted mt-1">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-medium text-text-heading text-xl tracking-tight">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-text-body leading-relaxed">
                    {service.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
