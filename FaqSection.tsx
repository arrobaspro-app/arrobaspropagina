import AnimatedSection from "./AnimatedSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "O app funciona pra qual tipo de gado?", a: "O Arrobas PRO foi feito pra pecuária de corte. Controle de peso, ganho diário, projeção de abate, lucro por lote — tudo pensado pro pecuarista de corte." },
  { q: "O BoiGPT substitui veterinário?", a: "Não. Ele ajuda com dúvidas do dia a dia sobre manejo, nutrição e gestão. Pra diagnóstico e tratamento, sempre consulte um veterinário." },
  { q: "Posso cancelar quando quiser?", a: "Sim. Sem fidelidade, sem burocracia. Cancelou, acabou." },
  { q: "Preciso entender de tecnologia?", a: "Não. O app é simples e intuitivo. Se você usa WhatsApp, usa o Arrobas PRO." },
  { q: "Funciona no celular?", a: "Sim. 100% no celular. Funciona até com internet fraca." },
  { q: "Como faço as simulações?", a: "Coloca os dados do lote (peso, ganho diário, dias, valor da arroba) e o app calcula lucro, margem e arrobas produzidas." },
  { q: "O preço pode subir?", a: "Pode. Mas quem entra agora paga esse preço enquanto mantiver a assinatura." },
  { q: "Quanto tempo levo pra aprender?", a: "Minutos. O sistema é autoexplicativo." },
];

const FaqSection = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-3xl">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10 text-foreground">
          Dúvidas Frequentes
        </h2>
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card-gradient border border-border rounded-xl px-6 overflow-hidden"
            >
              <AccordionTrigger className="text-foreground font-heading font-semibold text-left hover:no-underline hover:text-primary transition-colors">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>
    </div>
  </section>
);

export default FaqSection;
