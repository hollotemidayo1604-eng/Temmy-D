import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Cpu, Rocket, Activity } from 'lucide-react';

const features = [
    { icon: Zap, title: "Zero Point Energy", desc: "Harnessing the quantum vacuum for limitless, clean energy reserves." },
    { icon: Shield, title: "Gravitational Shielding", desc: "Advanced field generation protects against G-forces and debris." },
    { icon: Globe, title: "Planetary Access", desc: "Seamless entry and exit from planetary atmospheres without heat friction." },
    { icon: Cpu, title: "AI Navigation", desc: "Quantum computing cores for real-time trajectory calculation." },
    { icon: Rocket, title: "Reactionless Drive", desc: "Propulsion without propellant. Infinite range, zero emissions." },
    { icon: Activity, title: "Bio-Stasis", desc: "Long-duration travel support systems for human physiology." }
];

export default function Features() {
    return (
        <div className="pt-20 pb-20">
            <Helmet>
                <title>Features | Antigravity</title>
                <meta name="description" content="Explore the cutting-edge technology behind our antigravity propulsion systems." />
            </Helmet>

            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-heading font-bold mb-6"
                    >
                        Future Tech. <span className="text-secondary">Now.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-400 max-w-2xl mx-auto"
                    >
                        Our platform is built on breakthroughs in physics that were once thought impossible.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="glass-card hover:shadow-[0_0_30px_rgba(108,99,255,0.2)] group"
                        >
                            <div className="w-14 h-14 rounded-full bg-surface-highlight flex items-center justify-center mb-6 border border-white/10 group-hover:border-secondary/50 transition-colors">
                                <feature.icon className="w-7 h-7 text-secondary" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 font-heading">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
