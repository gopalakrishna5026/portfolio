"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Tilt from "react-parallax-tilt";
import Image from "next/image";

const roles = [
    "Frontend Specialist",
    "React / Next.js Developer",
    "Mobile UI Developer",
    "Responsive UI Engineer",
    "WordPress Customization Expert",
];

export default function Hero() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px]" />

            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
                {/* Left Content */}
                <div className="text-center lg:text-left">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-accent font-medium tracking-widest uppercase mb-4"
                    >
                        Available for Projects
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                    >
                        Gopala Krishna <br />
                        <span className="text-gradient">Arajala</span>
                    </motion.h1>

                    <div className="h-12 mb-8">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={roles[index]}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="text-xl md:text-2xl text-white/70 font-light"
                            >
                                {roles[index]}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap gap-4 justify-center lg:justify-start"
                    >
                        <a href="#projects">
                            <button className="px-8 py-4 bg-accent text-white rounded-full font-semibold hover:glow-orange transition-all flex items-center gap-2 group cursor-pointer">
                                View Projects
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </a>
                        <a href="#contact">
                            <button className="px-8 py-4 border border-white/10 hover:bg-white/5 rounded-full font-semibold transition-all flex items-center gap-2 cursor-pointer">
                                Contact Me
                            </button>
                        </a>
                    </motion.div>
                </div>

                {/* Right Content - 3D Photo Effect */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="relative flex justify-center group"
                >
                    <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} perspective={1000} transitionSpeed={1500} className="relative z-20">
                        <div className="relative w-72 h-96 md:w-80 md:h-[450px]">
                            {/* Outer Glow */}
                            <div className="absolute inset-0 bg-accent/30 blur-[100px] -z-10 group-hover:bg-accent/50 transition-colors duration-500" />

                            {/* Photo Card */}
                            <div className="w-full h-full glass rounded-[40px] overflow-hidden border border-white/20 relative shadow-2xl">
                                {/* Image */}
                                <div className="absolute inset-0 group-hover:opacity-90 transition-opacity overflow-hidden">
                                    <Image
                                        src="/profile-realistic.png"
                                        alt="Gopala Krishna Arajala"
                                        fill
                                        className="object-cover scale-[1.3] translate-y-[-2%]"
                                    />
                                </div>

                                {/* Orange Splash Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-accent/20 to-transparent mix-blend-multiply opacity-60 group-hover:opacity-80 transition-opacity" />

                                {/* UI Elements inside card */}
                                <div className="absolute bottom-8 left-8 right-8 z-30">
                                    <div className="glass p-4 rounded-2xl border-white/20 backdrop-blur-md">
                                        <p className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50 mb-1">Status</p>
                                        <p className="text-sm font-bold flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            Designing the Future
                                        </p>
                                    </div>
                                </div>

                                {/* Decorative glow lines */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
                            </div>

                            {/* Floating elements outside card */}
                            <motion.div
                                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-10 -left-10 glass p-5 rounded-3xl border-accent/40 z-30 shadow-xl"
                            >
                                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white font-bold text-xl shadow-[0_0_20px_rgba(255,107,0,0.5)]">
                                    JS
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-1/2 -right-12 glass p-4 rounded-3xl border-white/20 z-30 shadow-xl backdrop-blur-xl"
                            >
                                <div className="flex flex-col gap-2">
                                    <div className="w-8 h-1 bg-accent rounded-full" />
                                    <div className="w-12 h-1 bg-white/20 rounded-full" />
                                    <div className="w-6 h-1 bg-white/20 rounded-full" />
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -bottom-8 -right-8 glass px-6 py-4 rounded-2xl border-accent/40 z-30 flex items-center gap-3 shadow-xl"
                            >
                                <div className="w-3 h-3 rounded-full bg-accent" />
                                <p className="text-xs font-black uppercase tracking-widest italic">Full Stack</p>
                            </motion.div>
                        </div>
                    </Tilt>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
            >
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
            </motion.div>
        </section>
    );
}
