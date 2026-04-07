import { useState, useEffect } from "react";
import AnimatedSection from "./AnimatedSection";
import GlowButton from "./GlowButton";
import { Check, ShieldCheck, Award, CreditCard, Flame, Clock, Star } from "lucide-react";
import { motion } from "framer-motion";

const baseFeatures = [
  "Acesso completo ao sistema",
  "Controle de peso e ganho diário",
  "Gestão de lote",
  "Projeção de lucro",
  "Rastreamento do gado",
  "Assistente BoiGPT",
  "Atualizações futuras",
  "Suporte 24/7",
];

const CountdownTimer = () => {
  const [time, setTime] = useState({ hours: 2, minutes: 47, seconds: 33 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) return { hours: 0, minutes: 0, seconds: 0 };
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      {[
        { value: pad(time.hours), label: "hrs" },
        { value: pad(time.minutes), label: "min" },
        { value: pad(time.seconds), label: "seg" },
      ].map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="bg-destructive/20 border border-destructive/40 rounded-lg px-3 py-1.5 text-center min-w-[48px]">
            <span className="font-heading text-xl font-bold text-destructive">{item.value}</span>
            <p className="text-[10px] text-destructive/70">{item.label}</p>
          </div>
          {i < 2 && <span className="text-destructive font-bold text-xl">:</span>}
        </div>
      ))}
    </div>
  );
};

const pulseButton = {
  animate: {
    scale: [1, 1.04, 1],
    y: [0, -3, 0],
  },
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" as const },
};

const plans = [
  {
    name: "Mensal",
    price: "R$47",
    period: "/mês",
    badge: "Mensal",
    BadgeIcon: Award,
    highlight: false,
    features: baseFeatures,
    cta: "Assinar Mensal",
    scarcity: null,
    discount: null,
    link: "https://pay.cakto.com.br/zdodkv6_821912",
  },
  {
    name: "Trimestral",
    price: "R$117",
    period: "/trimestre",
    badge: "Mais Popular",
    BadgeIcon: Flame,
    highlight: true,
    features: [...baseFeatures, "R$39/mês — Economia de 17%"],
    cta: "Assinar Trimestral",
    scarcity: null,
    discount: { from: "R$141", to: "R$117" },
    link: "https://pay.cakto.com.br/masovng",
  },
  {
    name: "Anual",
    price: "R$397",
    period: "/ano",
    badge: "Melhor Custo",
    BadgeIcon: Star,
    highlight: false,
    features: [...baseFeatures, "R$33/mês — Economia de 30%", "Acesso anual completo"],
    cta: "Assinar Anual",
    scarcity: "🔥 Restam apenas 27 acessos nesse plano",
    discount: { from: "R$564", to: "R$397" },
    link: "https://pay.cakto.com.br/6crq2di",
  },
];

const OfferSection = () => (
  <section id="oferta" className="section-padding bg-green-gradient">
    <div className="container mx-auto max-w-5xl">
      <AnimatedSection>
        <h3 className="font-heading text-xl md:text-2xl font-bold text-center text-foreground mb-3">
          Escolha o plano ideal pra você
        </h3>
        <p className="text-muted-foreground text-center text-sm mb-10 max-w-lg mx-auto">
          Enquanto você gasta R$18.000 sem perceber, o app custa menos que um saco de ração.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-3 gap-5 md:gap-6">
        {plans.map((plan, idx) => (
          <AnimatedSection key={plan.name} delay={0.1 + idx * 0.1}>
            <div
              className={`bg-card-gradient rounded-xl p-5 md:p-7 relative h-full flex flex-col ${
                plan.highlight
                  ? "border-2 border-primary/50 glow-gold"
                  : "border border-border"
              }`}
            >
              <div
                className={`absolute -top-3 left-5 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                  plan.highlight
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <plan.BadgeIcon className="w-3 h-3" /> {plan.badge}
              </div>

              <h3 className="font-heading text-lg font-bold text-foreground mt-2 mb-2">
                Arrobas PRO {plan.name}
              </h3>

              <div className="mb-3">
                {plan.discount && (
                  <p className="text-muted-foreground text-sm line-through mb-0.5">
                    De {plan.discount.from}
                  </p>
                )}
                <span className="text-gradient-gold font-heading text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
              </div>

              {plan.scarcity && (
                <>
                  <div className="flex items-center gap-2 mb-3 text-destructive">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-semibold">{plan.scarcity}</span>
                  </div>
                  <CountdownTimer />
                </>
              )}

              <ul className="space-y-2.5 mb-5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-foreground text-sm">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2 text-muted-foreground text-xs mb-5">
                <CreditCard className="w-4 h-4" />
                <span>Pix ou Cartão de crédito</span>
              </div>

              <motion.div {...pulseButton}>
                <GlowButton
                  variant={plan.highlight ? "primary" : "secondary"}
                  className="w-full"
                  onClick={() => {
                    const params = window.location.search;
                    const separator = plan.link.includes("?") ? "&" : "?";
                    const url = params ? `${plan.link}${separator}${params.substring(1)}` : plan.link;
                    window.location.href = url;
                  }}
                >
                  {plan.cta}
                </GlowButton>
              </motion.div>

              <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground text-xs">
                <ShieldCheck className="w-4 h-4" />
                <span>Garantia de 7 dias ou seu dinheiro de volta</span>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default OfferSection;
