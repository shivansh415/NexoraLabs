import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { Play, Zap, Filter, CalendarCheck } from "lucide-react";
import Button from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { useReducedMotion } from "../lib/constants";

const TRUST_BULLETS = [
  { icon: Zap, text: "Replies in under 5 seconds" },
  { icon: Filter, text: "Qualifies leads automatically" },
  { icon: CalendarCheck, text: "Books site visits 24/7" },
];

export default function Hero() {
  const reduced = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glowX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const glowY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const glowBg = useTransform(
    [glowX, glowY],
    ([xv, yv]) =>
      `radial-gradient(600px circle at ${xv * 100}% ${yv * 50}%, rgba(200, 121, 60, 0.10), transparent 70%), radial-gradient(500px circle at ${(1 - xv) * 100}% ${yv * 80}%, rgba(92, 138, 196, 0.07), transparent 70%)`
  );

  useEffect(() => {
    if (reduced) return;
    const handleMove = (e) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY, reduced]);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden scroll-anchor"
    >
      {/* Engineering grid background */}
      <div className="absolute inset-0 engineering-grid-lg pointer-events-none" />

      {/* Cursor-reactive glow (desktop) */}
      {!reduced && (
        <motion.div
          className="absolute inset-0 pointer-events-none hidden md:block"
          style={{ background: glowBg }}
        />
      )}

      {/* Static gradient glow for mobile */}
      <div className="absolute inset-0 pointer-events-none md:hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-accent-copper/10 blur-[100px]" />
      </div>

      <div className="relative max-w-content mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col items-center text-center gap-7">
          {/* Mono label */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span className="mono-label">[ AI FRONT DESK FOR REAL ESTATE ]</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] tracking-tighter leading-[1.02] max-w-4xl"
          >
            Capture Every Lead.
            <br />
            <span className="text-accent-copper">Book Every Visit.</span>
            <br />
            <span className="text-text-body text-3xl sm:text-4xl md:text-5xl lg:text-6xl">Automatically.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-text-body text-base md:text-lg leading-relaxed max-w-2xl"
          >
            An AI agent that replies to property inquiries instantly, qualifies buyers, and schedules
            site visits — on WhatsApp, 24/7. Built specifically for real estate businesses in India.
          </motion.p>

          {/* Trust bullets */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {TRUST_BULLETS.map((bullet, i) => {
              const Icon = bullet.icon;
              return (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-accent-copper/15 flex items-center justify-center">
                    <Icon size={11} className="text-accent-copper" strokeWidth={2.5} />
                  </div>
                  <span className="font-body text-sm text-text-heading">{bullet.text}</span>
                </div>
              );
            })}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto mt-2"
          >
            <Button size="lg" icon={<WhatsAppIcon size={18} />} className="w-full sm:w-auto">
              Book a Free Demo
            </Button>
            <button
              onClick={(e) => handleScrollTo(e, "#demo")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-border-hairline text-text-heading font-body font-medium text-base hover:border-accent-blueline hover:bg-bg-surface/60 transition-all group"
            >
              <span className="w-7 h-7 rounded-full bg-accent-copper/15 flex items-center justify-center group-hover:bg-accent-copper/25 transition-colors">
                <Play size={12} className="text-accent-copper ml-0.5" fill="currentColor" />
              </span>
              Watch Live Demo
            </button>
          </motion.div>

          {/* Social proof line */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-3 mt-2"
          >
            <div className="flex -space-x-2">
              {["#5C8AC4", "#C8793C", "#5C8AC4", "#C8793C"].map((c, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border-2 border-bg-base flex items-center justify-center text-[0.6rem] font-mono text-white"
                  style={{ background: c }}
                >
                  {["R", "A", "S", "P"][i]}
                </div>
              ))}
            </div>
            <span className="font-body text-xs text-text-muted">
              Trusted by real estate teams across India
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
