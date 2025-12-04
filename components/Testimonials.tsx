"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

const testimonials = [
    {
        id: 1,
        name: "Fernanda Almeida",
        location: "Jardins, São Paulo",
        text: "O Atelier Aura transformou nossa casa em um verdadeiro refúgio. Cada detalhe foi pensado com carinho e sofisticação. Superou todas as expectativas.",
    },
    {
        id: 2,
        name: "Ricardo Mendes",
        location: "Alphaville",
        text: "Profissionalismo impecável do início ao fim. O resultado do nosso escritório ficou além do que imaginávamos. Recomendo fortemente.",
    },
    {
        id: 3,
        name: "Mariana Costa",
        location: "Itaim Bibi, São Paulo",
        text: "A equipe entendeu exatamente o que queríamos. O apartamento ficou lindo, funcional e com a nossa cara. Experiência extraordinária.",
    },
    {
        id: 4,
        name: "Carlos Eduardo",
        location: "Pinheiros, São Paulo",
        text: "Contratamos a consultoria express e ficamos impressionados. Com poucas mudanças, o ambiente ganhou vida e personalidade.",
    },
];

export function Testimonials() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: "center",
    });
    const [selectedIndex, setSelectedIndex] = useState(0);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on("select", onSelect);

        // Auto-play
        const autoplay = setInterval(() => {
            emblaApi.scrollNext();
        }, 5000);

        return () => {
            emblaApi.off("select", onSelect);
            clearInterval(autoplay);
        };
    }, [emblaApi, onSelect]);

    return (
        <section id="depoimentos" className="py-24 md:py-32 bg-background">
            <div className="container mx-auto px-6 lg:px-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block w-12 h-[1px] bg-accent mb-6" />
                    <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
                        O que Nossos Clientes Dizem
                    </h2>
                </motion.div>

                {/* Carousel */}
                <div className="overflow-hidden max-w-4xl mx-auto" ref={emblaRef}>
                    <div className="flex">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="flex-[0_0_100%] min-w-0 px-4"
                            >
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="text-center py-8"
                                >
                                    <Quote className="w-10 h-10 text-accent/30 mx-auto mb-6" />
                                    <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl lg:text-3xl text-foreground italic leading-relaxed mb-8">
                                        &ldquo;{testimonial.text}&rdquo;
                                    </p>
                                    <div className="w-12 h-[1px] bg-accent mx-auto mb-6" />
                                    <p className="text-foreground font-medium mb-1">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-muted text-sm">
                                        {testimonial.location}
                                    </p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dots */}
                <div className="flex gap-2 justify-center mt-8">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => emblaApi?.scrollTo(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === selectedIndex
                                    ? "bg-accent w-8"
                                    : "bg-foreground/20 hover:bg-foreground/40"
                                }`}
                            aria-label={`Depoimento ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
