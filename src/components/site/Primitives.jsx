import { motion } from "framer-motion";
import { EASE } from "@/lib/site";

export const Logo = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="9" fill="#0A0B0F" />
    <rect x="8" y="8" width="4.5" height="16" rx="2.25" fill="#F6F5F1" />
    <rect x="19.5" y="8" width="4.5" height="16" rx="2.25" fill="#F6F5F1" />
    <circle cx="16" cy="16" r="4.6" fill="#3341FF" />
  </svg>
);

export const Reveal = ({ children, delay = 0, y = 28, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, dark = false }) => (
  <div className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] ${dark ? "text-[#C9CCFF]" : "text-[#3341FF]"}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-[#D7FF4F]" : "bg-[#3341FF]"}`} />
    {children}
  </div>
);

export const MagneticButton = ({ children, variant = "primary", className = "", ...props }) => {
  const styles = {
    primary: "bg-[#0A0B0F] text-white hover:bg-[#3341FF]",
    accent: "bg-[#3341FF] text-white hover:bg-[#0A0B0F]",
    ghost: "bg-white/70 text-[#0A0B0F] ring-1 ring-black/10 hover:ring-black/30 backdrop-blur",
    light: "bg-white text-[#0A0B0F] hover:bg-[#D7FF4F]",
    outlineDark: "text-white ring-1 ring-white/25 hover:ring-white/60",
  };
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
