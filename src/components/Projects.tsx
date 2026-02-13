"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github, Search } from "lucide-react";
import Tilt from "react-parallax-tilt";
import Image from "next/image";

const projects = [
    {
        title: "BookMyTheater",
        desc: "OTT-style UI screens and reusable components for web and mobile platforms.",
        tech: ["React", "React Native", "Tailwind"],
        image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=1000&auto=format&fit=crop",
        gradient: "from-blue-600/40 to-cyan-600/40"
    },
    {
        title: "Diary Souls",
        desc: "A personal journal system with secure CRUD flows and clean dashboard modules.",
        tech: ["Next.js", "PostgreSQL", "Prisma"],
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop",
        gradient: "from-purple-600/40 to-pink-600/40"
    },
    {
        title: "Limousine Ride",
        desc: "Premium car rental frontend with API-driven fleet displays and booking pages.",
        tech: ["React", "Material UI", "Axios"],
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop",
        gradient: "from-slate-700/40 to-black-600/40"
    },
    {
        title: "Rudra Home Tuitions",
        desc: "Dashboard interfaces for teachers and students with role-based access control.",
        tech: ["Next.js", "Node.js", "Tailwind"],
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
        gradient: "from-orange-600/40 to-yellow-600/40"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 px-4 relative overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-accent underline decoration-accent/30 underline-offset-8">Projects</span></h2>
                        <p className="text-white/50 max-w-xl">A selection of my recent works across web and mobile ecosystems.</p>
                    </div>
                    <button className="text-accent hover:underline flex items-center gap-2 mb-2 font-medium">
                        View All Projects <ArrowIcon />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {projects.map((proj, i) => (
                        <motion.div
                            key={proj.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Tilt
                                tiltMaxAngleX={5}
                                tiltMaxAngleY={5}
                                glareEnable={true}
                                glareMaxOpacity={0.15}
                                glareBorderRadius="24px"
                                className="h-full"
                            >
                                <div className="glass rounded-3xl overflow-hidden border-white/5 group h-full flex flex-col hover:border-accent/40 transition-all">
                                    {/* Image Container */}
                                    <div className="relative h-64 overflow-hidden">
                                        <div className={`absolute inset-0 bg-gradient-to-br ${proj.gradient} mix-blend-overlay z-10`} />
                                        <Image
                                            src={proj.image}
                                            alt={proj.title}
                                            fill
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-center justify-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                                                <Search className="text-white" size={20} />
                                            </div>
                                            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                                                <Github className="text-white" size={20} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8 flex flex-col flex-grow">
                                        <div className="flex gap-2 flex-wrap mb-4">
                                            {proj.tech.map(t => (
                                                <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-white/60 group-hover:text-accent transition-colors">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        <h3 className="text-2xl font-bold mb-3">{proj.title}</h3>
                                        <p className="text-white/60 mb-6 leading-relaxed flex-grow">{proj.desc}</p>

                                        <button className="flex items-center gap-2 group/btn text-sm font-bold text-accent">
                                            VIEW CASE STUDY
                                            <div className="h-0.5 w-4 bg-accent transition-all group-hover/btn:w-10" />
                                        </button>
                                    </div>
                                </div>
                            </Tilt>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ArrowIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
    );
}
