"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const heroImages = [
    {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
        alt: "Sala de estar luxuosa em São Paulo",
    },
    {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
        alt: "Escritório corporativo moderno",
    },
    {
        src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
        alt: "Quarto de luxo minimalista",
    },
    {
        src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1932&auto=format&fit=crop",
        alt: "Cozinha de alto padrão",
    },
];

export function Hero() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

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
        }, 6000);

        return () => {
            emblaApi.off("select", onSelect);
            clearInterval(autoplay);
        };
    }, [emblaApi, onSelect]);

    return (
        <section id="inicio" className="relative h-screen w-full overflow-hidden">
            {/* Carousel */}
            <div className="absolute inset-0" ref={emblaRef}>
                <div className="flex h-full">
                    {heroImages.map((image, index) => (
                        <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover"
                                priority={index === 0}
                                sizes="100vw"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="max-w-4xl"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="mb-6"
                    >
                        <span className="inline-block w-16 h-[1px] bg-accent mb-4" />
                        <p className="text-accent text-sm md:text-base tracking-[0.4em] uppercase font-[family-name:var(--font-inter)]">
                            Design de Interiores
                        </p>
                    </motion.div>

                    <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl text-white font-medium leading-tight mb-6">
                        Atelier Aura
                    </h1>
                    <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl lg:text-3xl text-white/90 italic mb-12">
                        A Elegância do seu Espaço em Harmonia
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.a
                            href="https://wa.me/5519960003434?text=Olá! Gostaria de iniciar meu projeto."
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-8 py-4 bg-accent text-white font-medium tracking-wide hover:bg-accent-light transition-colors duration-300"
                        >
                            Iniciar Seu Projeto
                        </motion.a>
                        <motion.a
                            href="#portfolio"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-8 py-4 border border-white/50 text-white font-medium tracking-wide hover:bg-white/10 transition-colors duration-300"
                        >
                            Ver Portfólio
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Carousel Navigation */}
            <div className="absolute bottom-8 left-0 right-0 z-20 flex items-center justify-center gap-4">
                <button
                    onClick={scrollPrev}
                    className="p-2 text-white/70 hover:text-white transition-colors"
                    aria-label="Anterior"
                >
                    <ChevronLeft size={24} />
                </button>

                <div className="flex gap-2">
                    {heroImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => emblaApi?.scrollTo(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === selectedIndex
                                    ? "bg-accent w-8"
                                    : "bg-white/50 hover:bg-white/80"
                                }`}
                            aria-label={`Slide ${index + 1}`}
                        />
                    ))}
                </div>

                <button
                    onClick={scrollNext}
                    className="p-2 text-white/70 hover:text-white transition-colors"
                    aria-label="Próximo"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Location Bar */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute bottom-0 left-0 right-0 z-20 bg-black/30 backdrop-blur-sm py-4"
            >
                <div className="container mx-auto px-6 flex justify-center gap-8 text-white/70 text-sm tracking-widest">
                    <span>SÃO PAULO</span>
                    <span className="text-accent">•</span>
                    <span>ALPHAVILLE</span>
                    <span className="text-accent">•</span>
                    <span>INTERIOR SP</span>
                </div>
            </motion.div>
        </section>
    );
}
