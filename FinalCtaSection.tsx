import AnimatedSection from "./AnimatedSection";
import GlowButton from "./GlowButton";
import { motion } from "framer-motion";

const pulseButton = {
  animate: {
    scale: [1, 1.05, 1],
    y: [0, -4, 0],
  },
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" as const },
};

const FinalCtaSection = () => (
  <section className="section-padding relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
    <div className="container mx-auto max-w-3xl text-center relative z-10">
      <AnimatedSection>
        <p className="text-foreground font-heading text-xl md:text-2xl font-bold mb-3">
          Ou você controla seus números…
        </p>
        <p className="text-muted-foreground text-lg mb-8">
          …ou fica no escuro e torce pra dar certo.
        </p>
      </AnimatedSection>
      <AnimatedSection delay={0.2}>
        <motion.div {...pulseButton} className="inline-block">
          <GlowButton
            className="text-lg md:text-xl px-10 py-5"
            onClick={() => document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" })}
          >
            Quero Controlar Meu Lucro
          </GlowButton>
        </motion.div>
      </AnimatedSection>
    </div>
  </section>
);

export default FinalCtaSection;
