"use client";

import { motion } from "framer-motion";

export default function LocationBanner() {
    return (
        <div className="bg-pop text-primary-900 py-3 overflow-hidden border-y border-primary-900/10">
            <div className="flex whitespace-nowrap">
                <motion.div
                    className="flex gap-8 items-center"
                    animate={{ x: ["0%", "100%"] }} // Move right for RTL marquee? Or Left? 
                    // RTL Marquee usually moves Right to Left (reading direction) or Left to Right?
                    // Usually Marquees move towards the "End" (Left in RTL). 
                    // Let's try standard marquee movement.
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                >
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center gap-8 text-lg font-bold">
                            <span>☕ היום: פארק הירקון (08:00-12:00) → דיזנגוף סנטר (14:00-18:00)</span>
                            <span>•</span>
                            <span className="opacity-75">מחר: שוק הכרמל (08:00-13:00)</span>
                            <span>•</span>
                        </div>
                    ))}
                </motion.div>
                <motion.div
                    className="flex gap-8 items-center"
                    animate={{ x: ["0%", "100%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                >
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center gap-8 text-lg font-bold">
                            <span>☕ היום: פארק הירקון (08:00-12:00) → דיזנגוף סנטר (14:00-18:00)</span>
                            <span>•</span>
                            <span className="opacity-75">מחר: שוק הכרמל (08:00-13:00)</span>
                            <span>•</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
