import { motion } from "framer-motion";
import { AlertTriangle, Clock, PhoneOff, Repeat, Eye } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import { useReducedMotion } from "../lib/constants";

const PAIN_POINTS = [
  {
    icon: Clock,
    text: "A property inquiry on WhatsApp at 11 PM goes unanswered until morning — and the buyer messages a competitor instead.",
  },
  {
    icon: Eye,
    text: "Ad budget brings traffic to a website that doesn't load fast or convert on mobile.",
  },
  {
    icon: Repeat,
    text: "Following up with every lead manually doesn't scale past a handful of listings.",
  },
  {
    icon: PhoneOff,
    text: "The brand online looks generic next to the property values being sold.",
  },
];

export default function RealEstateSpotlight() {
  const reduced = useReducedMotion();

  return (
    <section id="real-estate" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.4 }}
              className="mono-label mb-3"
            >
              [ NICHE SPOTLIGHT — REAL ESTATE ]
            </motion.div>
            <motion.h2
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-medium text-text-heading text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight"
            >
              Built For How Real Estate Businesses Actually Sell
            </motion.h2>

            <div className="mt-8 flex flex-col gap-3">
              {PAIN_POINTS.map((point, i) => {
                const Icon = point.icon;
                return (
                  <motion.div
                    key={i}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="shrink-0 mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center bg-amber-500/10 border border-amber-500/20">
                      <Icon size={15} className="text-amber-400/80" strokeWidth={1.5} />
                    </div>
                    <p className="font-body text-sm text-text-body leading-relaxed pt-1">
                      {point.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 p-5 rounded-2xl border border-accent-blueline/20 bg-bg-surface/60 backdrop-blur-sm"
            >
              <p className="font-body text-sm md:text-base text-text-heading leading-relaxed">
                We build the website, the ad engine, and the AI front desk together — so every inquiry
                gets answered, every lead gets followed up, and the online presence matches the
                properties being sold.
              </p>
            </motion.div>
          </div>

          {/* Right: floor-plan style abstract graphic */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <FloorPlanGraphic />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloorPlanGraphic() {
  const lineColor = "var(--accent-blueline)";
  const reduced = useReducedMotion();

  return (
    <GlassCard hover={false} className="p-8 aspect-square">
      <svg viewBox="0 0 400 400" className="w-full h-full" role="img" aria-label="Abstract floor plan diagram representing real estate systems">
        {/* Outer border with crosshairs */}
        <g stroke={lineColor} strokeWidth="1" opacity="0.3">
          <line x1="10" y1="10" x2="30" y2="10" />
          <line x1="10" y1="10" x2="10" y2="30" />
          <line x1="370" y1="10" x2="390" y2="10" />
          <line x1="390" y1="10" x2="390" y2="30" />
          <line x1="10" y1="370" x2="10" y2="390" />
          <line x1="10" y1="390" x2="30" y2="390" />
          <line x1="370" y1="390" x2="390" y2="390" />
          <line x1="390" y1="370" x2="390" y2="390" />
        </g>

        {/* Floor plan walls */}
        <motion.path
          d="M 40 40 L 360 40 L 360 200 L 200 200 L 200 360 L 40 360 Z"
          fill="none"
          stroke={lineColor}
          strokeWidth="1.5"
          opacity="0.5"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Inner walls */}
        <motion.path
          d="M 180 40 L 180 180 M 40 180 L 180 180 M 100 180 L 100 360 M 200 280 L 360 280"
          fill="none"
          stroke={lineColor}
          strokeWidth="1"
          strokeDasharray="4 3"
          opacity="0.4"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
        />

        {/* Door gaps */}
        <line x1="180" y1="100" x2="180" y2="140" stroke="var(--bg-surface)" strokeWidth="3" opacity="0.9" />
        <line x1="100" y1="240" x2="100" y2="280" stroke="var(--bg-surface)" strokeWidth="3" opacity="0.9" />

        {/* Room labels */}
        <motion.g
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 1.2 }}
        >
          <text x="110" y="115" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--text-muted)" letterSpacing="1">
            LISTINGS
          </text>
          <text x="70" y="280" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--text-muted)" letterSpacing="1">
            LEADS
          </text>
          <text x="150" y="290" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--text-muted)" letterSpacing="1">
            FOLLOW-UP
          </text>
          <text x="280" y="145" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--text-muted)" letterSpacing="1">
            WEBSITE
          </text>
          <text x="280" y="325" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--text-muted)" letterSpacing="1">
            ADS
          </text>
        </motion.g>

        {/* Dimension lines */}
        <g stroke={lineColor} strokeWidth="0.5" opacity="0.25">
          <line x1="40" y1="380" x2="360" y2="380" />
          <line x1="40" y1="375" x2="40" y2="385" />
          <line x1="360" y1="375" x2="360" y2="385" />
          <line x1="380" y1="40" x2="380" y2="360" />
          <line x1="375" y1="40" x2="385" y2="40" />
          <line x1="375" y1="360" x2="385" y2="360" />
        </g>
      </svg>
    </GlassCard>
  );
}
