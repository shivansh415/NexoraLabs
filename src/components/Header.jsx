import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import BrandLockup from "./BrandLockup";
import Button from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#how-it-works" },
  { label: "Packages", href: "#packages" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg-surface-2/80 backdrop-blur-lg border-b border-border-hairline"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-content mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <a href="#home" onClick={(e) => handleNavClick(e, "#home")} className="shrink-0">
          <BrandLockup size="sm" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-body text-sm text-text-body hover:text-text-heading transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button size="sm" icon={<WhatsAppIcon size={15} />}>
            Chat on WhatsApp
          </Button>
        </div>

        {/* Mobile: just the logo, nothing else */}
      </div>
    </motion.header>
  );
}
