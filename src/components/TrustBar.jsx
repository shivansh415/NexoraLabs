import { motion } from "framer-motion";
import { useReducedMotion } from "../lib/constants";

/* ── Brand SVG Logos ──────────────────────────────────────────────── */

const OpenAILogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.843-3.369 2.02-1.168a.076.076 0 0 1 .071 0l4.83 2.786a4.494 4.494 0 0 1-.676 8.108v-5.678a.79.79 0 0 0-.402-.679zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08-4.778 2.758a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
  </svg>
);

const GeminiLogo = () => (
  <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5">
    <defs>
      <linearGradient id="geminiGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="50%" stopColor="#9B59F5" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>
    <path
      d="M14 2C14 2 14 10.5 6 14C14 17.5 14 26 14 26C14 26 14 17.5 22 14C14 10.5 14 2 14 2Z"
      fill="url(#geminiGrad)"
    />
  </svg>
);

const ElevenLabsLogo = () => (
  <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
    <rect x="2" y="2" width="6" height="20" rx="1.5" />
    <rect x="10" y="6" width="6" height="16" rx="1.5" />
    <rect x="18" y="10" width="4" height="12" rx="1.5" />
  </svg>
);

const WhatsAppLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
    <path
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
      fill="#25D366"
    />
  </svg>
);

const GoogleCalendarLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
    <rect x="2" y="4" width="20" height="18" rx="2" fill="white" />
    <rect x="2" y="4" width="20" height="5" rx="2" fill="#4285F4" />
    <rect x="2" y="9" width="20" height="13" rx="0" fill="white" />
    <rect x="2" y="4" width="20" height="18" rx="2" stroke="#DADCE0" strokeWidth="1" fill="none" />
    <path d="M7 3v3M17 3v3" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" />
    <text x="12" y="19" textAnchor="middle" fontSize="7" fontWeight="700" fill="#EA4335" fontFamily="sans-serif">31</text>
  </svg>
);

const GoogleSheetsLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
    <rect x="3" y="1" width="14" height="18" rx="1.5" fill="#34A853" />
    <path d="M17 1l4 4h-4V1z" fill="#1E8E3E" />
    <rect x="5" y="7" width="10" height="1.2" rx="0.6" fill="white" opacity="0.8" />
    <rect x="5" y="10" width="10" height="1.2" rx="0.6" fill="white" opacity="0.8" />
    <rect x="5" y="13" width="7" height="1.2" rx="0.6" fill="white" opacity="0.8" />
  </svg>
);

const N8nLogo = () => (
  <svg viewBox="0 0 40 24" fill="none" className="w-7 h-5">
    <text x="0" y="18" fontSize="16" fontWeight="800" fill="#EA4B71" fontFamily="monospace">n8n</text>
  </svg>
);

const LOGOS = [
  { name: "OpenAI",            Icon: OpenAILogo,         bg: "#000000" },
  { name: "Google Gemini",     Icon: GeminiLogo,         bg: "#1a1a2e" },
  { name: "ElevenLabs",        Icon: ElevenLabsLogo,     bg: "#111111" },
  { name: "WhatsApp",          Icon: WhatsAppLogo,       bg: "#075E54" },
  { name: "Google Calendar",   Icon: GoogleCalendarLogo, bg: "#ffffff" },
  { name: "Google Sheets",     Icon: GoogleSheetsLogo,   bg: "#ffffff" },
  { name: "n8n",               Icon: N8nLogo,            bg: "#1a1a1a" },
];

export default function TrustBar() {
  const reduced = useReducedMotion();

  return (
    <section className="relative py-10 md:py-12 border-y border-border-hairline">
      <div className="max-w-content mx-auto px-6 md:px-12">
        <motion.p
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center font-mono text-[0.65rem] uppercase tracking-widest text-text-muted mb-6"
        >
          Powered By Industry-Leading Tools
        </motion.p>
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 md:gap-x-12"
        >
          {LOGOS.map(({ name, Icon, bg }) => (
            <div
              key={name}
              className="flex items-center gap-2.5 opacity-55 hover:opacity-100 transition-opacity duration-300"
            >
              <span
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm"
                style={{ background: bg }}
              >
                <Icon />
              </span>
              <span className="font-display text-sm md:text-base text-text-body tracking-tight">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
