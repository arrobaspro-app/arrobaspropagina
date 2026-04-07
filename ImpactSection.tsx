import AnimatedSection from "./AnimatedSection";
import AnimatedCounter from "./AnimatedCounter";
import { motion } from "framer-motion";

const ImpactSection = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-4xl text-center">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-foreground">
          Pequenos Erros Viram{" "}
          <span className="text-gradient-gold">Grande Prejuízo</span>
        </h2>
        <p className="text-muted-foreground text-sm md:text-base mb-8 md:mb-10">
          Lote de 150 bois. O ganho cai de 1,6 kg pra 1,4 kg por dia. Olha o estrago:
        </p>
      </AnimatedSection>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 mb-8 md:mb-10">
        {[
          { value: 150, suffix: "", label: "bois no lote" },
          { value: 8, suffix: "@", label: "arrobas perdidas" },
          { value: 12000, prefix: "R$", suffix: "", label: "prejuízo mínimo" },
          { value: 25000, prefix: "R$", suffix: "", label: "prejuízo máximo" },
        ].map((item, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-card-gradient border border-border rounded-xl p-3 md:p-5 min-h-[100px] flex flex-col items-center justify-center"
            >
              <AnimatedCounter target={item.value} suffix={item.suffix} prefix={item.prefix || ""} />
              <p className="text-muted-foreground text-[10px] md:text-xs mt-1 md:mt-2 leading-tight">{item.label}</p>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
      <AnimatedSection delay={0.5}>
        <p className="text-foreground font-heading font-semibold text-base md:text-lg">
          A maioria só percebe quando o lote já foi vendido.
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default ImpactSection;
