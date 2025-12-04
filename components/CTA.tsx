"use client";

import { motion } from "framer-motion";

export function CTA() {
    return (
        <section className="py-24 md:py-32 bg-foreground relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 border border-accent/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 border border-accent/10 rounded-full translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <span className="inline-block w-12 h-[1px] bg-accent mb-8" />
                    <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-white mb-6">
                        Vamos Transformar Seu Espaço?
                    </h2>
                    <p className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                        Agende sua primeira reunião de descoberta para darmos vida ao seu projeto.
                    </p>
                    <motion.a
                        href="https://wa.me/5519960003434?text=Olá! Gostaria de agendar uma consultoria para meu projeto."
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-block px-10 py-5 bg-accent text-white text-lg font-medium tracking-wide hover:bg-accent-light transition-colors duration-300"
                    >
                        Agendar Consultoria
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
