import AnimatedSection from "./AnimatedSection";
import { PiggyBank, TrendingUp, Target, BarChart3 } from "lucide-react";

const metrics = [
  { icon: PiggyBank, text: "Quanto investiu no lote" },
  { icon: TrendingUp, text: "Quanto o lote já rendeu" },
  { icon: BarChart3, text: "Qual a margem real" },
  { icon: Target, text: "Hora certa de vender" },
];

const FinancialSection = () => (
  <section className="section-padding bg-green-gradient">
    <div className="container mx-auto max-w-3xl text-center">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-10 text-foreground">
          Pare de Adivinhar.{" "}
          <span className="text-gradient-gold">Veja os Números.</span>
        </h2>
      </AnimatedSection>
      <div className="grid grid-cols-2 gap-4 mb-10">
        {metrics.map((m, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <div className="bg-card-gradient border border-border rounded-xl p-5 flex flex-col items-center gap-3">
              <m.icon className="w-8 h-8 text-primary" />
              <span className="text-foreground text-sm font-medium">{m.text}</span>
            </div>
          </AnimatedSection>
        ))}
      </div>
      <AnimatedSection delay={0.5}>
        <p className="font-heading text-xl md:text-2xl font-bold text-foreground">
          Não é só engordar boi.{" "}
          <span className="text-gradient-gold">É engordar o lucro.</span>
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default FinancialSection;
