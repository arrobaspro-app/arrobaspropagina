import { useState, useEffect, RefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const names = [
  { name: "Carlos", city: "Goiás" },
  { name: "João", city: "MT" },
  { name: "Ricardo", city: "MS" },
  { name: "Pedro", city: "MG" },
  { name: "Antônio", city: "TO" },
  { name: "José", city: "PA" },
  { name: "Marcos", city: "BA" },
  { name: "Fernando", city: "RO" },
  { name: "Lucas", city: "SP" },
  { name: "Rafael", city: "PR" },
  { name: "Gustavo", city: "MA" },
  { name: "Leandro", city: "PI" },
];

const actions = [
  "acabou de assinar o plano mensal",
  "acabou de assinar o plano trimestral",
  "acabou de assinar o plano anual",
  "garantiu o plano anual agora",
  "assinou o plano mensal",
];

interface SocialProofPopupProps {
  triggerRef: RefObject<HTMLDivElement>;
}

const SocialProofPopup = ({ triggerRef }: SocialProofPopupProps) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [activated, setActivated] = useState(false);

  // Watch for scroll past bonus section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActivated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (triggerRef.current) observer.observe(triggerRef.current);
    return () => observer.disconnect();
  }, [triggerRef]);

  useEffect(() => {
    if (!activated) return;
    const show = () => {
      const person = names[Math.floor(Math.random() * names.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      setMessage(`${person.name} de ${person.city} ${action}`);
      setVisible(true);
      setTimeout(() => setVisible(false), 6000);
    };

    show();
    const interval = setInterval(() => {
      show();
    }, (Math.random() * 25 + 20) * 1000);
    return () => clearInterval(interval);
  }, [activated]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: -320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -320, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 200 }}
          className="fixed bottom-4 left-4 z-50 max-w-[280px] sm:max-w-xs bg-card border border-border rounded-xl p-3 shadow-lg flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-foreground text-xs sm:text-sm font-medium leading-tight">{message}</p>
            <p className="text-muted-foreground text-[10px] mt-0.5">agora mesmo</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProofPopup;
