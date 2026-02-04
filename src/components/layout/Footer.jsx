import React from 'react';
import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="border-t border-white/5 bg-black/40 backdrop-blur-sm mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2 space-y-4">
                        <div className="flex items-center gap-2">
                            <Zap className="w-6 h-6 text-secondary" />
                            <span className="text-xl font-bold font-heading">ANTIGRAVITY</span>
                        </div>
                        <p className="text-gray-400 max-w-sm">
                            Redefining the future beyond gravity. Discover the next generation of motion, technology, and limitless possibilities.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-secondary transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-secondary transition-colors"><Github size={20} /></a>
                            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-secondary transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-heading font-bold mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/features" className="hover:text-secondary transition-colors">Features</Link></li>
                            <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
                            <li><Link to="/community" className="hover:text-secondary transition-colors">Community</Link></li>
                            <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-heading font-bold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-secondary transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-secondary transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 mt-12 pt-8 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} Antigravity Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
