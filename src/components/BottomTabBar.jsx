import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import { Home, LayoutGrid, Tag, Menu, Instagram, FileText, HelpCircle, Workflow, ShieldCheck } from "lucide-react";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import BottomSheet from "./ui/BottomSheet";
import { buildWhatsAppLink, DEFAULT_MESSAGE } from "../lib/whatsapp";

const TABS = [
  { id: "home", label: "Home", icon: Home, href: "#home" },
  { id: "services", label: "Services", icon: LayoutGrid, href: "#services" },
  { id: "chat", label: "Chat", icon: null, isChat: true },
  { id: "packages", label: "Packages", icon: Tag, href: "#packages" },
  { id: "more", label: "More", icon: Menu, isMore: true },
];

const MORE_LINKS = [
  { label: "How It Works", href: "#how-it-works", icon: Workflow },
  { label: "Why Nexora Labs", href: "#why-nexora", icon: ShieldCheck },
  { label: "FAQ", href: "#faq", icon: HelpCircle },
  { label: "Instagram", href: "https://www.instagram.com/shivansh.js/", icon: Instagram, external: true },
  { label: "Privacy", href: "#", icon: FileText },
  { label: "Terms", href: "#", icon: FileText },
];

export default function BottomTabBar() {
  const [activeSection, setActiveSection] = useState("home");
  const [moreOpen, setMoreOpen] = useState(false);

  const scrollToSection = useCallback((href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "services", "packages"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleTabClick = (e, tab) => {
    e.preventDefault();
    if (tab.isChat) {
      window.open(buildWhatsAppLink(DEFAULT_MESSAGE), "_blank", "noopener,noreferrer");
      return;
    }
    if (tab.isMore) {
      setMoreOpen(true);
      return;
    }
    if (tab.href) scrollToSection(tab.href);
  };

  const handleMoreLinkClick = (e, link) => {
    e.preventDefault();
    setMoreOpen(false);
    if (link.external) {
      window.open(link.href, "_blank", "noopener,noreferrer");
      return;
    }
    setTimeout(() => scrollToSection(link.href), 200);
  };

  return (
    <>
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
        aria-label="Mobile navigation"
      >
        <div
          className="relative bg-bg-surface-2/90 backdrop-blur-xl border-t border-border-hairline"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="flex items-end justify-around h-16 px-2 max-w-md mx-auto">
            {TABS.map((tab) => {
              if (tab.isChat) {
                return (
                  <motion.a
                    key={tab.id}
                    href={buildWhatsAppLink(DEFAULT_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleTabClick(e, tab)}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Chat on WhatsApp"
                    className="flex flex-col items-center justify-center -mt-6 shrink-0"
                  >
                    <div className="w-14 h-14 rounded-full bg-accent-copper flex items-center justify-center shadow-lg shadow-accent-copper/30 border-2 border-bg-surface-2">
                      <WhatsAppIcon size={26} className="text-white" />
                    </div>
                    <span className="text-[0.6rem] font-mono uppercase tracking-wider text-accent-copper mt-1">
                      {tab.label}
                    </span>
                  </motion.a>
                );
              }

              const Icon = tab.icon;
              const isActive = activeSection === tab.id;

              return (
                <motion.button
                  key={tab.id}
                  onClick={(e) => handleTabClick(e, tab)}
                  whileTap={{ scale: 0.92 }}
                  className="flex flex-col items-center justify-center gap-1 min-w-[44px] min-h-[44px] px-2 shrink-0"
                  aria-label={tab.label}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon
                    size={22}
                    className={isActive ? "text-accent-copper" : "text-text-muted"}
                    strokeWidth={isActive ? 2 : 1.5}
                  />
                  <span
                    className={`text-[0.6rem] font-mono uppercase tracking-wider transition-colors ${
                      isActive ? "text-accent-copper" : "text-text-muted"
                    }`}
                  >
                    {tab.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="active-dot"
                      className="w-1 h-1 rounded-full bg-accent-copper absolute -bottom-0.5"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.nav>

      <BottomSheet open={moreOpen} onClose={() => setMoreOpen(false)} title="More">
        <div className="flex flex-col gap-1 pb-4">
          {MORE_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.label}
                onClick={(e) => handleMoreLinkClick(e, link)}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-text-body hover:text-text-heading hover:bg-bg-surface transition-colors text-left"
              >
                <Icon size={18} className="text-text-muted" strokeWidth={1.5} />
                <span className="font-body text-sm">{link.label}</span>
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </>
  );
}
