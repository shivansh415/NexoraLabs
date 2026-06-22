import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { RotateCcw } from "lucide-react";
import { useReducedMotion } from "../lib/constants";

const CONVERSATION = [
  { sender: "customer", text: "Hi, I saw your 3BHK listing in Indore. Is it still available?" },
  { sender: "ai", text: "Yes, it's available! May I know your name and preferred budget range?" },
  { sender: "customer", text: "I'm Raj, budget around ₹85L." },
  { sender: "ai", text: "Great, Raj. Would you like to schedule a site visit this week?" },
  { sender: "customer", text: "Yes, Saturday works." },
  { sender: "ai", text: "Perfect — I've noted Saturday. Our team will confirm the exact time shortly." },
];

export default function ChatMockup() {
  const reduced = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!started) return;

    if (visibleCount >= CONVERSATION.length) {
      setIsTyping(false);
      return;
    }

    const next = CONVERSATION[visibleCount];
    const isAI = next.sender === "ai";

    if (isAI) {
      setIsTyping(true);
      const typeTimer = setTimeout(() => {
        setIsTyping(false);
        setVisibleCount((c) => c + 1);
      }, reduced ? 100 : 1200);
      return () => clearTimeout(typeTimer);
    } else {
      const timer = setTimeout(() => {
        setVisibleCount((c) => c + 1);
      }, reduced ? 100 : 600);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, started, reduced]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [started]);

  const handleReplay = () => {
    setVisibleCount(0);
    setIsTyping(false);
    setStarted(true);
  };

  const isDone = visibleCount >= CONVERSATION.length;

  return (
    <section id="proof" ref={sectionRef} className="relative py-20 md:py-32 scroll-anchor">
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
              [ PROOF — WHATSAPP AI AGENT ]
            </motion.div>
            <motion.h2
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-medium text-text-heading text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight"
            >
              Your AI Front Desk, Live on WhatsApp
            </motion.h2>
            <motion.p
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 font-body text-text-body text-base leading-relaxed max-w-lg"
            >
              Every inquiry gets an instant reply. Every lead gets qualified. Every appointment gets
              booked — 24/7, even when you're asleep. Here's what that looks like in a real
              real-estate conversation.
            </motion.p>
          </div>

          {/* Right: chat mockup */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Phone frame */}
              <div className="rounded-3xl border border-border-hairline bg-bg-surface/90 backdrop-blur-lg overflow-hidden shadow-card">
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
                <div className="px-4 py-5 min-h-[340px] max-h-[340px] overflow-y-auto flex flex-col gap-2.5">
                  <AnimatePresence mode="popLayout">
                    {CONVERSATION.slice(0, visibleCount).map((msg, i) => (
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

                  {/* Typing indicator */}
                  <AnimatePresence>
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex justify-start"
                      >
                        <div className="bg-[#1f3a2e] px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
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

              {/* Replay button */}
              {isDone && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={handleReplay}
                  whileTap={{ scale: 0.95 }}
                  className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-bg-surface-2 border border-border-hairline flex items-center justify-center text-text-muted hover:text-text-heading transition-colors"
                  aria-label="Replay conversation"
                >
                  <RotateCcw size={16} />
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
