"use client";
import { motion } from "framer-motion";
import { Calendar, Briefcase, MapPin } from "lucide-react";

const experienceData = [
    {
        role: "Frontend / Full Stack Developer",
        company: "Freelance / Production Projects",
        period: "Sep 2024 – Present",
        location: "Hyderabad / Remote",
        details: [
            "Building high-performance Next.js and React.js production applications.",
            "Developing pixel-perfect responsive UI systems for web and mobile.",
            "Creating cross-platform mobile screens using React Native.",
            "Customizing WordPress themes and building complex Elementor layouts.",
            "Implementing secure CRUD dashboards with RBAC (Role-Based Access Control).",
            "Integrating REST APIs and optimizing frontend data fetching."
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 px-4 bg-muted/20 relative">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Work <span className="text-accent">Experience</span></h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
                </motion.div>

                <div className="relative pl-8 md:pl-0">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 top-0 h-full w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent md:-translate-x-1/2" />

                    {experienceData.map((exp, i) => (
                        <div key={i} className="mb-12 relative">
                            {/* Timeline Dot */}
                            <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-accent -translate-x-1/2 border-4 border-background shadow-[0_0_10px_#FF6B00]" />

                            <div className={`flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                <motion.div
                                    initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6 }}
                                    className="w-full md:w-[45%]"
                                >
                                    <div className="glass p-8 rounded-3xl border-accent/20 hover:border-accent/40 transition-all group">
                                        <div className="flex items-center gap-2 text-accent mb-4 font-mono text-xs font-bold tracking-[0.2em] uppercase">
                                            <Briefcase size={14} />
                                            {exp.period}
                                        </div>

                                        <h3 className="text-2xl font-bold mb-1 group-hover:text-accent transition-colors">{exp.role}</h3>
                                        <div className="flex items-center gap-4 text-white/50 text-sm mb-6">
                                            <div className="flex items-center gap-1">
                                                <MapPin size={12} />
                                                {exp.location}
                                            </div>
                                        </div>

                                        <ul className="space-y-3">
                                            {exp.details.map((detail, idx) => (
                                                <li key={idx} className="flex gap-3 text-white/70 text-sm leading-relaxed">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                                                    {detail}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>

                                <div className="hidden md:block w-[10%]" />
                                <div className="w-full md:w-[45%]" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
