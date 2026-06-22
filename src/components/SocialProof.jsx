import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import { useReducedMotion } from "../lib/constants";

const CONVOS = [
  {
    role: "Customer · 11:42 PM",
    msgs: [
      { sender: "customer", text: "Saw your 4BHK listing. Still available?" },
      { sender: "ai", text: "Yes! Want to book a site visit tomorrow?" },
      { sender: "customer", text: "Yes, 4 PM works." },
      { sender: "ai", text: "Booked! 📅 Tomorrow 4 PM. See you there." },
    ],
    tag: "11 PM inquiry → booked visit",
  },
  {
    role: "Customer · Sunday",
    msgs: [
      { sender: "customer", text: "Budget is ₹60L for 2BHK. Any options?" },
      { sender: "ai", text: "Yes! 2 options in your range. Sending details now." },
      { sender: "customer", text: "Great, when can I see them?" },
      { sender: "ai", text: "I can arrange both visits this Saturday. Shall I?" },
    ],
    tag: "Sunday lead → 2 visits scheduled",
  },
  {
    role: "Customer · Hindi",
    msgs: [
      { sender: "customer", text: "Flipkart wale building me flat hai kya?" },
      { sender: "ai", text: "Haan ji, 3BHK available hai. Aapka budget kya hai?" },
      { sender: "customer", text: "70 lakh tak." },
      { sender: "ai", text: "Perfect! Visit book karein? Saturday morning suitable hai?" },
    ],
    tag: "Hindi inquiry → qualified in Hinglish",
  },
];

const TESTIMONIALS = [
  {
    name: "Real Estate Developer",
    location: "Indore",
    text: "We stopped losing leads after hours. The AI agent books site visits while we sleep.",
    rating: 5,
  },
  {
    name: "Property Consultant",
    location: "Mumbai",
    text: "Response time went from hours to seconds. Our conversion rate on WhatsApp doubled.",
    rating: 5,
  },
  {
    name: "Real Estate Agency",
    location: "Pune",
    text: "The AI handles Hindi and English naturally. No more missed inquiries on weekends.",
    rating: 5,
  },
];

export default function SocialProof() {
  const reduced = useReducedMotion();

  return (
    <section id="social-proof" className="relative py-20 md:py-32 scroll-anchor">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4 }}
            className="mono-label mb-3"
          >
            [ SOCIAL PROOF ]
          </motion.div>
          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-medium text-text-heading text-3xl md:text-5xl tracking-tight"
          >
            Real Conversations. Real Results.
          </motion.h2>
        </div>

        {/* WhatsApp conversation cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {CONVOS.map((convo, i) => (
            <motion.div
              key={i}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-5 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-border-hairline">
                  <div className="w-8 h-8 rounded-full bg-accent-copper/20 flex items-center justify-center">
                    <span className="font-display font-medium text-accent-copper text-xs">AI</span>
                  </div>
                  <div>
                    <div className="font-body text-xs text-text-heading font-medium">{convo.role}</div>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                      <span className="text-[0.6rem] text-[#25D366]">automated</span>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex flex-col gap-2 flex-1">
                  {convo.msgs.map((msg, j) => (
                    <div
                      key={j}
                      className={`max-w-[85%] px-2.5 py-1.5 rounded-xl text-xs font-body leading-snug ${
                        msg.sender === "customer"
                          ? "self-end bg-bg-surface-2 text-text-heading rounded-br-md"
                          : "self-start bg-[#1f3a2e] text-[#e1f0e4] rounded-bl-md"
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                </div>

                {/* Tag */}
                <div className="mt-4 pt-3 border-t border-border-hairline">
                  <span className="font-mono text-[0.6rem] uppercase tracking-widest text-accent-copper">
                    → {convo.tag}
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Testimonial placeholders */}
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-6 h-full flex flex-col gap-4">
                <Quote size={20} className="text-accent-copper/40" />
                <p className="font-body text-sm text-text-body leading-relaxed flex-1">
                  "{t.text}"
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-border-hairline">
                  <div>
                    <div className="font-body text-xs font-medium text-text-heading">{t.name}</div>
                    <div className="font-body text-xs text-text-muted">{t.location}</div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} size={11} className="text-accent-copper" fill="currentColor" />
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center mt-8 font-mono text-[0.65rem] uppercase tracking-widest text-text-muted/60">
          Testimonials shown are illustrative — real client names and logos coming soon
        </p>
      </div>
    </section>
  );
}
