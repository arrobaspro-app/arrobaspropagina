import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import {
  ClipboardList, MapPin, TrendingUp, Scale,
  Utensils, Leaf, BarChart3,
  Wallet, DollarSign, FileText,
  Bot, Bell, LineChart,
  ListChecks, Package, ShoppingCart, Rocket,
} from "lucide-react";

const categories = [
  {
    title: "Gestão do Rebanho",
    cards: [
      { icon: ClipboardList, title: "Gestão de Lotes", desc: "Cadastre e acompanhe todos os lotes com histórico completo." },
      { icon: MapPin, title: "Rastreamento", desc: "Saiba onde cada lote está, com mapa e dados de saúde." },
      { icon: TrendingUp, title: "Peso e Ganho Diário", desc: "Acompanhe o ganho de peso e o desempenho de cada lote." },
      { icon: Scale, title: "Simulador de Venda", desc: "Simule cenários e descubra a melhor hora de vender." },
    ],
  },
  {
    title: "Nutrição e Pastagem",
    cards: [
      { icon: Utensils, title: "Criador de Dietas", desc: "Monte dietas com dados técnicos da EMBRAPA e UFV." },
      { icon: Leaf, title: "Gestão de Pasto", desc: "Controle piquetes, capim e rotação de pastejo." },
      { icon: BarChart3, title: "Conversão Alimentar", desc: "Veja o impacto da ração no ganho de peso." },
    ],
  },
  {
    title: "Gestão Financeira",
    cards: [
      { icon: Wallet, title: "Financeiro Completo", desc: "Receitas e despesas da fazenda em poucos cliques." },
      { icon: DollarSign, title: "Lucro por Lote", desc: "Saiba quanto cada lote está dando de resultado." },
      { icon: FileText, title: "Relatórios", desc: "Relatórios claros da operação e da saúde financeira." },
    ],
  },
  {
    title: "Inteligência e Automação",
    cards: [
      { icon: Bot, title: "BoiGPT", desc: "IA que responde dúvidas de manejo, nutrição e gestão." },
      { icon: Bell, title: "Alertas Automáticos", desc: "Preço da arroba, pesagem, estoque baixo — tudo avisado." },
      { icon: LineChart, title: "Cotação em Tempo Real", desc: "Preço da arroba atualizado (CEPEA/ESALQ)." },
    ],
  },
  {
    title: "Controle Operacional",
    cards: [
      { icon: ListChecks, title: "Tarefas da Fazenda", desc: "Organize atividades e acompanhe a execução." },
      { icon: Package, title: "Estoque de Insumos", desc: "Saiba quando medicamento ou insumo tá acabando." },
      { icon: ShoppingCart, title: "Lista de Compras", desc: "Recomendações integradas com o BoiGPT." },
      { icon: Rocket, title: "Onboarding Rápido", desc: "Configure a fazenda e comece a usar em minutos." },
    ],
  },
];

const AllFeaturesSection = () => (
  <section className="section-padding bg-green-gradient">
    <div className="container mx-auto max-w-5xl">
      <AnimatedSection>
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Tudo Que Você Controla no{" "}
            <span className="text-gradient-gold">Arrobas PRO</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto mb-4">
            Tecnologia e conhecimento de pecuaristas na palma da mão, com foco em maximizar seu lucro.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-xs md:text-sm">
            <span className="bg-primary/15 text-primary border border-primary/30 px-3 py-1.5 rounded-full font-medium">📍 Mostra onde você tá perdendo</span>
            <span className="bg-primary/15 text-primary border border-primary/30 px-3 py-1.5 rounded-full font-medium">📈 Diz como melhorar</span>
            <span className="bg-primary/15 text-primary border border-primary/30 px-3 py-1.5 rounded-full font-medium">🎯 O que fazer pra atingir o resultado</span>
          </div>
        </div>
      </AnimatedSection>

      <div className="space-y-10 md:space-y-14">
        {categories.map((cat, ci) => (
          <div key={cat.title}>
            <AnimatedSection delay={ci * 0.05}>
              <h3 className="font-heading font-bold text-foreground text-lg md:text-xl mb-4 md:mb-5 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-primary rounded-full" />
                {cat.title}
              </h3>
            </AnimatedSection>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {cat.cards.map((card, i) => (
                <AnimatedSection key={card.title} delay={ci * 0.05 + i * 0.06}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-card-gradient border border-border rounded-xl p-4 md:p-5 h-full"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center mb-3">
                      <card.icon className="w-4 h-4 text-primary" />
                    </div>
                    <h4 className="font-heading font-bold text-foreground text-sm md:text-base mb-1.5">
                      {card.title}
                    </h4>
                    <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AllFeaturesSection;
