import AnimatedSection from "./AnimatedSection";

const VideoSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto max-w-4xl text-center">
        <AnimatedSection>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-8 md:mb-10">
            <span className="text-gradient-gold">Recado Importante</span>
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <div className="w-full max-w-[320px] sm:max-w-md mx-auto">
            <div className="relative aspect-[9/16] rounded-xl overflow-hidden border border-border glow-gold bg-card">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/V4TlT1lk2pA?rel=0&modestbranding=1&playsinline=1&showinfo=0&controls=1"
                title="Recado Importante"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default VideoSection;
