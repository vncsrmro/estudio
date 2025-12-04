"use client";

import { motion } from "framer-motion";
import { Lightbulb, PenTool, Hammer, CheckCircle } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Descoberta",
        description: "Entendemos suas necessidades, estilo de vida e visão para o espaço. Uma conversa profunda para captar a essência do projeto.",
        icon: Lightbulb,
    },
    {
        number: "02",
        title: "Design Conceitual",
        description: "Criamos moodboards, plantas 3D e selecionamos materiais premium que traduzem sua personalidade em cada detalhe.",
        icon: PenTool,
    },
    {
        number: "03",
        title: "Execução",
        description: "Acompanhamos cada etapa da obra com rigor técnico, garantindo que o projeto saia do papel com perfeição.",
        icon: Hammer,
    },
    {
        number: "04",
        title: "Pós-Entrega",
        description: "Finalizamos com styling e acompanhamento pós-obra, assegurando sua total satisfação com o resultado.",
        icon: CheckCircle,
    },
];

export function Process() {
    return (
        <section id="processo" className="py-24 md:py-32 bg-white">
            <div className="container mx-auto px-6 lg:px-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <span className="inline-block w-12 h-[1px] bg-accent mb-6" />
                    <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
                        Nosso Método
                    </h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">
                        Do Conceito à Entrega
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Vertical Line */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-border -translate-x-1/2" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className={`relative flex flex-col md:flex-row items-center gap-8 mb-16 last:mb-0 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`}
                        >
                            {/* Content */}
                            <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                                <span className="inline-block text-accent text-sm tracking-[0.3em] mb-2">
                                    ETAPA {step.number}
                                </span>
                                <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-foreground mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-muted leading-relaxed max-w-md mx-auto md:mx-0">
                                    {step.description}
                                </p>
                            </div>

                            {/* Icon Circle */}
                            <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-background border-2 border-accent">
                                <step.icon className="w-6 h-6 text-accent" />
                            </div>

                            {/* Spacer for alignment */}
                            <div className="flex-1 hidden md:block" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
