import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Target, Clock, Zap, Lightbulb } from 'lucide-react';

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

export default function About() {
    return (
        <div className="pt-20 pb-20">
            <Helmet>
                <title>About | Antigravity</title>
                <meta name="description" content="Our mission is to defy the limits of physics and open the universe to humanity." />
            </Helmet>

            {/* Hero Section */}
            <section className="container mx-auto px-6 mb-24">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
                    }}
                    className="text-center max-w-4xl mx-auto"
                >
                    <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl font-heading font-bold mb-6">
                        We Are <span className="text-primary">Defying</span> Limits.
                    </motion.h1>
                    <motion.p variants={fadeIn} className="text-xl text-gray-400 leading-relaxed">
                        Antigravity was born from a single question: <span className="text-white italic">"What if gravity wasn't a law, but a variable?"</span>
                        We are a team of physicists, engineers, and visionaries dedicated to rewriting the rules of motion.
                    </motion.p>
                </motion.div>
            </section>

            {/* Mission & Vision */}
            <section className="relative py-20 bg-white/5 border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                                <div className="flex items-center gap-4 mb-4">
                                    <Target className="w-8 h-8 text-secondary" />
                                    <h2 className="text-2xl font-bold font-heading">Our Mission</h2>
                                </div>
                                <p className="text-gray-300 leading-relaxed">
                                    To democratize access to the cosmos by developing sustainable, high-efficiency propulsion systems that eliminate the barriers of traditional rocketry.
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-secondary/20 to-primary/20 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                                <div className="flex items-center gap-4 mb-4">
                                    <Lightbulb className="w-8 h-8 text-primary" />
                                    <h2 className="text-2xl font-bold font-heading">Our Vision</h2>
                                </div>
                                <p className="text-gray-300 leading-relaxed">
                                    A future where distance is no longer an obstacle, and humanity can thrive across the stars as easily as we do on Earth.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative aspect-square flex items-center justify-center"
                        >
                            {/* Abstract Visual Representation */}
                            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 blur-[100px] animate-pulse" />
                            <div className="relative z-10 grid grid-cols-2 gap-4 w-full">
                                <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center aspect-square transform translate-y-8">
                                    <span className="text-4xl font-bold text-white mb-2">10+</span>
                                    <span className="text-sm text-gray-400">Years R&D</span>
                                </div>
                                <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center aspect-square">
                                    <span className="text-4xl font-bold text-secondary mb-2">500+</span>
                                    <span className="text-sm text-gray-400">Patents</span>
                                </div>
                                <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center aspect-square transform translate-y-8">
                                    <span className="text-4xl font-bold text-primary mb-2">0</span>
                                    <span className="text-sm text-gray-400">Emissions</span>
                                </div>
                                <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center aspect-square">
                                    <span className="text-4xl font-bold text-white mb-2">∞</span>
                                    <span className="text-sm text-gray-400">Possibilities</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Timeline / Story */}
            <section className="container mx-auto px-6 py-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">The Journey</h2>
                    <p className="text-gray-400">How we turned science fiction into science fact.</p>
                </div>

                <div className="relative border-l-2 border-white/10 ml-4 md:ml-auto md:max-w-3xl space-y-12 pl-8 md:pl-12 py-4">
                    {[
                        { year: "2030", title: "The Breakthrough", desc: "Dr. Arinze discovers the Gravitational Coupling Effect during a particle accelerator experiment." },
                        { year: "2032", title: "Prototype Alpha", desc: "First successful levitation of a 1kg mass using less than 50W of power." },
                        { year: "2035", title: "Antigravity Inc.", desc: "Company founded with seed funding from global future-tech consortiums." },
                        { year: "2040", title: "Commercial Launch", desc: "The AG-1 Thruster becomes available for heavy-lift logistics drones." }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative"
                        >
                            <div className="absolute -left-[41px] md:-left-[59px] top-1 w-5 h-5 rounded-full bg-background border-4 border-secondary" />
                            <div className="flex flex-col md:flex-row gap-2 md:gap-8 md:items-baseline">
                                <span className="text-2xl font-bold text-secondary font-heading">{item.year}</span>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
