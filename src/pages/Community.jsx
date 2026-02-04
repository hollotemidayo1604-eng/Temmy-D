import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Twitter, Github, Linkedin, MessageCircle, Users, Mail } from 'lucide-react';

export default function Community() {
    return (
        <div className="pt-20 pb-20">
            <Helmet>
                <title>Community | Antigravity</title>
                <meta name="description" content="Join the Antigravity community and connect with the future." />
            </Helmet>

            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-20 max-w-2xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-heading font-bold mb-6"
                    >
                        Join the <span className="text-secondary">Revolution</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-400"
                    >
                        Collaborate, share ideas, and help shape the future of antigravity technology.
                    </motion.p>
                </div>

                {/* Social Hub */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
                    {[
                        { icon: Twitter, name: "Twitter / X", desc: "Follow for latest updates and news.", label: "Follow @antigravity", color: "hover:border-blue-400 hover:text-blue-400" },
                        { icon: Github, name: "GitHub", desc: "Contribute to our open-source control algorithms.", label: "Star Repository", color: "hover:border-gray-200 hover:text-gray-200" },
                        { icon: MessageCircle, name: "Discord", desc: "Real-time discussions with our engineers", label: "Join Server", color: "hover:border-indigo-400 hover:text-indigo-400" }
                    ].map((social, i) => (
                        <motion.a
                            href="#"
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`glass-card group border border-white/10 ${social.color} transition-all duration-300 flex flex-col items-center text-center p-8`}
                        >
                            <social.icon className="w-12 h-12 mb-4 opacity-80 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">{social.name}</h3>
                            <p className="text-gray-400 text-sm mb-6">{social.desc}</p>
                            <span className="mt-auto px-6 py-2 rounded-full border border-white/20 bg-white/5 text-sm font-medium group-hover:bg-white/10 transition-colors">
                                {social.label}
                            </span>
                        </motion.a>
                    ))}
                </div>

                {/* Newsletter Section */}
                <section className="relative rounded-3xl overflow-hidden glass border border-white/10">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10" />
                    <div className="relative z-10 px-6 py-16 md:px-12 md:py-20 text-center">
                        <Users className="w-12 h-12 mx-auto mb-6 text-white opacity-80" />
                        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Stay in Orbit</h2>
                        <p className="text-gray-400 max-w-lg mx-auto mb-10">
                            Subscribe to our monthly newsletter. No spam, just pure science and updates on our journey to the stars.
                        </p>

                        <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                            <div className="relative flex-grow">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-black/40 border border-white/10 rounded-full py-3 pl-11 pr-4 focus:outline-none focus:border-secondary text-white transition-colors"
                                />
                            </div>
                            <button className="btn-primary whitespace-nowrap">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </section>
            </div>
        </div>
    );
}
