import { motion } from "framer-motion";
import { buildWhatsAppLink, DEFAULT_MESSAGE } from "../../lib/whatsapp";

const variants = {
  primary:
    "bg-accent-copper text-white hover:bg-accent-copper-light shadow-lg shadow-accent-copper/20",
  outline:
    "border border-border-hairline text-text-heading hover:border-accent-blueline hover:bg-bg-surface/60",
  ghost: "text-text-body hover:text-text-heading",
};

const sizes = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-6 py-3 text-sm gap-2",
  lg: "px-8 py-4 text-base gap-2.5",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  message = DEFAULT_MESSAGE,
  href,
  onClick,
  className = "",
  icon,
  ariaLabel,
}) {
  const classes = `inline-flex items-center justify-center font-body font-medium rounded-xl tracking-tight transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = {
    whileTap: { scale: 0.96 },
    whileHover: variant === "primary" ? { scale: 1.02 } : undefined,
    transition: { type: "spring", stiffness: 400, damping: 17 },
  };

  if (onClick) {
    return (
      <motion.button onClick={onClick} className={classes} aria-label={ariaLabel} {...motionProps}>
        {icon}
        {children}
      </motion.button>
    );
  }

  const linkHref = href || buildWhatsAppLink(message);

  return (
    <motion.a
      href={linkHref}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {icon}
      {children}
    </motion.a>
  );
}
