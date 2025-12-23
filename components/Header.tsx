"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Instagram, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { name: "דף הבית", href: "#" },
    { name: "תפריט", href: "#menu" },
    { name: "איפה אנחנו", href: "#locations" },
    { name: "אירועים", href: "#events" },
    { name: "גלריה", href: "#gallery" },
    { name: "צור קשר", href: "#contact" },
];

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-primary-100 shadow-sm">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                {/* CTAs Left (Desktop) */}
                <div className="hidden md:flex items-center gap-4">
                    <Link
                        href="#events"
                        className="bg-primary hover:bg-primary-900 text-white px-4 py-2 rounded-full font-medium transition-colors text-sm"
                    >
                        הזמינו לאירוע
                    </Link>
                    <a
                        href="https://instagram.com/streetcoffee_tlv"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-secondary transition-colors"
                    >
                        <Instagram size={24} />
                    </a>
                </div>

                {/* Nav Center (Desktop) */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-text hover:text-secondary font-medium transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Logo Right */}
                <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary-900">
                    <Coffee className="text-secondary" size={32} />
                    <span>קפה ברחוב</span>
                </Link>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-primary-900 p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-t border-primary-100 overflow-hidden"
                    >
                        <nav className="flex flex-col p-4 gap-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium text-text hover:text-primary transition-colors border-b border-primary-100/50 pb-2"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="flex items-center justify-between mt-4">
                                <Link
                                    href="#events"
                                    onClick={() => setIsOpen(false)}
                                    className="bg-primary text-white px-6 py-2 rounded-full font-bold text-sm"
                                >
                                    הזמינו לאירוע
                                </Link>
                                <a
                                    href="https://instagram.com/streetcoffee_tlv"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:text-secondary p-2"
                                >
                                    <Instagram size={28} />
                                </a>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
