import AnimatedSection from "./AnimatedSection";

const PainSection = () => (
  <section className="section-padding bg-green-gradient">
    <div className="container mx-auto max-w-3xl">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10 text-foreground">
          A Verdade Que Quase Ninguém Fala na{" "}
          <span className="text-gradient-gold">Pecuária</span>
        </h2>
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="bg-card-gradient border border-border rounded-xl p-6 md:p-10 space-y-5 text-center">
          <p className="text-foreground text-lg md:text-xl font-semibold">
            A maioria dos pecuaristas sabe:
          </p>
          <div className="space-y-2">
            {[
              "Quanto gastou no lote",
              "Quantos bois comprou",
              "Quantos dias ficaram no pasto ou no cocho",
            ].map((t, i) => (
              <p key={i} className="text-foreground text-sm md:text-base flex items-center justify-center gap-2">
                <span className="text-primary font-bold">•</span> {t}
              </p>
            ))}
          </div>
          <div className="pt-4 border-t border-border">
            <p className="text-primary font-heading font-bold text-lg md:text-xl mb-3">
              Mas não sabe:
            </p>
            <div className="space-y-2">
              {[
                "Lucro real por cabeça",
                "Custo por arroba produzida",
                "Quanto cada boi vai pesar no abate",
                "Se está ganhando ou perdendo dinheiro",
              ].map((t, i) => (
                <p key={i} className="text-foreground text-sm md:text-base flex items-center justify-center gap-2">
                  <span className="text-destructive font-bold">•</span> {t}
                </p>
              ))}
            </div>
          </div>
          <div className="pt-4 border-t border-border">
            <p className="text-foreground font-semibold text-base md:text-lg mb-2">
              Resultado: decide no escuro e perde dinheiro sem perceber.
            </p>
            <p className="text-muted-foreground text-sm italic">
              O Arrobas PRO mostra onde está o <strong className="text-foreground">lucro</strong> e onde está o <strong className="text-foreground">prejuízo</strong> dentro do lote.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default PainSection;
