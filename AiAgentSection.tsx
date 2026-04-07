import AnimatedSection from "./AnimatedSection";
import { Bot, MessageCircle, Zap, Newspaper } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const questions = [
  "\"Meu boi tá ganhando pouco peso, o que pode ser?\"",
  "\"Qual ganho de peso ideal pra 90 dias?\"",
  "\"Quanto meu lote precisa render pra dar lucro?\"",
];

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => setStarted(true), delay * 1000);
    return () => clearTimeout(timeout);
  }, [isInView, delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <div ref={ref} className="bg-secondary/40 rounded-lg px-3 py-2 min-h-[36px]">
      <span className="text-primary text-xs md:text-sm font-semibold">
        {displayed}
        {started && displayed.length < text.length && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="inline-block w-[2px] h-[14px] bg-primary ml-0.5 align-middle"
          />
        )}
      </span>
    </div>
  );
};

const AiAgentSection = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-4xl">
      <AnimatedSection>
        <div className="text-center mb-8 md:mb-10">
          <Bot className="w-10 h-10 md:w-12 md:h-12 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
            Tem Dúvida? Pergunta pro{" "}
            <span className="text-gradient-gold">BoiGPT</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-base mt-2">
            Um assistente de IA que entende de gado e responde na hora.
          </p>
        </div>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        <AnimatedSection delay={0.1}>
          <div className="bg-card-gradient border-2 border-primary/30 rounded-xl p-5 md:p-6 glow-gold h-full">
            <div className="flex items-center gap-2 mb-4">
              <Bot className="w-5 h-5 text-primary" />
              <h3 className="font-heading font-bold text-foreground text-sm md:text-base">BoiGPT — Seu Consultor 24h</h3>
            </div>
            <p className="text-foreground text-sm mb-4">
              Pergunte qualquer coisa sobre o gado:
            </p>
            <div className="space-y-2 mb-4">
              {questions.map((q, i) => (
                <TypewriterText key={q} text={q} delay={0.3 + i * 1.5} />
              ))}
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-primary flex-shrink-0" />
              <p className="text-foreground text-xs md:text-sm font-semibold">
                Resposta na hora, direto no celular.
              </p>
            </div>
            <div className="flex items-start gap-2 bg-secondary/30 rounded-lg p-2.5">
              <MessageCircle className="w-3.5 h-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
              <p className="text-muted-foreground text-[10px] md:text-xs italic">
                Assistente informativo. Não substitui veterinário.
              </p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-card-gradient border-2 border-primary/30 rounded-xl p-5 md:p-6 glow-gold h-full">
            <div className="flex items-center gap-2 mb-4">
              <Newspaper className="w-5 h-5 text-primary" />
              <h3 className="font-heading font-bold text-foreground text-sm md:text-base">Mercado na Palma da Mão</h3>
            </div>
            <p className="text-foreground text-sm mb-4">
              Tudo que mexe no preço do seu boi, num lugar só:
            </p>
            <div className="space-y-3">
              {[
                { title: "Preço da arroba", desc: "Atualizado em tempo real." },
                { title: "Projeções de mercado", desc: "Pra você vender na hora certa." },
                { title: "Notícias do setor", desc: "O que tá acontecendo na pecuária." },
                { title: "Custos de insumos", desc: "Ração, sal, vacina — tudo atualizado." },
              ].map((item) => (
                <div key={item.title} className="bg-secondary/40 rounded-lg p-3">
                  <p className="text-primary text-xs md:text-sm font-semibold mb-0.5">{item.title}</p>
                  <p className="text-muted-foreground text-[10px] md:text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default AiAgentSection;
