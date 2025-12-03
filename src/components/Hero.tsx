"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0d9488] text-white px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 z-10"
                >
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        Pure Mineral Water <br />
                        <span className="text-teal-300">Delivered to Your Doorstep.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-lg">
                        Experience the taste of purity with Nature Water. PSQCA Certified, RO Purified, and UV Treated for your health.
                    </p>
                    <motion.a
                        href="https://wa.me/923001234567" // Placeholder number
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg transition-colors text-lg"
                    >
                        <MessageCircle className="w-6 h-6" />
                        Order via WhatsApp
                    </motion.a>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative z-10 hidden lg:block"
                >
                    {/* Placeholder for the hero image - using a generated-like div or standard image if I had one. 
              Since I don't have the asset, I'll create a visual representation or use a placeholder.
          */}
                    <div className="relative w-full aspect-square max-w-md mx-auto">
                        <div className="absolute inset-0 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />
                        <img
                            src="/hero-bottle.png"
                            alt="Nature Water Bottle"
                            className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.parentElement!.innerHTML += '<div class="flex items-center justify-center w-full h-full bg-white/10 rounded-3xl border border-white/20 backdrop-blur-sm"><span class="text-4xl">💧</span></div>';
                            }}
                        />
                    </div>
                </motion.div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-teal-500/30 rounded-full blur-3xl" />
                <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-600/30 rounded-full blur-3xl" />
            </div>
        </section>
    );
}
