import AnimatedSection from "./AnimatedSection";

const ConfinementMathSection = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-3xl">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10 text-foreground">
          A Conta Que Quase Ninguém Faz na{" "}
          <span className="text-gradient-gold">Pecuária</span>
        </h2>
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="bg-card-gradient border border-border rounded-xl p-6 md:p-10 space-y-4 text-center">
          <p className="text-foreground text-lg md:text-xl font-semibold mb-4">
            Se você errar apenas:
          </p>
          <div className="space-y-2">
            {[
              "0,2 kg no ganho de peso por dia",
              "5 dias a mais no lote",
              "R$5 no custo diário por cabeça",
            ].map((t, i) => (
              <p key={i} className="text-foreground text-sm md:text-base flex items-center justify-center gap-2">
                <span className="text-primary font-bold">•</span> {t}
              </p>
            ))}
          </div>
          <div className="pt-4 border-t border-border">
            <p className="text-muted-foreground text-sm md:text-base mb-2">
              Em 100 bois isso vira:
            </p>
            <p className="text-primary font-heading font-bold text-3xl md:text-4xl">
              R$ 18.000 de prejuízo
            </p>
          </div>
          <p className="text-muted-foreground text-sm pt-2 italic">
            E a maioria só descobre quando o lote já foi vendido.
          </p>
          <p className="text-foreground font-heading font-bold text-base md:text-lg pt-4">
            O Arrobas PRO mostra isso{" "}
            <span className="text-gradient-gold">antes que o prejuízo aconteça.</span>
          </p>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default ConfinementMathSection;
