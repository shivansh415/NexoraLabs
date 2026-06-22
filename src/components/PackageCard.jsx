import { motion } from "framer-motion";
import { useState } from "react";
import { Rocket, TrendingUp, Boxes, Check, Star } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import Icon3DTile from "./ui/Icon3DTile";
import Button from "./ui/Button";
import { useReducedMotion } from "../lib/constants";

const ICON_MAP = {
  rocket: Rocket,
  "trending-up": TrendingUp,
  boxes: Boxes,
};

const ICON_COLORS = {
  foundation: "#5C8AC4",
  growth: "#C8793C",
  custom: "#5C8AC4",
};

export default function PackageCard({ pkg, onQuoteOpen, reduced }) {
  const Icon = ICON_MAP[pkg.icon];
  const color = ICON_COLORS[pkg.id];
  const [hovered, setHovered] = useState(false);

  const glowOpacity = (pkg.popular ? 0.55 : 0) + (hovered ? 0.45 : 0);

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={pkg.popular ? "lg:-mt-4" : ""}
    >
      <GlassCard
        className={`p-6 md:p-7 h-full flex flex-col ${
          pkg.popular ? "border-accent-copper/40 shadow-glow" : ""
        }`}
        hover={!pkg.popular}
      >
        {pkg.popular && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-copper text-white text-[0.65rem] font-mono uppercase tracking-widest">
              <Star size={10} fill="currentColor" />
              Most Popular
            </div>
          </div>
        )}

        {/* Icon */}
        <div className="mb-5">
          <Icon3DTile icon={Icon} color={color} size="sm" />
        </div>

        <h3 className="font-display font-medium text-text-heading text-2xl tracking-tight">
          {pkg.name}
        </h3>
        {pkg.tagline && (
          <p className={`font-body text-sm mt-1 ${
            pkg.isCustom ? "text-text-heading" : "text-text-muted"
          }`}>
            {pkg.tagline}
          </p>
        )}

        {/* Pricing block — most prominent element after the title */}
        <div className="relative mt-5 mb-6">
          {/* Subtle orange glow matching the CTA color */}
          <motion.div
            aria-hidden
            initial={false}
            animate={{ opacity: glowOpacity }}
            transition={{ duration: 0.3 }}
            className="absolute -inset-x-5 -inset-y-3 rounded-3xl pointer-events-none"
            style={{
              background:
                "radial-gradient(closest-side, rgba(200,121,60,0.28), transparent 80%)",
            }}
          />
          <div className="relative">
            {pkg.pricePrefix && (
              <div className="mono-label mb-1.5">{pkg.pricePrefix}</div>
            )}
            <div className="flex items-baseline gap-2 flex-wrap">
              <motion.span
                animate={reduced ? {} : { scale: hovered ? 1.03 : 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="font-display font-medium text-text-heading text-4xl md:text-5xl leading-none tracking-tight"
              >
                {pkg.priceAmount}
              </motion.span>
              {pkg.priceUnit && (
                <span className="mono-label">{pkg.priceUnit}</span>
              )}
            </div>
            <div className="font-body text-sm text-accent-copper-light/80 mt-2">
              {pkg.priceSub}
            </div>
            <p className="font-body text-xs text-text-muted mt-2.5 leading-relaxed">
              {pkg.priceLabel}
            </p>
          </div>
        </div>

        {/* Hairline divider separating pricing from features */}
        <div className="h-px bg-border-hairline mb-5" />

        {/* Features */}
        <ul className="flex flex-col gap-2.5 mb-6 flex-1">
          {pkg.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <Check size={14} className="text-accent-copper shrink-0 mt-0.5" strokeWidth={2.5} />
              <span className="font-body text-sm text-text-body leading-relaxed">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Button
          variant={pkg.popular ? "primary" : "outline"}
          size="md"
          onClick={() => onQuoteOpen(pkg.id)}
          className="w-full"
        >
          {pkg.cta}
        </Button>
      </GlassCard>
    </motion.div>
  );
}
