"use client";

import Image from "next/image";
import { MapPin, Instagram, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-background py-12 lg:py-20">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content - Right Side (RTL Start) */}
                    <motion.div
                        className="flex-1 text-center lg:text-right space-y-8 z-10"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block bg-primary-100 text-primary-900 px-4 py-2 rounded-full font-bold text-sm tracking-wide shadow-sm">
                            ☕ ספשיאלטי קפה נע
                        </div>

                        <h1 className="text-4xl lg:text-6xl font-black text-primary-900 leading-tight">
                            הקפה הכי טוב בעיר <br />
                            <span className="text-primary">מגיע עד אליך</span>
                        </h1>

                        <p className="text-xl text-gray-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            עגלת קפה ניידת עם אספרסו מעולה, קפה מסונן, משקאות קרים ומאפים טריים.
                            אנחנו מביאים את האנרגיה לכל מקום בתל אביב.
                        </p>

                        {/* Today's Location Snippet */}
                        <div className="bg-white/80 backdrop-blur border border-primary-100 p-4 rounded-xl inline-flex items-center gap-4 shadow-sm">
                            <div className="bg-pop/20 p-2 rounded-full text-primary-900">
                                <MapPin size={24} />
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-bold text-gray-500 uppercase">היום אנחנו ב:</p>
                                <p className="font-bold text-primary-900">פארק הירקון (08:00-12:00)</p>
                            </div>
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                            <a
                                href="#locations"
                                className="bg-secondary hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2 group w-full sm:w-auto justify-center"
                            >
                                איפה אנחנו עכשיו?
                                <MapPin size={20} className="group-hover:animate-bounce" />
                            </a>
                            <a
                                href="https://instagram.com/streetcoffee_tlv"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white border-2 border-primary-900 text-primary-900 hover:bg-primary-50 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
                            >
                                עקבו באינסטגרם
                                <Instagram size={20} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Image Content - Left Side (RTL End) */}
                    <motion.div
                        className="flex-1 relative w-full aspect-square lg:aspect-[4/3]"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {/* Main Image */}
                        <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                            <div className="absolute inset-0 bg-gray-200 animate-pulse" /> {/* Placeholder while loading */}
                            <img
                                src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop"
                                alt="Street Coffee Cart"
                                className="object-cover w-full h-full"
                            />

                            {/* Floating Badge */}
                            <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg max-w-[200px] hidden sm:block">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <span className="font-bold text-xs text-green-700">פתוח עכשיו</span>
                                </div>
                                <p className="text-sm font-medium text-gray-800">בואו לקחת הפסקה של קפה! ☕</p>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-10" />
                        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-pop/20 rounded-full blur-3xl -z-10" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
