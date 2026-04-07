import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

const GlowButton = ({ children, variant = "primary", className = "", onClick }: GlowButtonProps) => {
  const base = "font-heading font-semibold text-base md:text-lg px-8 py-4 rounded-lg transition-all duration-300 cursor-pointer inline-flex items-center justify-center";
  const styles = variant === "primary"
    ? `${base} bg-primary text-primary-foreground glow-gold hover:glow-gold-strong hover:scale-105`
    : `${base} border border-primary/40 text-primary hover:bg-primary/10 hover:border-primary/70`;

  return (
    <motion.button
      whileHover={{ scale: variant === "primary" ? 1.05 : 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${styles} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

export default GlowButton;
