"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Residência Jardins",
        category: "Residencial",
        thumbnail: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
        ],
    },
    {
        id: 2,
        title: "Escritório Faria Lima",
        category: "Corporativo",
        thumbnail: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop",
        ],
    },
    {
        id: 3,
        title: "Apartamento Itaim",
        category: "Residencial",
        thumbnail: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1932&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1974&auto=format&fit=crop",
        ],
    },
    {
        id: 4,
        title: "Casa Alphaville",
        category: "Residencial",
        thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2070&auto=format&fit=crop",
        ],
    },
    {
        id: 5,
        title: "Penthouse Pinheiros",
        category: "Residencial",
        thumbnail: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1974&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600607687644-c7f34b5c0f46?q=80&w=2070&auto=format&fit=crop",
        ],
    },
    {
        id: 6,
        title: "Coworking Paulista",
        category: "Corporativo",
        thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
        ],
    },
];

export function Portfolio() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const openLightbox = (project: typeof projects[0]) => {
        setSelectedProject(project);
        setCurrentImageIndex(0);
        document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
        setSelectedProject(null);
        document.body.style.overflow = "auto";
    };

    const nextImage = () => {
        if (selectedProject) {
            setCurrentImageIndex((prev) =>
                prev === selectedProject.images.length - 1 ? 0 : prev + 1
            );
        }
    };

    const prevImage = () => {
        if (selectedProject) {
            setCurrentImageIndex((prev) =>
                prev === 0 ? selectedProject.images.length - 1 : prev - 1
            );
        }
    };

    return (
        <>
            <section id="portfolio" className="py-24 md:py-32 bg-background">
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
                            Portfólio Selecionado
                        </h2>
                        <p className="text-muted text-lg max-w-2xl mx-auto">
                            Projetos que transformam espaços em experiências únicas
                        </p>
                    </motion.div>

                    {/* Masonry Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`group relative cursor-pointer overflow-hidden ${index === 0 ? "md:col-span-2 md:row-span-2" : ""
                                    }`}
                                onClick={() => openLightbox(project)}
                            >
                                <div className={`relative ${index === 0 ? "aspect-[4/3]" : "aspect-[4/3]"}`}>
                                    <Image
                                        src={project.thumbnail}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                                        loading="lazy"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />

                                    {/* Content */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <span className="text-accent text-sm tracking-[0.3em] uppercase mb-2">
                                            {project.category}
                                        </span>
                                        <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-white text-center px-4">
                                            {project.title}
                                        </h3>
                                        <div className="mt-4 w-12 h-[1px] bg-accent" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
                        onClick={closeLightbox}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors z-10"
                            aria-label="Fechar"
                        >
                            <X size={32} />
                        </button>

                        {/* Navigation */}
                        <button
                            onClick={(e) => { e.stopPropagation(); prevImage(); }}
                            className="absolute left-4 md:left-8 p-2 text-white/70 hover:text-white transition-colors z-10"
                            aria-label="Anterior"
                        >
                            <ChevronLeft size={40} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); nextImage(); }}
                            className="absolute right-4 md:right-8 p-2 text-white/70 hover:text-white transition-colors z-10"
                            aria-label="Próximo"
                        >
                            <ChevronRight size={40} />
                        </button>

                        {/* Image */}
                        <motion.div
                            key={currentImageIndex}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="relative w-full h-full max-w-6xl max-h-[80vh] mx-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={selectedProject.images[currentImageIndex]}
                                alt={`${selectedProject.title} - Imagem ${currentImageIndex + 1}`}
                                fill
                                className="object-contain"
                                sizes="100vw"
                                priority
                            />
                        </motion.div>

                        {/* Info */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
                            <h3 className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl text-white mb-2">
                                {selectedProject.title}
                            </h3>
                            <div className="flex gap-2 justify-center">
                                {selectedProject.images.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(index); }}
                                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentImageIndex ? "bg-accent w-6" : "bg-white/50"
                                            }`}
                                        aria-label={`Imagem ${index + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
