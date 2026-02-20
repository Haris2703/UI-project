"use client";

import { motion } from "framer-motion";

export function ScrollIndicator() {
    return (
        <div className="flex justify-center pb-10">
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-6 h-10 rounded-full border-2 border-white/10 flex justify-center p-1"
            >
                <div className="w-1 h-2 bg-indigo-500 rounded-full" />
            </motion.div>
        </div>
    );
}
