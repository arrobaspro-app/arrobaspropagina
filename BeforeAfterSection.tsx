import AnimatedSection from "./AnimatedSection";
import { XCircle, CheckCircle } from "lucide-react";

const before = [
  "Anotações espalhadas em caderno",
  "Não sabe o lucro real do lote",
  "Decide no feeling",
  "Prejuízo escondido",
  "Vende boi na hora errada",
];

const after = [
  "Tudo organizado no celular",
  "Lucro por cabeça em tempo real",
  "Decide com números na mão",
  "Prejuízo detectado antes da venda",
  "Sabe a hora certa de vender",
];

const BeforeAfterSection = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-4xl">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10 text-foreground">
          Antes e Depois do{" "}
          <span className="text-gradient-gold">Arrobas PRO</span>
        </h2>
      </AnimatedSection>
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        <AnimatedSection delay={0.1}>
          <div className="bg-card-gradient border border-destructive/30 rounded-xl p-5 md:p-6 h-full">
            <h3 className="font-heading font-bold text-destructive text-center text-sm md:text-base mb-4">
              SEM O ARROBAS PRO
            </h3>
            <ul className="space-y-3">
              {before.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <div className="bg-card-gradient border border-primary/30 rounded-xl p-5 md:p-6 glow-gold h-full">
            <h3 className="font-heading font-bold text-primary text-center text-sm md:text-base mb-4">
              COM O ARROBAS PRO
            </h3>
            <ul className="space-y-3">
              {after.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default BeforeAfterSection;
