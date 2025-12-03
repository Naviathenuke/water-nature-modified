"use client";

import { motion } from "framer-motion";
import { Filter, Hexagon, Minimize2, Sun, PlusCircle, Wind } from "lucide-react";

const steps = [
    {
        icon: Filter,
        title: "Sediment Filter",
        description: "Removes coarse particles like sand and dust.",
    },
    {
        icon: Hexagon,
        title: "Activated Carbon",
        description: "Absorbs chlorine, odors, and organic impurities.",
    },
    {
        icon: Minimize2,
        title: "Reverse Osmosis (RO)",
        description: "Eliminates dissolved solids and heavy metals.",
    },
    {
        icon: PlusCircle,
        title: "Mineral Addition",
        description: "Adds essential minerals for taste and health.",
    },
    {
        icon: Sun,
        title: "UV Sterilization",
        description: "Kills bacteria and viruses with UV light.",
    },
    {
        icon: Wind,
        title: "Ozonation",
        description: "Ensures water stays fresh and oxygenated.",
    },
];

export default function Process() {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Our 6-Stage Purification Process
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        We ensure every drop is pure, safe, and healthy through our rigorous multi-stage filtration system.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-slate-100 flex flex-col items-center text-center group"
                        >
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                                className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors"
                            >
                                <step.icon className="w-10 h-10 text-blue-600" />
                            </motion.div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{step.title}</h3>
                            <p className="text-slate-600">{step.description}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Official Badge Placeholder */}
                <div className="mt-16 flex justify-center gap-8 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Simulating badges */}
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full border-4 border-blue-900 flex items-center justify-center font-bold text-blue-900 text-xs text-center p-1">
                            PSQCA Certified
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full border-4 border-green-700 flex items-center justify-center font-bold text-green-700 text-xs text-center p-1">
                            PCRWR Approved
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
