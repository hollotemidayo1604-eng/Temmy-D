import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { cn } from '../../utils/cn';

const NavLink = ({ to, children, mobile = false, onClick }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            onClick={onClick}
            className={cn(
                "relative text-sm font-medium transition-colors hover:text-secondary",
                isActive ? "text-secondary" : "text-gray-300",
                mobile ? "block text-lg py-2" : ""
            )}
        >
            {children}
            {isActive && !mobile && (
                <motion.span
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-secondary blur-[2px]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
            )}
        </Link>
    );
};

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="relative w-10 h-10 flex items-center justify-center bg-primary/20 rounded-full group-hover:bg-primary/30 transition-colors">
                        <Zap className="w-5 h-5 text-secondary group-hover:scale-110 transition-transform duration-300 text-white fill-white" />
                        <div className="absolute inset-0 bg-secondary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-xl font-bold font-heading tracking-wider">ANTIGRAVITY</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/features">Features</NavLink>
                    <NavLink to="/community">Community</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                </div>

                {/* CTA and Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <Link to="/community" className="hidden md:block btn-primary py-2 px-5 text-sm">
                        Join Us
                    </Link>
                    <button onClick={toggleMenu} className="md:hidden p-2 text-gray-300 hover:text-white">
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-20 left-0 right-0 glass border-b border-white/5 p-6 flex flex-col gap-4"
                    >
                        <NavLink to="/" mobile onClick={toggleMenu}>Home</NavLink>
                        <NavLink to="/about" mobile onClick={toggleMenu}>About</NavLink>
                        <NavLink to="/features" mobile onClick={toggleMenu}>Features</NavLink>
                        <NavLink to="/community" mobile onClick={toggleMenu}>Community</NavLink>
                        <NavLink to="/contact" mobile onClick={toggleMenu}>Contact</NavLink>
                        <Link to="/community" onClick={toggleMenu} className="btn-primary text-center mt-4">
                            Join Us
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
