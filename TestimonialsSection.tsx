import AnimatedSection from "./AnimatedSection";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import user1 from "@/assets/user1.jpg";
import user2 from "@/assets/user2.jpg";
import user3 from "@/assets/user3.jpg";
import user4 from "@/assets/user4.jpg";
import user5 from "@/assets/user5.jpg";
import user6 from "@/assets/user6.jpg";
import user7 from "@/assets/user7.jpg";

const testimonials = [
  {
    text: "Nunca fui de tecnologia, mas esse app é simples demais. Agora sei se o lote tá dando lucro antes de vender.",
    name: "Carlos M.",
    location: "Goiás",
    avatar: user1,
  },
  {
    text: "Descobri que tava vendendo boi cedo demais. Só de ajustar isso, meu resultado mudou.",
    name: "José R.",
    location: "Mato Grosso do Sul",
    avatar: user2,
  },
  {
    text: "Antes eu anotava tudo em caderno e nunca batia. Agora tá tudo no celular, na hora.",
    name: "Antônio S.",
    location: "Minas Gerais",
    avatar: user3,
  },
  {
    text: "Nunca imaginei usar um app pro gado. Agora não largo mais. Controlo tudo pelo celular.",
    name: "Pedro L.",
    location: "Tocantins",
    avatar: user4,
  },
  {
    text: "Meu contador vivia reclamando que eu não tinha os números. Agora mando tudo certinho do app.",
    name: "Marcos V.",
    location: "Mato Grosso",
    avatar: user5,
  },
  {
    text: "Já perdi dinheiro vendendo boi na hora errada. Com o app eu vejo o momento certo pra negociar.",
    name: "Ricardo F.",
    location: "Pará",
    avatar: user6,
  },
  {
    text: "O melhor é que não precisa de internet boa. Aqui no sítio pega mal, mas o app roda liso.",
    name: "Joaquim D.",
    location: "Bahia",
    avatar: user7,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((p) => (p + 1) % testimonials.length);

  return (
    <section className="section-padding bg-green-gradient">
      <div className="container mx-auto max-w-3xl">
        <AnimatedSection>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-10 text-foreground">
            Quem Usa, <span className="text-gradient-gold">Aprova</span>
          </h2>
        </AnimatedSection>
        <div className="relative">
          <div className="bg-card-gradient border border-border rounded-xl p-6 md:p-10 min-h-[200px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <Quote className="w-8 h-8 text-primary/40 mx-auto mb-4" />
                <p className="text-foreground text-base md:text-lg italic mb-6 leading-relaxed">
                  "{testimonials[current].text}"
                </p>
                <Avatar className="w-14 h-14 mx-auto mb-2 border-2 border-primary/30">
                  <AvatarImage src={testimonials[current].avatar} alt={testimonials[current].name} className="object-cover" />
                  <AvatarFallback>{testimonials[current].name[0]}</AvatarFallback>
                </Avatar>
                <p className="text-primary font-heading font-bold">{testimonials[current].name}</p>
                <p className="text-muted-foreground text-sm">{testimonials[current].location}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-secondary/50 border border-border flex items-center justify-center hover:bg-primary/20 transition-colors">
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-muted"}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full bg-secondary/50 border border-border flex items-center justify-center hover:bg-primary/20 transition-colors">
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
