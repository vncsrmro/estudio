"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#processo", label: "Processo" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#servicos", label: "Serviços" },
    { href: "#depoimentos", label: "Depoimentos" },
];

const socialLinks = [
    { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
    { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
];

export function Footer() {
    return (
        <footer className="bg-foreground text-white">
            <div className="container mx-auto px-6 lg:px-12">
                {/* Main Footer */}
                <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2"
                    >
                        <a href="#inicio" className="inline-block mb-6">
                            <span className="font-[family-name:var(--font-playfair)] text-2xl font-semibold">
                                Atelier Aura
                            </span>
                            <span className="block text-xs text-accent tracking-[0.3em] uppercase mt-1">
                                Design de Interiores
                            </span>
                        </a>
                        <p className="text-white/60 max-w-md mb-6">
                            Transformamos espaços em experiências. Design de interiores e arquitetura de alto padrão para residências e ambientes corporativos em São Paulo.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-accent hover:bg-accent transition-all duration-300"
                                    aria-label={social.label}
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Navigation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h4 className="text-sm font-medium tracking-wider uppercase mb-6">
                            Navegação
                        </h4>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-white/60 hover:text-accent transition-colors duration-300"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h4 className="text-sm font-medium tracking-wider uppercase mb-6">
                            Contato
                        </h4>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href="tel:+5519960003434"
                                    className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors duration-300"
                                >
                                    <Phone size={16} className="text-accent" />
                                    +55 19 96000-3434
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:contato@atelieraura.com.br"
                                    className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors duration-300"
                                >
                                    <Mail size={16} className="text-accent" />
                                    contato@atelieraura.com.br
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-white/60">
                                <MapPin size={16} className="text-accent mt-1 flex-shrink-0" />
                                <span>
                                    São Paulo, SP<br />
                                    Alphaville & Interior SP
                                </span>
                            </li>
                        </ul>
                    </motion.div>
                </div>

                {/* Bottom */}
                <div className="py-6 border-t border-white/10 text-center">
                    <p className="text-white/40 text-sm">
                        © {new Date().getFullYear()} Atelier Aura. Todos os direitos reservados.
                    </p>
                    <p className="text-white/40 text-sm mt-2">
                        Desenvolvido com 💗 pela{" "}
                        <a
                            href="https://inovasys.com.br"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:text-accent-light transition-colors"
                        >
                            InovaSys
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
