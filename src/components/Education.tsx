"use client";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const educationData = [
    {
        type: "B.Tech",
        institution: "Guru Nanak Institutions Technical Campus",
        score: "67.8%",
        period: "2017 - 2021"
    },
    {
        type: "Intermediate",
        institution: "Sri Chaitanya Junior College",
        score: "86.3%",
        period: "2015 - 2017"
    },
    {
        type: "SSC",
        institution: "Z.P. High School",
        score: "83.0%",
        period: "2014 - 2015"
    }
];

export default function Education() {
    return (
        <section id="education" className="py-24 px-4">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Academic <span className="text-accent underline decoration-accent/30 underline-offset-8">Background</span></h2>
                </motion.div>

                <div className="space-y-6">
                    {educationData.map((edu, i) => (
                        <motion.div
                            key={edu.type}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ x: 10 }}
                            className="glass p-6 md:p-8 rounded-2xl border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 group hover:border-accent/40 transition-all"
                        >
                            <div className="flex items-center gap-6 text-center md:text-left">
                                <div className="w-16 h-16 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                                    <GraduationCap size={32} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-1">{edu.type}</h3>
                                    <p className="text-white/50">{edu.institution}</p>
                                </div>
                            </div>

                            <div className="text-center md:text-right">
                                <p className="text-3xl font-black text-white/90 group-hover:text-accent transition-colors">{edu.score}</p>
                                <p className="text-xs font-mono uppercase tracking-widest text-white/30">{edu.period}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
