import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import BottomSheet from "./ui/BottomSheet";
import { SERVICE_OPTIONS, PACKAGE_SERVICE_MAP } from "../lib/constants";
import { buildQuoteMessage } from "../lib/buildQuoteMessage";
import { buildWhatsAppLink } from "../lib/whatsapp";

const BUDGET_OPTIONS = [
  "Under ₹25k",
  "₹25k — ₹75k",
  "₹75k — ₹2L",
  "₹2L+",
  "Prefer to discuss",
];

const PACKAGE_LABELS = {
  foundation: "Foundation",
  growth: "Growth",
  custom: "Custom Build",
};

export default function QuoteModal({ open, onClose, prefilledPackage }) {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open && prefilledPackage) {
      const services = PACKAGE_SERVICE_MAP[prefilledPackage] || [];
      setSelectedServices(services);
    } else if (open) {
      setSelectedServices([]);
    }
    if (open) {
      setName("");
      setBusinessType("");
      setBudget("");
      setError("");
    }
  }, [open, prefilledPackage]);

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    const message = buildQuoteMessage({
      name: name.trim(),
      businessType: businessType.trim(),
      services: selectedServices,
      budget,
    });

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={prefilledPackage ? `QUOTE — ${PACKAGE_LABELS[prefilledPackage] || ""}` : "GET A QUOTE"}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Package badge */}
        {prefilledPackage && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent-copper/10 border border-accent-copper/20">
            <span className="font-mono text-xs uppercase tracking-widest text-accent-copper">
              Package: {PACKAGE_LABELS[prefilledPackage]}
            </span>
          </div>
        )}

        {/* Name */}
        <div>
          <label className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
            Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-xl bg-bg-surface border border-border-hairline text-text-heading font-body text-sm placeholder:text-text-muted/60 focus:border-accent-blueline focus:outline-none transition-colors"
          />
          {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
        </div>

        {/* Business type */}
        <div>
          <label className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
            Business Type / Niche
          </label>
          <input
            type="text"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            placeholder="e.g. Real Estate, Clinic, Local Service"
            className="w-full px-4 py-3 rounded-xl bg-bg-surface border border-border-hairline text-text-heading font-body text-sm placeholder:text-text-muted/60 focus:border-accent-blueline focus:outline-none transition-colors"
          />
        </div>

        {/* Services (multi-select chips) */}
        <div>
          <label className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
            Services Interested In
          </label>
          <div className="flex flex-wrap gap-2">
            {SERVICE_OPTIONS.map((service) => {
              const selected = selectedServices.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => toggleService(service)}
                  className={`px-3 py-2 rounded-lg text-sm font-body border transition-all ${
                    selected
                      ? "bg-accent-copper/15 border-accent-copper/40 text-text-heading"
                      : "bg-bg-surface border-border-hairline text-text-body hover:border-accent-blueline/40"
                  }`}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="block font-mono text-xs uppercase tracking-widest text-text-muted mb-2">
            Budget Range (optional)
          </label>
          <div className="flex flex-wrap gap-2">
            {BUDGET_OPTIONS.map((opt) => {
              const selected = budget === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBudget(selected ? "" : opt)}
                  className={`px-3 py-2 rounded-lg text-sm font-body border transition-all ${
                    selected
                      ? "bg-accent-blueline/15 border-accent-blueline/40 text-text-heading"
                      : "bg-bg-surface border-border-hairline text-text-body hover:border-accent-blueline/40"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          whileTap={{ scale: 0.97 }}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent-copper text-white font-body font-medium text-sm hover:bg-accent-copper-light transition-colors shadow-lg shadow-accent-copper/20"
        >
          <Send size={16} />
          Send on WhatsApp
        </motion.button>

        <p className="text-center font-body text-xs text-text-muted">
          Opens WhatsApp with your details pre-filled. Nothing is stored.
        </p>
      </form>
    </BottomSheet>
  );
}
