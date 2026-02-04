import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
    return (
        <HelmetProvider>
            <div className="min-h-screen flex flex-col bg-background text-white selection:bg-secondary selection:text-background font-sans overflow-x-hidden">
                <Navbar />
                <main className="flex-grow pt-20">
                    {children}
                </main>
                <Footer />
            </div>
        </HelmetProvider>
    );
}
