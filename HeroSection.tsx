import AnimatedSection from "./AnimatedSection";
import GlowButton from "./GlowButton";
import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo-arrobas-pro.jpg";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  const heroVideoSrc =
    typeof window !== "undefined"
      ? `https://www.youtube.com/embed/2becggfiLwA?rel=0&modestbranding=1&playsinline=1&showinfo=0&controls=1&origin=${encodeURIComponent(window.location.origin)}`
      : "https://www.youtube.com/embed/2becggfiLwA?rel=0&modestbranding=1&playsinline=1&showinfo=0&controls=1";

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        <AnimatedSection>
          <div className="flex justify-center lg:justify-start mb-6">
            <motion.img
              src={logo}
              alt="Arrobas PRO"
              className="h-28 md:h-36 rounded-xl"
              initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            />
          </div>
        </AnimatedSection>

        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <AnimatedSection delay={0.1}>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5 text-foreground">
              Pecuarista, você sabe o quanto de <span className="text-gradient-gold">dinheiro</span> tá{" "}
              <span className="text-destructive">deixando pra trás</span>?
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
              Com o <strong className="text-foreground">Arrobas PRO</strong> você tem todos os números da sua operação na palma da mão.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="flex flex-col items-center gap-3 mb-6">
              <GlowButton
                onClick={() => document.getElementById("video-hero")?.scrollIntoView({ behavior: "smooth" })}
              >
                Veja o que é um aplicativo feito pra quem vive da pecuária de verdade
              </GlowButton>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="w-6 h-6 text-primary" />
              </motion.div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.35}>
            <div id="video-hero" className="w-full max-w-[320px] sm:max-w-md mx-auto mb-4 scroll-mt-4">
              <iframe
                className="block w-full h-[540px] sm:h-[640px] rounded-xl overflow-hidden border border-border glow-gold bg-card"
                width="100%"
                height="315"
                src={heroVideoSrc}
                title="Arrobas PRO"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="eager"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.38}>
            <div className="text-left max-w-sm mx-auto space-y-2 mb-6">
              {[
                "Saiba o lucro real por cabeça",
                "Veja quanto cada boi vai entregar em arrobas",
                "Encontre o prejuízo antes do abate",
                "Decida com números, não no escuro",
              ].map((b, i) => (
                <p key={i} className="text-foreground text-sm flex items-center gap-2">
                  <span className="text-primary font-bold">•</span> {b}
                </p>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.42}>
            <div className="flex flex-col items-center gap-1 mb-8">
              <p className="text-primary font-semibold text-xs sm:text-sm tracking-wide uppercase">
                Veja como o app funciona
              </p>
              <motion.div
                animate={{ y: [0, 10, 0], opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" as const }}
              >
                <ChevronDown className="w-7 h-7 text-primary" />
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
