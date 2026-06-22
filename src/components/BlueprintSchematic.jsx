import { motion } from "framer-motion";
import { useReducedMotion } from "../lib/constants";

const NODE_TEXT = "var(--text-heading)";
const LINE_COLOR = "var(--accent-blueline)";
const LABEL_COLOR = "var(--text-muted)";

function Crosshair({ x, y, size = 10 }) {
  return (
    <g stroke={LINE_COLOR} strokeWidth="1" opacity="0.5">
      <line x1={x - size / 2} y1={y} x2={x + size / 2} y2={y} />
      <line x1={x} y1={y - size / 2} x2={x} y2={y + size / 2} />
    </g>
  );
}

function DrawLine({ d, delay = 0, reduced }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={LINE_COLOR}
      strokeWidth="1.5"
      strokeDasharray="5 4"
      initial={reduced ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 0.6 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={reduced ? { duration: 0.01 } : { pathLength: { duration: 1, delay, ease: "easeInOut" }, opacity: { duration: 0.3, delay } }}
    />
  );
}

function Node({ x, y, label, sublabel, delay = 0, reduced }) {
  return (
    <motion.g
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={reduced ? { duration: 0.01 } : { duration: 0.4, delay }}
    >
      <circle cx={x} cy={y} r="5" fill={LINE_COLOR} opacity="0.9" />
      <circle cx={x} cy={y} r="9" fill="none" stroke={LINE_COLOR} strokeWidth="1" opacity="0.3" />
      {sublabel ? (
        <text x={x} y={y - 16} textAnchor="middle" className="font-mono" fontSize="9" fill={LABEL_COLOR} letterSpacing="1">
          {sublabel.toUpperCase()}
        </text>
      ) : null}
      <text x={x} y={y + 26} textAnchor="middle" className="font-body" fontSize="13" fontWeight="500" fill={NODE_TEXT}>
        {label}
      </text>
    </motion.g>
  );
}

export default function BlueprintSchematic({ variant = "hero", className = "" }) {
  const reduced = useReducedMotion();

  if (variant === "why") {
    return (
      <svg viewBox="0 0 360 200" className={`w-full h-auto ${className}`} role="img" aria-label="System diagram: your inputs flow into one growth system">
        <Crosshair x={16} y={16} />
        <Crosshair x={344} y={16} />
        <Crosshair x={16} y={184} />
        <Crosshair x={344} y={184} />

        {/* Inputs -> center */}
        <DrawLine d="M 60 50 C 120 50, 140 100, 180 100" delay={0} reduced={reduced} />
        <DrawLine d="M 60 100 L 180 100" delay={0.2} reduced={reduced} />
        <DrawLine d="M 60 150 C 120 150, 140 100, 180 100" delay={0.4} reduced={reduced} />
        <DrawLine d="M 180 100 L 300 100" delay={0.7} reduced={reduced} />

        <Node x={60} y={50} label="" sublabel="Listings" delay={0.9} reduced={reduced} />
        <Node x={60} y={100} label="" sublabel="FAQs" delay={1.0} reduced={reduced} />
        <Node x={60} y={150} label="" sublabel="Sales" delay={1.1} reduced={reduced} />

        <motion.g
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={reduced ? { duration: 0.01 } : { duration: 0.4, delay: 1.2 }}
        >
          <rect x={150} y={86} width={60} height={28} rx="6" fill="none" stroke={LINE_COLOR} strokeWidth="1" opacity="0.4" />
          <text x={180} y={104} textAnchor="middle" className="font-mono" fontSize="9" fill={NODE_TEXT} letterSpacing="1">
            SYSTEM
          </text>
        </motion.g>

        <Node x={300} y={100} label="" sublabel="Clients" delay={1.4} reduced={reduced} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 520 200" className={`w-full h-auto ${className}`} role="img" aria-label="Blueprint diagram: Website leads to AI Agent leads to Qualified Lead leads to Client">
      <Crosshair x={18} y={18} size={12} />
      <Crosshair x={502} y={18} size={12} />
      <Crosshair x={18} y={182} size={12} />
      <Crosshair x={502} y={182} size={12} />

      {/* Connecting lines */}
      <DrawLine d="M 80 100 L 210 100" delay={0.2} reduced={reduced} />
      <DrawLine d="M 260 100 L 360 100" delay={0.6} reduced={reduced} />
      <DrawLine d="M 410 100 L 490 100" delay={1.0} reduced={reduced} />

      {/* Nodes */}
      <Node x={80} y={100} label="Website" sublabel="01" delay={0} reduced={reduced} />
      <Node x={235} y={100} label="AI Agent" sublabel="02" delay={0.5} reduced={reduced} />
      <Node x={385} y={100} label="Qualified Lead" sublabel="03" delay={0.9} reduced={reduced} />
      <Node x={490} y={100} label="Client" sublabel="04" delay={1.3} reduced={reduced} />
    </svg>
  );
}
