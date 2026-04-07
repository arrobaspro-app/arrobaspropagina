import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import bullTech from "@/assets/bull-tech.png";
import appVisaoGeral from "@/assets/app-visao-geral-new.jpg";
import appGestaoLotes from "@/assets/app-gestao-lotes-new.jpg";
import appDietas from "@/assets/app-dietas-new.jpg";
import appPastagem from "@/assets/app-pastagem-new.jpg";
import appFinanceiro from "@/assets/app-financeiro-new2.jpg";
import appSimulador from "@/assets/app-simulador-new.jpg";
import appBoigpt from "@/assets/app-boigpt-new.jpg";
import appTarefas from "@/assets/app-tarefas-new.jpg";
import appRelatorios from "@/assets/app-relatorios-new.jpg";
import appCompras from "@/assets/app-compras-new.jpg";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const appImages = [
  { src: appVisaoGeral, alt: "Visão Geral da Fazenda" },
  { src: appGestaoLotes, alt: "Gestão de Lotes" },
  { src: appDietas, alt: "Formulador de Dietas" },
  { src: appPastagem, alt: "Gestão de Pastagem" },
  { src: appFinanceiro, alt: "Controle Financeiro" },
  { src: appSimulador, alt: "Simulador de Venda" },
  { src: appBoigpt, alt: "BoiGPT - Assistente IA" },
  { src: appTarefas, alt: "Tarefas e Protocolos" },
  { src: appRelatorios, alt: "Relatórios Gerenciais" },
  { src: appCompras, alt: "Lista de Compras" },
];

const BullTechSection = () => (
  <section className="section-padding overflow-hidden">
    <div className="container mx-auto max-w-5xl">
      <AnimatedSection>
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-3 text-foreground">
          Esse é o App Que Faz a{" "}
          <span className="text-gradient-gold">Diferença no Bolso</span>
        </h2>
        <p className="text-muted-foreground text-center text-sm md:text-base mb-10 max-w-xl mx-auto">
          Controle cada boi, cada custo e cada real — direto do celular.
        </p>
      </AnimatedSection>

      <div className="relative flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, type: "spring", bounce: 0.25 }}
          className="relative z-10 w-52 sm:w-60 md:w-72 lg:w-80"
        >
          <img
            src={bullTech}
            alt="Boi Nelore"
            className="w-full object-contain drop-shadow-2xl"
            loading="lazy"
          />
          <div className="absolute inset-0 -z-10 bg-primary/8 rounded-full blur-3xl scale-110" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, type: "spring", bounce: 0.25, delay: 0.15 }}
          className="relative z-10 w-72 sm:w-80 md:w-[340px] lg:w-[380px]"
        >
          <div className="relative bg-card border-[3px] border-border rounded-[2.5rem] p-3 shadow-2xl">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-border rounded-full z-20" />
            <div className="rounded-[2rem] overflow-hidden bg-background aspect-[9/19]">
              <Carousel
                opts={{ loop: true, align: "center" }}
                plugins={[Autoplay({ delay: 3000, stopOnInteraction: false })]}
                className="h-full"
              >
                <CarouselContent className="h-full">
                  {appImages.map((img, i) => (
                    <CarouselItem key={i} className="h-full">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-border rounded-full" />
          </div>
          <div className="absolute inset-0 -z-10 bg-primary/8 rounded-full blur-3xl scale-125" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default BullTechSection;
