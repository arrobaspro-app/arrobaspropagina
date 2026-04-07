import AnimatedSection from "./AnimatedSection";
import { Smartphone, MapPin, Timer } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: Smartphone, text: "No curral? Abre o app e confere tudo." },
  { icon: MapPin, text: "Na cidade? Controla o rebanho de longe." },
  { icon: Timer, text: "Quer saber se vale segurar o lote? Simula na hora." },
];

const ControlSection = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-3xl text-center">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-10 text-foreground">
          Seu Gado na{" "}
          <span className="text-gradient-gold">Palma da Mão</span>
        </h2>
      </AnimatedSection>
      <div className="space-y-4 mb-10">
        {items.map((item, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-card-gradient border border-border rounded-xl p-5 flex items-center gap-4"
            >
              <item.icon className="w-8 h-8 text-primary flex-shrink-0" />
              <span className="text-foreground text-base md:text-lg font-medium text-left">{item.text}</span>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ControlSection;
