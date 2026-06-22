import { motion } from "framer-motion";
import { useState } from "react";

const cornerBase = "absolute w-3.5 h-3.5 border-accent-blueline opacity-0 transition-opacity duration-300 pointer-events-none";

export default function GlassCard({
  children,
  className = "",
  hover = true,
  rounded = "rounded-2xl",
  onClick,
  as: Tag = "div",
  ...rest
}) {
  const [isHovered, setIsHovered] = useState(false);

  const showTicks = isHovered || !hover;

  const motionProps = hover
    ? {
        whileHover: { y: -4 },
        transition: { type: "spring", stiffness: 300, damping: 20 },
        onHoverStart: () => setIsHovered(true),
        onHoverEnd: () => setIsHovered(false),
        onFocus: () => setIsHovered(true),
        onBlur: () => setIsHovered(false),
      }
    : {};

  return (
    <motion.div
      className={`relative bg-bg-surface/90 backdrop-blur-lg border border-border-hairline ${rounded} ${className}`}
      {...motionProps}
      {...rest}
    >
      {/* Corner tick marks */}
      <div className={`${cornerBase} top-2 left-2 border-t border-l ${showTicks ? "opacity-60" : ""}`} />
      <div className={`${cornerBase} top-2 right-2 border-t border-r ${showTicks ? "opacity-60" : ""}`} />
      <div className={`${cornerBase} bottom-2 left-2 border-b border-l ${showTicks ? "opacity-60" : ""}`} />
      <div className={`${cornerBase} bottom-2 right-2 border-b border-r ${showTicks ? "opacity-60" : ""}`} />
      <Tag className="relative z-10">{children}</Tag>
    </motion.div>
  );
}
