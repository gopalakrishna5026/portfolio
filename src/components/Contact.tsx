"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, Send, AlertCircle } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import confetti from "canvas-confetti";

const contactInfo = [
    { icon: Mail, label: "Email", value: "gopalakrishna0902@gmail.com", copy: true },
    { icon: Phone, label: "Mobile", value: "+91 7569708367", copy: true },
    { icon: MapPin, label: "Location", value: "Hyderabad, India", copy: false },
];

export default function Contact() {
    const [copied, setCopied] = useState<string | null>(null);
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleCopy = (val: string) => {
        navigator.clipboard.writeText(val);
        setCopied(val);
        setTimeout(() => setCopied(null), 2000);
    };

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!formData.name.trim()) newErrors.name = "Full Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email Address is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }
        if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
        return newErrors;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        setIsSubmitting(true);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "YOUR_ACCESS_KEY_HERE", // Replace with your real access key
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    subject: `New Portfolio Message from ${formData.name}`,
                }),
            });

            const result = await response.json();

            if (result.success) {
                setIsSuccess(true);
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ["#FF6B00", "#ffffff", "#1a1a1a"],
                });
                setFormData({ name: "", email: "", message: "" });
            } else {
                setErrors({ submit: "Something went wrong. Please try again." });
            }
        } catch (error) {
            setErrors({ submit: "Failed to send message. Please check your connection." });
        } finally {
            setIsSubmitting(false);
        }

        // Reset success message after 5 seconds
        if (isSuccess) {
            setTimeout(() => {
                setIsSuccess(false);
            }, 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
        if (errors[id]) {
            setErrors((prev) => {
                const newErrs = { ...prev };
                delete newErrs[id];
                return newErrs;
            });
        }
    };

    return (
        <section id="contact" className="py-24 px-4 bg-background relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] -z-10" />

            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left Side: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's <span className="text-accent underline decoration-accent/30 underline-offset-8">Connect</span></h2>
                        <p className="text-white/60 mb-12 max-w-md leading-relaxed">
                            Have a project in mind or just want to chat about development?
                            Feel free to reach out. I'm always open to new opportunities and creative collaborations.
                        </p>

                        <div className="space-y-6">
                            {contactInfo.map((info) => (
                                <div key={info.label} className="flex items-center gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all border border-white/10 group-hover:border-accent">
                                        <info.icon size={24} />
                                    </div>
                                    <div className="flex-grow">
                                        <p className="text-xs font-bold uppercase tracking-widest text-white/30 mb-1">{info.label}</p>
                                        <p className="text-lg font-medium">{info.value}</p>
                                    </div>
                                    {info.copy && (
                                        <button
                                            onClick={() => handleCopy(info.value)}
                                            className="p-3 rounded-xl hover:bg-white/5 text-white/40 hover:text-accent transition-colors"
                                            title="Copy to clipboard"
                                        >
                                            {copied === info.value ? <Check size={18} /> : <Copy size={18} />}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <GlassCard className="p-8 md:p-10 border-accent/10 relative overflow-hidden">
                            <AnimatePresence mode="wait">
                                {isSuccess ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.1 }}
                                        className="h-full flex flex-col items-center justify-center text-center py-10"
                                    >
                                        <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                                            <Check size={40} />
                                        </div>
                                        <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                        <p className="text-white/60">Thank you for reaching out. I'll get back to you shortly.</p>
                                    </motion.div>
                                ) : (
                                    <form key="form" className="space-y-8" onSubmit={handleSubmit}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="flex flex-col gap-1">
                                                <div className="relative group/field">
                                                    <input
                                                        type="text"
                                                        id="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        placeholder=" "
                                                        className={`peer w-full bg-transparent border-b-2 ${errors.name ? 'border-red-500/50' : 'border-white/10'} py-3 text-white outline-none focus:border-accent transition-all pl-0`}
                                                    />
                                                    <label
                                                        htmlFor="name"
                                                        className={`absolute left-0 top-3 ${errors.name ? 'text-red-400' : 'text-white/30'} text-sm font-medium tracking-wide uppercase pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs`}
                                                    >
                                                        Full Name
                                                    </label>
                                                    <div className={`absolute bottom-0 left-0 w-0 h-0.5 ${errors.name ? 'bg-red-500' : 'bg-accent'} transition-all group-hover/field:w-full`} />
                                                </div>
                                                {errors.name && <p className="text-[10px] text-red-400 flex items-center gap-1 mt-1 font-bold tracking-wider uppercase"><AlertCircle size={10} /> {errors.name}</p>}
                                            </div>

                                            <div className="flex flex-col gap-1">
                                                <div className="relative group/field">
                                                    <input
                                                        type="text"
                                                        id="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        placeholder=" "
                                                        className={`peer w-full bg-transparent border-b-2 ${errors.email ? 'border-red-500/50' : 'border-white/10'} py-3 text-white outline-none focus:border-accent transition-all pl-0`}
                                                    />
                                                    <label
                                                        htmlFor="email"
                                                        className={`absolute left-0 top-3 ${errors.email ? 'text-red-400' : 'text-white/30'} text-sm font-medium tracking-wide uppercase pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs`}
                                                    >
                                                        Email Address
                                                    </label>
                                                    <div className={`absolute bottom-0 left-0 w-0 h-0.5 ${errors.email ? 'bg-red-500' : 'bg-accent'} transition-all group-hover/field:w-full`} />
                                                </div>
                                                {errors.email && <p className="text-[10px] text-red-400 flex items-center gap-1 mt-1 font-bold tracking-wider uppercase"><AlertCircle size={10} /> {errors.email}</p>}
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <div className="relative group/field">
                                                <textarea
                                                    id="message"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    rows={4}
                                                    placeholder=" "
                                                    className={`peer w-full bg-transparent border-b-2 ${errors.message ? 'border-red-500/50' : 'border-white/10'} py-3 text-white outline-none focus:border-accent transition-all pl-0 resize-none`}
                                                ></textarea>
                                                <label
                                                    htmlFor="message"
                                                    className={`absolute left-0 top-3 ${errors.message ? 'text-red-400' : 'text-white/30'} text-sm font-medium tracking-wide uppercase pointer-events-none transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:-top-6 peer-[:not(:placeholder-shown)]:text-xs`}
                                                >
                                                    Your Message
                                                </label>
                                                <div className={`absolute bottom-0 left-0 w-0 h-0.5 ${errors.message ? 'bg-red-500' : 'bg-accent'} transition-all group-hover/field:w-full`} />
                                            </div>
                                            {errors.message && <p className="text-[10px] text-red-400 flex items-center gap-1 mt-1 font-bold tracking-wider uppercase"><AlertCircle size={10} /> {errors.message}</p>}
                                        </div>

                                        {errors.submit && (
                                            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm">
                                                <AlertCircle size={18} />
                                                {errors.submit}
                                            </div>
                                        )}

                                        <button
                                            disabled={isSubmitting}
                                            className="w-full py-5 bg-accent text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:glow-orange transition-all group overflow-hidden relative disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <span className="relative z-10 flex items-center gap-3">
                                                {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                                                {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                            </span>
                                            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                        </button>
                                    </form>
                                )}
                            </AnimatePresence>
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
