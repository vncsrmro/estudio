"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#processo", label: "Processo" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#servicos", label: "Serviços" },
    { href: "#depoimentos", label: "Depoimentos" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                    isScrolled
                        ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
                        : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
                    {/* Logo */}
                    <a href="#inicio" className="flex flex-col">
                        <span className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl font-semibold text-foreground tracking-wide">
                            Atelier Aura
                        </span>
                        <span className="text-[10px] md:text-xs text-accent tracking-[0.3em] uppercase">
                            Design de Interiores
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="font-[family-name:var(--font-inter)] text-sm text-foreground/80 hover:text-accent transition-colors duration-300 tracking-wide"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="https://wa.me/5519960003434?text=Olá! Gostaria de agendar uma consultoria."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-4 px-6 py-2.5 bg-accent text-white text-sm font-medium rounded-sm hover:bg-accent-light transition-colors duration-300 tracking-wide"
                        >
                            Agendar Consultoria
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden p-2 text-foreground"
                        aria-label="Menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-white pt-24 px-6 lg:hidden"
                    >
                        <nav className="flex flex-col gap-6">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="font-[family-name:var(--font-playfair)] text-2xl text-foreground hover:text-accent transition-colors border-b border-border pb-4"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.a
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                                href="https://wa.me/5519960003434?text=Olá! Gostaria de agendar uma consultoria."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 px-6 py-4 bg-accent text-white text-center text-lg font-medium rounded-sm"
                            >
                                Agendar Consultoria
                            </motion.a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
