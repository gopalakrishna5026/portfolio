"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    hoverGlow?: boolean;
}

export default function GlassCard({ children, className, hoverGlow = true }: GlassCardProps) {
    return (
        <motion.div
            whileHover={hoverGlow ? { scale: 1.02, transition: { duration: 0.2 } } : {}}
            className={cn(
                "glass rounded-2xl p-6 transition-all duration-300",
                hoverGlow && "hover:border-accent/40 hover:shadow-[0_0_30px_rgba(255,107,0,0.15)]",
                className
            )}
        >
            {children}
        </motion.div>
    );
}
