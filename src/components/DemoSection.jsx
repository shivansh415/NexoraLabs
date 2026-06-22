import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Play, MessageCircle, Phone, Calendar, Check, ArrowRight } from "lucide-react";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import GlassCard from "./ui/GlassCard";
import { useReducedMotion } from "../lib/constants";

const WORKFLOW_STEPS = [
  {
    icon: MessageCircle,
    title: "Lead Messages on WhatsApp",
    desc: "Customer inquires about a property listing at any hour",
    color: "#25D366",
  },
  {
    icon: WhatsAppIcon,
    title: "AI Agent Replies Instantly",
    desc: "Qualifies the lead — asks for name, budget, timeline",
    color: "#C8793C",
  },
  {
    icon: Calendar,
    title: "Site Visit Booked Automatically",
    desc: "Checks availability, schedules the visit, syncs to your calendar",
    color: "#5C8AC4",
  },
  {
    icon: Check,
    title: "You Get a Qualified Lead",
    desc: "Hot lead routed to your phone with full context — ready to close",
    color: "#C8793C",
  },
];

const DEMO_MESSAGES = [
  { sender: "customer", text: "Hi, interested in your 3BHK in Vijay Nagar. Is it available?" },
  { sender: "ai", text: "Yes, it's available! ✨ May I know your name and budget range?" },
  { sender: "customer", text: "Raj, looking around ₹85L." },
  { sender: "ai", text: "Great, Raj! That fits perfectly. Would you like a site visit this Saturday?" },
  { sender: "customer", text: "Yes, Saturday morning works." },
  { sender: "ai", text: "Booked! 📅 Saturday 11 AM. Our team will confirm shortly. Anything else you'd like to know?" },
];

export default function DemoSection() {
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [visibleMsgs, setVisibleMsgs] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  const handlePlay = () => {
    setPlaying(true);
    setVisibleMsgs(0);
    setIsTyping(false);
  };

  useEffect(() => {
    if (!playing) return;
    if (visibleMsgs >= DEMO_MESSAGES.length) {
      setIsTyping(false);
      return;
    }
    const next = DEMO_MESSAGES[visibleMsgs];
    if (next.sender === "ai") {
      setIsTyping(true);
      const t = setTimeout(() => {
        setIsTyping(false);
        setVisibleMsgs((c) => c + 1);
      }, reduced ? 100 : 1100);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setVisibleMsgs((c) => c + 1), reduced ? 100 : 600);
      return () => clearTimeout(t);
    }
  }, [visibleMsgs, playing, reduced]);

  return (
    <section id="demo" className="relative py-20 md:py-32 scroll-anchor overflow-hidden">
      <div className="absolute inset-0 engineering-grid pointer-events-none opacity-40" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-accent-copper/6 blur-[120px] pointer-events-none" />

      <div className="relative max-w-content mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="mono-label mb-3"
          >
            [ LIVE DEMO ]
          </motion.div>
          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight"
          >
            See The AI Agent In Action
          </motion.h2>
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 font-body text-text-body text-base max-w-xl mx-auto"
          >
            Watch how a 2 AM property inquiry becomes a booked site visit — without you lifting a finger.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Phone mockup with demo */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Phone frame */}
              <div className="rounded-[2rem] border border-border-hairline bg-bg-surface/90 backdrop-blur-lg overflow-hidden shadow-card">
                {/* WhatsApp-style header */}
                <div className="flex items-center gap-3 px-4 py-3 bg-bg-surface-2 border-b border-border-hairline">
                  <div className="w-9 h-9 rounded-full bg-accent-copper/20 flex items-center justify-center">
                    <span className="font-display font-medium text-accent-copper text-sm">AI</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-body text-sm text-text-heading font-medium">AI Assistant</div>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                      <span className="text-[0.65rem] text-[#25D366]">online</span>
                    </div>
                  </div>
                </div>

                {/* Chat area */}
                <div className="px-4 py-5 min-h-[320px] max-h-[320px] overflow-y-auto flex flex-col gap-2.5">
                  {!playing && (
                    <div className="flex flex-col items-center justify-center h-[280px] gap-4">
                      <button
                        onClick={handlePlay}
                        className="w-16 h-16 rounded-full bg-accent-copper flex items-center justify-center shadow-lg shadow-accent-copper/30 hover:scale-105 transition-transform"
                        aria-label="Play demo"
                      >
                        <Play size={24} className="text-white ml-1" fill="currentColor" />
                      </button>
                      <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                        Tap to play conversation
                      </span>
                    </div>
                  )}

                  <AnimatePresence mode="popLayout">
                    {playing && DEMO_MESSAGES.slice(0, visibleMsgs).map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${msg.sender === "customer" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[78%] px-3 py-2 rounded-2xl text-sm font-body leading-snug ${
                            msg.sender === "customer"
                              ? "bg-bg-surface-2 text-text-heading rounded-br-md"
                              : "bg-[#1f3a2e] text-[#e1f0e4] rounded-bl-md"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {playing && isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-[#1f3a2e] px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Input bar (decorative) */}
                <div className="px-4 py-3 bg-bg-surface-2 border-t border-border-hairline flex items-center gap-2">
                  <div className="flex-1 px-3 py-2 rounded-full bg-bg-surface border border-border-hairline">
                    <span className="text-xs text-text-muted font-body">Message</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#25D366]/80 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                      <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              {playing && visibleMsgs >= DEMO_MESSAGES.length && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full bg-accent-copper text-white shadow-lg shadow-accent-copper/30"
                >
                  <Check size={14} strokeWidth={3} />
                  <span className="font-body text-xs font-medium">Visit booked automatically</span>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Right: Workflow steps */}
          <div className="flex flex-col gap-4">
            {WORKFLOW_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={i}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <GlassCard className="p-4 flex items-start gap-4">
                    <div
                      className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center border"
                      style={{
                        background: `${step.color}15`,
                        borderColor: `${step.color}30`,
                      }}
                    >
                      <Icon size={20} style={{ color: step.color }} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-text-muted">
                          Step {String(i + 1).padStart(2, "0")}
                        </span>
                        {i < WORKFLOW_STEPS.length - 1 && (
                          <ArrowRight size={12} className="text-text-muted/40" />
                        )}
                      </div>
                      <h3 className="font-body font-medium text-text-heading text-sm">
                        {step.title}
                      </h3>
                      <p className="font-body text-xs text-text-body mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
