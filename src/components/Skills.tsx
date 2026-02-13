"use client";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
    Code2, Layout, Database, Wrench, Monitor, Smartphone,
    Layers, Package, Settings, Globe, Search, Terminal
} from "lucide-react";

interface SkillItem {
    name: string;
    icon: any;
    level: number;
}

interface SkillCategory {
    title: string;
    skills: SkillItem[];
}

const categories: SkillCategory[] = [
    {
        title: "Frontend",
        skills: [
            { name: "React.js", icon: Code2, level: 90 },
            { name: "Next.js", icon: Globe, level: 85 },
            { name: "React Native", icon: Smartphone, level: 80 },
            { name: "Tailwind CSS", icon: Layout, level: 95 },
            { name: "JavaScript", icon: Terminal, level: 88 }
        ],
    },
    {
        title: "UI & Libraries",
        skills: [
            { name: "Material UI", icon: Layers, level: 85 },
            { name: "Mantine UI", icon: Package, level: 75 },
            { name: "shadcn/ui", icon: Monitor, level: 90 },
            { name: "Bootstrap", icon: Layout, level: 85 }
        ],
    },
    {
        title: "Backend & DB",
        skills: [
            { name: "Node.js", icon: Settings, level: 70 },
            { name: "Express.js", icon: Terminal, level: 75 },
            { name: "PostgreSQL", icon: Database, level: 78 },
            { name: "MySQL", icon: Database, level: 82 },
            { name: "Prisma ORM", icon: Wrench, level: 80 }
        ],
    },
    {
        title: "CMS & Tools",
        skills: [
            { name: "WordPress", icon: Globe, level: 90 },
            { name: "Elementor", icon: Layout, level: 95 },
            { name: "GitHub", icon: Code2, level: 88 },
            { name: "Postman", icon: Monitor, level: 85 },
            { name: "Figma", icon: Search, level: 70 }
        ],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 px-4 bg-muted/30">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Tech <span className="text-accent">Stack</span></h2>
                    <p className="text-white/50 max-w-2xl mx-auto">Modern tools I use to bring ideas to life across web and mobile platforms.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                <span className="w-8 h-px bg-accent/50" />
                                {category.title}
                            </h3>

                            <div className="space-y-4">
                                {category.skills.map((skill) => (
                                    <Tilt
                                        key={skill.name}
                                        tiltMaxAngleX={15}
                                        tiltMaxAngleY={15}
                                        glareEnable={true}
                                        glareMaxOpacity={0.1}
                                        perspective={800}
                                    >
                                        <div className="glass p-4 rounded-xl border-white/5 group hover:border-accent/40 transition-colors">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="p-2 rounded-lg bg-white/5 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                                                    <skill.icon size={18} />
                                                </div>
                                                <span className="font-medium">{skill.name}</span>
                                            </div>

                                            {/* Skill Bar */}
                                            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.5 }}
                                                    className="h-full bg-accent"
                                                />
                                            </div>
                                        </div>
                                    </Tilt>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
