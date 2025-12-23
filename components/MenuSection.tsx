"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, Snowflake, Croissant } from "lucide-react";

type MenuItem = {
    name: string;
    desc?: string;
    price: number;
};

type MenuCategory = {
    id: string;
    label: string;
    icon: React.ElementType;
    items: MenuItem[];
};

const menuData: MenuCategory[] = [
    {
        id: "hot",
        label: "קפה חם",
        icon: Coffee,
        items: [
            { name: "אספרסו", desc: "Shot של טוב", price: 8 },
            { name: "אמריקנו", desc: "אספרסו ומים", price: 12 },
            { name: "קפוצ'ינו", desc: "אספרסו וחלב מוקצף", price: 14 },
            { name: "לאטה", desc: "חלב רך עם אספרסו", price: 15 },
            { name: "פלאט וויט", desc: "הבחירה האוסטרלית", price: 16 },
            { name: "קפה פילטר", desc: "V60 מסונן", price: 14 },
        ],
    },
    {
        id: "cold",
        label: "משקאות קרים",
        icon: Snowflake,
        items: [
            { name: "אייס לאטה", price: 16 },
            { name: "קר-קרון", price: 18 },
            { name: "פראפה", price: 20 },
            { name: "קולד ברו", desc: "18 שעות חליטה", price: 18 },
            { name: "לימונענע פריז'ר", desc: "ללא קפה", price: 16 },
        ],
    },
    {
        id: "pastries",
        label: "מאפים",
        icon: Croissant,
        items: [
            { name: "קרואסון חמאה", price: 12 },
            { name: "עוגת גבינה", price: 16 },
            { name: "קוקי שוקולד", price: 10 },
            { name: "בראוני", price: 14 },
        ],
    },
];

export default function MenuSection() {
    const [activeTab, setActiveTab] = useState("hot");

    return (
        <section id="menu" className="py-20 bg-primary-100/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-black text-primary-900 mb-4">התפריט שלנו</h2>
                    <p className="text-xl text-gray-700">קפה מעולה, מאפים טריים וכל מה שטוב</p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-4 mb-12 flex-wrap">
                    {menuData.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveTab(category.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-lg transition-all ${activeTab === category.id
                                    ? "bg-primary text-white shadow-lg scale-105"
                                    : "bg-white text-primary-900 hover:bg-white/80"
                                }`}
                        >
                            <category.icon size={20} />
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-xl border border-primary-100 min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid gap-6 sm:grid-cols-2"
                        >
                            {menuData
                                .find((cat) => cat.id === activeTab)
                                ?.items.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-between items-start border-b border-gray-100 pb-4 last:border-0"
                                    >
                                        <div>
                                            <h3 className="text-lg font-bold text-primary-900">{item.name}</h3>
                                            {item.desc && <p className="text-sm text-gray-500">{item.desc}</p>}
                                        </div>
                                        <span className="font-bold text-secondary text-lg">₪{item.price}</span>
                                    </div>
                                ))}
                        </motion.div>
                    </AnimatePresence>

                    <div className="mt-8 pt-6 border-t border-gray-100 text-center text-sm font-medium text-green-600">
                        🌱 חלב צמחי +₪3
                    </div>
                </div>
            </div>
        </section>
    );
}
