import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Users, Zap } from "lucide-react";

const phrases = [
  { text: "+1 produtor começou agora", icon: Zap },
  { text: "Resultados já nos primeiros dias", icon: TrendingUp },
  { text: "Sistema usado em todo o Brasil", icon: Users },
  { text: "Mais um pecuarista controlando o lucro", icon: TrendingUp },
  { text: "Novo acesso liberado agora", icon: Zap },
];

const SocialProofBar = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % phrases.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const current = phrases[index];
  const Icon = current.icon;

  return (
    <div className="w-full bg-primary/10 border-b border-primary/20 py-2 overflow-hidden">
      <div className="container mx-auto px-4 flex justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 text-primary text-xs sm:text-sm font-semibold"
          >
            <Icon className="w-4 h-4" />
            <span>{current.text}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SocialProofBar;
