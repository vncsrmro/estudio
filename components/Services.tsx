"use client";

import { motion } from "framer-motion";
import { Home, Building2, Palette } from "lucide-react";

const services = [
    {
        icon: Home,
        title: "Design de Interiores Residencial",
        subtitle: "Luxo",
        description: "Transformamos residências em refúgios sofisticados. Do conceito à execução, criamos ambientes que refletem sua personalidade com elegância e conforto incomparáveis.",
        features: ["Projeto completo 3D", "Seleção de materiais premium", "Acompanhamento de obra"],
    },
    {
        icon: Building2,
        title: "Projetos Corporativos",
        subtitle: "Escritórios Modernos",
        description: "Espaços de trabalho que inspiram produtividade e bem-estar. Designs funcionais que transmitem a identidade da sua empresa com sofisticação.",
        features: ["Layout otimizado", "Ergonomia e conforto", "Ambientes colaborativos"],
    },
    {
        icon: Palette,
        title: "Consultoria Express",
        subtitle: "Decoração & Otimização",
        description: "Soluções rápidas para quem busca transformar ambientes com praticidade. Orientação profissional para maximizar o potencial do seu espaço.",
        features: ["Diagnóstico visual", "Paleta de cores", "Lista de compras curada"],
    },
];

export function Services() {
    return (
        <section id="servicos" className="py-24 md:py-32 bg-white">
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
                        Soluções Sob Medida
                    </h2>
                    <p className="text-muted text-lg max-w-2xl mx-auto">
                        Para a Arquitetura Paulistana
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="group relative p-8 lg:p-10 bg-background border border-border hover:border-accent/30 transition-all duration-500"
                        >
                            {/* Icon */}
                            <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-full border border-accent/30 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                                <service.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors duration-500" />
                            </div>

                            {/* Content */}
                            <span className="block text-accent text-xs tracking-[0.3em] uppercase mb-2">
                                {service.subtitle}
                            </span>
                            <h3 className="font-[family-name:var(--font-playfair)] text-xl lg:text-2xl text-foreground mb-4">
                                {service.title}
                            </h3>
                            <p className="text-muted text-sm leading-relaxed mb-6">
                                {service.description}
                            </p>

                            {/* Features */}
                            <ul className="space-y-2">
                                {service.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground/70">
                                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            {/* Decorative Line */}
                            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
