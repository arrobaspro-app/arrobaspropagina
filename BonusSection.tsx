import AnimatedSection from "./AnimatedSection";
import { BookOpen, Leaf, Milk, Gift } from "lucide-react";
import { motion } from "framer-motion";

const bonuses = [
  {
    icon: BookOpen,
    title: "Ebook — Manejo e Formulações por Fase",
    description: "Guia prático com estratégias de manejo pra cada fase do gado: cria, recria e engorda. Formulações testadas pra ganhar mais peso sem desperdiçar ração.",
    highlights: ["Formulações pra recria", "Formulações pra engorda", "Protocolo de adaptação", "Manejo na seca"],
  },
  {
    icon: Milk,
    title: "Ebook — Gestão na Pecuária de Leite",
    description: "Pra quem também trabalha com leite. Calcule a margem por litro, reduza desperdício e aumente a produtividade por vaca.",
    highlights: ["Custo por litro", "Nutrição pra lactação", "Menos desperdício", "Mais produtividade"],
  },
];

const BonusSection = () => (
  <section className="section-padding bg-green-gradient">
    <div className="container mx-auto max-w-4xl">
      <AnimatedSection>
        <div className="text-center mb-8 md:mb-10">
          <Gift className="w-10 h-10 md:w-12 md:h-12 text-primary mx-auto mb-3" />
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Bônus <span className="text-gradient-gold">Exclusivos</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
            Assinou o Arrobas PRO? Leva de presente:
          </p>
        </div>
      </AnimatedSection>

      <div className="space-y-4 md:space-y-6">
        {bonuses.map((bonus, i) => (
          <AnimatedSection key={bonus.title} delay={i * 0.15}>
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-card-gradient border-2 border-primary/30 rounded-xl p-5 md:p-8 glow-gold"
            >
              <div className="flex items-start gap-3 md:gap-4 mb-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <bonus.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="inline-block bg-primary/20 text-primary text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full mb-2">
                    BÔNUS GRÁTIS
                  </div>
                  <h3 className="font-heading font-bold text-foreground text-sm md:text-lg leading-tight">
                    {bonus.title}
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-4">
                {bonus.description}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {bonus.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 bg-secondary/40 rounded-lg px-3 py-2">
                    <Leaf className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-foreground text-[10px] md:text-xs font-medium">{h}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection delay={0.4}>
        <div className="text-center mt-6 md:mt-8">
          <p className="text-muted-foreground text-xs line-through mb-1">Valor dos bônus: R$297</p>
          <p className="text-foreground font-heading font-bold text-base md:text-lg">
            Inclusos <span className="text-gradient-gold">de graça</span> na sua assinatura
          </p>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default BonusSection;
