"use client";

import { motion } from "framer-motion";
import { Sparkles, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Solutions", href: "#solutions" },
    { name: "Resources", href: "#resources" },
    { name: "Pricing", href: "#pricing" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl"
            >
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-1.5 rounded-lg bg-indigo-500/20 border border-indigo-500/30 group-hover:bg-indigo-500/30 transition-colors">
                        <Sparkles className="w-5 h-5 text-indigo-400" />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-white">Antigravity</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Action Button */}
                <div className="hidden md:flex items-center gap-4">
                    <button className="text-sm font-medium text-zinc-400 hover:text-white transition-colors px-4 py-2">
                        Login
                    </button>
                    <button className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-lg shadow-indigo-500/25 active:scale-95">
                        Get Started
                    </button>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-zinc-400 hover:text-white p-1"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </motion.div>

            {/* Mobile nav dropdown */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-20 left-4 right-4 p-4 rounded-2xl border border-white/10 bg-black/80 backdrop-blur-2xl md:hidden z-40"
                >
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-zinc-400 p-2 hover:text-white transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <hr className="border-white/10" />
                        <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold">
                            Get Started
                        </button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
