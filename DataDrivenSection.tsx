import AnimatedSection from "./AnimatedSection";
import { Database } from "lucide-react";

const DataDrivenSection = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-3xl text-center">
      <AnimatedSection>
        <Database className="w-10 h-10 text-primary mx-auto mb-4" />
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-foreground">
          Sua Fazenda Guiada por{" "}
          <span className="text-gradient-gold">Números</span>
        </h2>
        <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
          Peso, ganho diário, custos, lucro, nutrição e mercado — tudo num único app. Chega de decidir no escuro.
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default DataDrivenSection;
