"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Layers, Zap, Globe, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
    {
        title: "Global Distribution",
        description: "Deploy your interfaces to every corner of the world instantly.",
        icon: Globe,
        className: "md:col-span-2 md:row-span-1 bg-indigo-500/5 border-indigo-500/10",
    },
    {
        title: "Instant Scaling",
        description: "Automatic scaling for high-traffic demands.",
        icon: Zap,
        className: "md:col-span-1 md:row-span-1 bg-purple-500/5 border-purple-500/10",
    },
    {
        title: "Secure by Design",
        description: "Enterprise-grade encryption and security protocols.",
        icon: Shield,
        className: "md:col-span-1 md:row-span-2 bg-blue-500/5 border-blue-500/10",
    },
    {
        title: "Modular Layouts",
        description: "Build complex interfaces with simple atomic components and layouts.",
        icon: Layers,
        className: "md:col-span-2 md:row-span-1 bg-zinc-500/5 border-zinc-500/10",
    },
];

export default function Hero() {
    return (
        <section className="relative min-h-screen pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-4">
            {/* Mesh Gradients */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[140px] rounded-full" />
                <div className="absolute top-[20%] -right-[10%] w-[35%] h-[35%] bg-purple-600/15 blur-[140px] rounded-full" />
                <div className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] bg-blue-600/10 blur-[140px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-10"
                >
                    <Sparkles className="w-4 h-4" />
                    <span>Built for high-level developers</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] text-white"
                >
                    ENGINEERING
                    <br />
                    <span className="bg-gradient-to-r from-indigo-400 via-indigo-200 to-indigo-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
                        PERFECTION
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed"
                >
                    Experience the intersection of high-performance architecture and stunning visual design. A scalable foundation for your next masterpiece.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <button className="group relative px-8 py-4 rounded-full bg-white text-black font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl">
                        <span className="relative z-10 flex items-center gap-2">
                            Start Building
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-x-0 -top-[100%] h-[300%] w-full bg-gradient-to-r from-transparent via-white/40 to-transparent -rotate-45 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
                    </button>
                    <button className="px-8 py-4 rounded-full bg-transparent border border-white/10 text-white font-medium text-lg hover:bg-white/5 transition-colors">
                        View Components
                    </button>
                </motion.div>
            </div>

            {/* Bento Grid */}
            <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-4 gap-4 px-4">
                {features.map((feature, index) => (
                    <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={cn(
                            "p-8 rounded-3xl border backdrop-blur-sm flex flex-col justify-between group hover:border-white/20 transition-all cursor-default",
                            feature.className
                        )}
                    >
                        <div className="p-3 w-fit rounded-2xl bg-white/5 border border-white/10 mb-6 group-hover:scale-110 transition-transform">
                            <feature.icon className="w-6 h-6 text-indigo-400" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-zinc-400 leading-relaxed text-sm">{feature.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Background Dots */}
            <div className="absolute inset-0 -z-10 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, backgroundSize: '48px 48px' }} />
        </section>
    );
}
