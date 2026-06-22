import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { TrendingDown, IndianRupee, AlertTriangle } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import { useReducedMotion } from "../lib/constants";

export default function ROICalculator() {
  const reduced = useReducedMotion();
  const [leads, setLeads] = useState(120);
  const [missedPct, setMissedPct] = useState(40);
  const [commission, setCommission] = useState(50000);

  const { lostRevenue, recoveredRevenue } = useMemo(() => {
    const missedLeads = Math.round((leads * missedPct) / 100);
    const lost = missedLeads * commission;
    const recovered = Math.round(lost * 0.7);
    return { lostRevenue: lost, recoveredRevenue: recovered };
  }, [leads, missedPct, commission]);

  const formatINR = (val) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)} L`;
    if (val >= 1000) return `₹${(val / 1000).toFixed(0)}k`;
    return `₹${val}`;
  };

  return (
    <section id="roi" className="relative py-20 md:py-32 scroll-anchor">
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-red-500/4 blur-[120px] pointer-events-none" />

      <div className="relative max-w-content mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="mono-label mb-3"
          >
            [ REVENUE CALCULATOR ]
          </motion.div>
          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight"
          >
            How Much Are You Losing?
          </motion.h2>
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 font-body text-text-body text-base max-w-lg mx-auto"
          >
            Drag the sliders to see the revenue you're losing from missed leads — and what Nexora can recover.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Inputs */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hover={false} className="p-6 md:p-8 h-full">
              <div className="flex flex-col gap-7">
                <SliderInput
                  label="Leads per month"
                  value={leads}
                  min={10}
                  max={500}
                  step={5}
                  onChange={setLeads}
                  suffix="leads"
                />
                <SliderInput
                  label="Leads missed (after hours / slow response)"
                  value={missedPct}
                  min={0}
                  max={80}
                  step={5}
                  onChange={setMissedPct}
                  suffix="%"
                />
                <SliderInput
                  label="Average commission per deal"
                  value={commission}
                  min={5000}
                  max={500000}
                  step={5000}
                  onChange={setCommission}
                  prefix="₹"
                />
              </div>
            </GlassCard>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hover={false} className="p-6 md:p-8 h-full border-red-500/15 flex flex-col justify-center gap-6">
              {/* Lost revenue */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle size={14} className="text-red-400/70" />
                  <span className="font-mono text-[0.65rem] uppercase tracking-widest text-text-muted">
                    Estimated revenue lost / month
                  </span>
                </div>
                <motion.div
                  key={lostRevenue}
                  initial={reduced ? {} : { opacity: 0.5, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="font-display font-medium text-4xl md:text-5xl text-red-400/90 tracking-tight"
                >
                  {formatINR(lostRevenue)}
                </motion.div>
                <p className="font-body text-xs text-text-muted mt-1.5">
                  {Math.round((leads * missedPct) / 100)} missed leads × {formatINR(commission)} commission
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-border-hairline" />

              {/* Recovered with Nexora */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown size={14} className="text-accent-copper rotate-180" />
                  <span className="font-mono text-[0.65rem] uppercase tracking-widest text-accent-copper">
                    Recoverable with Nexora AI
                  </span>
                </div>
                <motion.div
                  key={recoveredRevenue}
                  initial={reduced ? {} : { opacity: 0.5, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="font-display font-medium text-4xl md:text-5xl text-accent-copper tracking-tight"
                >
                  {formatINR(recoveredRevenue)}
                </motion.div>
                <p className="font-body text-xs text-text-muted mt-1.5">
                  Based on 70% lead recovery with instant AI response + automated follow-ups
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SliderInput({ label, value, min, max, step, onChange, prefix = "", suffix = "" }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="font-body text-sm text-text-body">{label}</label>
        <span className="font-mono text-sm text-text-heading font-medium">
          {prefix}{value.toLocaleString("en-IN")}{suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer bg-bg-surface-2 outline-none accent-accent-copper"
        style={{
          background: `linear-gradient(to right, var(--accent-copper) 0%, var(--accent-copper) ${((value - min) / (max - min)) * 100}%, var(--bg-surface-2) ${((value - min) / (max - min)) * 100}%, var(--bg-surface-2) 100%)`,
        }}
      />
    </div>
  );
}
