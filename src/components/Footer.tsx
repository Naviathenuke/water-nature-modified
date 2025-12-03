"use client";

import { MessageCircle, MapPin, Phone, Mail, Droplets } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Footer() {
    const [showFab, setShowFab] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowFab(window.scrollY > 100);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <footer className="bg-[#0f172a] text-white pt-16 pb-8 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Droplets className="w-8 h-8 text-teal-400" />
                            <span className="text-2xl font-bold">Nature Water</span>
                        </div>
                        <p className="text-slate-400">
                            Karachi's Trusted Hydration Partner. Delivering purity to your doorstep daily.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Home</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Products</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Lab Reports</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Contact Info</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-teal-400 flex-shrink-0 mt-1" />
                                <span>Korangi Industrial Area, Karachi</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-teal-400 flex-shrink-0" />
                                <span>+92 300 1234567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-teal-400 flex-shrink-0" />
                                <span>info@naturewater.com.pk</span>
                            </li>
                        </ul>
                    </div>

                    {/* Delivery Areas */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Delivery Areas</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li>DHA (Phase 1-8)</li>
                            <li>Clifton</li>
                            <li>PECHS</li>
                            <li>Gulshan-e-Iqbal</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Nature Water. All rights reserved.</p>
                </div>
            </div>

            {/* WhatsApp FAB */}
            <AnimatePresence>
                {showFab && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="fixed bottom-6 right-6 z-50 flex items-center gap-2"
                    >
                        <div className="bg-white text-slate-900 px-4 py-2 rounded-full shadow-lg font-semibold text-sm hidden md:block">
                            Quick Order
                        </div>
                        <a
                            href="https://wa.me/923001234567"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-colors flex items-center justify-center"
                        >
                            <MessageCircle className="w-8 h-8" />
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </footer>
    );
}
