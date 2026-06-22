import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Icon3DTile({ icon: Icon, size = "md", color = "#5C8AC4", className = "" }) {
  const ref = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), { stiffness: 200, damping: 15 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), { stiffness: 200, damping: 15 });

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const sizes = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-16 h-16",
  };

  const iconSizes = {
    sm: 18,
    md: 24,
    lg: 28,
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 400 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative ${sizes[size]} rounded-xl shadow-tile flex items-center justify-center ${className}`}
    >
      {/* Base gradient */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background: `linear-gradient(135deg, ${color}22 0%, ${color}08 50%, #0A1422 100%)`,
        }}
      />
      {/* Top highlight bevel */}
      <div className="absolute inset-x-0 top-0 h-px rounded-t-xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      {/* Border */}
      <div className="absolute inset-0 rounded-xl border border-border-hairline" />
      {/* Icon */}
      <Icon size={iconSizes[size]} className="relative z-10" style={{ color }} strokeWidth={1.5} />
    </motion.div>
  );
}
