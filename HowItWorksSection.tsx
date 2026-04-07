import AnimatedSection from "./AnimatedSection";
import { ClipboardList, Scale, RefreshCw, DollarSign, TrendingUp, MapPin, Bell, Wallet, Utensils } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  { icon: ClipboardList, num: "01", title: "Cadastra o lote", desc: "Cria um novo lote em segundos" },
  { icon: Scale, num: "02", title: "Coloca o peso de entrada", desc: "Registra o peso inicial dos bois" },
  { icon: RefreshCw, num: "03", title: "Atualiza as pesagens", desc: "Lança pesagens quando fizer" },
  { icon: DollarSign, num: "04", title: "Registra os custos", desc: "Ração, sal, vacina — tudo num lugar" },
  { icon: TrendingUp, num: "05", title: "Acompanha a arroba", desc: "Preço atualizado automaticamente" },
  { icon: MapPin, num: "06", title: "Rastreia o gado", desc: "Sabe onde cada lote está" },
  { icon: Bell, num: "07", title: "Recebe alertas", desc: "Vacina, pesagem, estoque — nada passa batido" },
  { icon: Wallet, num: "08", title: "Controla o financeiro", desc: "Receitas, despesas e lucro real" },
  { icon: Utensils, num: "09", title: "Monta dietas", desc: "Formulações pra cada fase do gado" },
];

const autoCalcs = [
  "Ganho diário", "Dias no lote", "Peso final projetado",
  "Receita estimada", "Lucro por cabeça", "Lucro total do lote",
];

const HowItWorksSection = () => (
  <section id="como-funciona" className="section-padding bg-green-gradient">
    <div className="container mx-auto max-w-4xl">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 md:mb-12 text-foreground">
          Simples de Usar. <span className="text-gradient-gold">Resultado Rápido.</span>
        </h2>
      </AnimatedSection>
      <div className="space-y-3 md:space-y-4 mb-8 md:mb-12">
        {steps.map((s, i) => (
          <AnimatedSection key={i} delay={i * 0.08}>
            <motion.div
              whileHover={{ x: 6 }}
              className="bg-card-gradient border border-border rounded-xl p-4 md:p-5 flex items-start md:items-center gap-3 md:gap-4"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
                <s.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <span className="text-primary font-heading text-xs font-bold">{s.num}</span>
                <h3 className="font-heading font-bold text-foreground text-sm md:text-base">{s.title}</h3>
                <p className="text-muted-foreground text-xs md:text-sm">{s.desc}</p>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
      <AnimatedSection delay={0.5}>
        <div className="bg-card-gradient border-2 border-primary/30 rounded-xl p-5 md:p-6 glow-gold">
          <p className="text-foreground font-heading font-bold text-center mb-4 text-sm md:text-base">
            O sistema calcula tudo sozinho:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
            {autoCalcs.map((c) => (
              <div key={c} className="bg-secondary/40 rounded-lg px-2 py-2 text-center">
                <span className="text-primary text-xs md:text-sm font-semibold">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.6}>
        <p className="text-center text-foreground font-heading font-bold text-base md:text-lg mt-8 md:mt-10">
          Sem planilha. Sem conta de cabeça. <span className="text-gradient-gold">Sem chute.</span>
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default HowItWorksSection;
