import AnimatedSection from "./AnimatedSection";
import { AlertTriangle } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const losses = [
  { bois: 50, value: 8000 },
  { bois: 100, value: 18000 },
  { bois: 200, value: 40000 },
];

const AnimatedValue = ({ value }: { value: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const end = value;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(end * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex items-center justify-center">
      <motion.span
        className="text-destructive font-heading font-bold text-xl md:text-3xl tabular-nums"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        R$ {display.toLocaleString("pt-BR")}
      </motion.span>
    </div>
  );
};

const CostOfNoControlSection = () => (
  <section className="section-padding bg-green-gradient">
    <div className="container mx-auto max-w-3xl text-center">
      <AnimatedSection>
        <AlertTriangle className="w-10 h-10 text-destructive mx-auto mb-4" />
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-foreground">
          O Custo de Não Controlar o{" "}
          <span className="text-gradient-gold">Seu Gado</span>
        </h2>
        <p className="text-muted-foreground text-sm md:text-base mb-8">
          Perdendo só 1 arroba por boi, olha o tamanho do rombo:
        </p>
      </AnimatedSection>
      <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
        {losses.map((l, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <div className="bg-card-gradient border border-border rounded-xl p-4 md:p-5">
              <p className="text-muted-foreground text-xs md:text-sm mb-2">{l.bois} bois</p>
              <AnimatedValue value={l.value} />
              <p className="text-muted-foreground text-[10px] md:text-xs mt-2">jogados fora</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
      <AnimatedSection delay={0.4}>
        <p className="text-foreground font-heading font-bold text-base md:text-lg mb-3">
          O Arrobas PRO mostra esses números{" "}
          <span className="text-gradient-gold">antes que seja tarde.</span>
        </p>
        <p className="text-foreground text-sm font-semibold">
          Custa menos que um saco de ração por mês — e pode salvar milhares de reais.
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default CostOfNoControlSection;
