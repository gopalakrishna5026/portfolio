"use client";
import { motion } from "framer-motion";
import GlassCard from "./ui/GlassCard";

export default function About() {
    return (
        <section id="about" className="py-24 px-4 bg-background relative overflow-hidden">
            <div className="container mx-auto max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-accent underline decoration-accent/30 underline-offset-8">Me</span></h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
                </motion.div>

                <GlassCard className="text-xl md:text-2xl leading-relaxed text-white/80 p-8 md:p-12 border-accent/10">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        I’m a <span className="text-white font-bold">frontend-focused full stack developer</span> with hands-on experience building responsive web and mobile UI systems using <span className="text-accent">React, Next.js, and React Native</span>.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="mt-6"
                    >
                        I specialize in <span className="text-white font-medium italic">mobile-first UI</span>, reusable component systems, CRUD dashboards, and WordPress customization. My goal is to bridge the gap between complex logic and stunning visual interfaces.
                    </motion.p>

                    <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                        {[
                            { label: "Experience", val: "1+ Year" },
                            { label: "Completed", val: "15+ Proj" },
                            { label: "Location", val: "Hyderabad" },
                            { label: "Available", val: "Full Time" }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05, color: "#FF6B00" }}
                                className="transition-colors"
                            >
                                <p className="text-3xl font-bold">{stat.val}</p>
                                <p className="text-xs text-white/40 uppercase tracking-widest">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </GlassCard>
            </div>

            {/* Decorative blurred circle */}
            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-[100px]" />
        </section>
    );
}
