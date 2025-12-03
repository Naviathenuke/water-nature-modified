"use client";

import { motion } from "framer-motion";
import { Check, Building2, Droplets, Home } from "lucide-react";

const plans = [
    {
        name: "Refill Only",
        price: "Rs. 200",
        icon: Droplets,
        features: ["Free Delivery", "Bottle Exchange", "Same Day Delivery"],
        cta: "Select Plan",
        popular: false,
    },
    {
        name: "New Family Plan",
        price: "Rs. 2500",
        icon: Home,
        features: ["Security Deposit Included", "1st Bottle Free", "Dispenser Pump Included"],
        cta: "Select Plan",
        popular: true,
    },
    {
        name: "Corporate Bulk",
        price: "Custom Rates",
        icon: Building2,
        features: ["Weekly Billing", "Tax Invoice Available", "Dedicated Support"],
        cta: "Contact Us",
        popular: false,
    },
];

export default function Pricing() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        Pricing & Products
                    </h2>
                    <p className="text-slate-600">
                        Simple, transparent pricing for homes and offices.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -15 }}
                            className={`relative bg-white rounded-2xl p-8 border ${plan.popular ? "border-blue-500 shadow-xl scale-105 z-10" : "border-slate-200 shadow-lg"
                                } flex flex-col`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                    Most Popular
                                </div>
                            )}

                            <div className="flex justify-center mb-6">
                                <div className={`p-4 rounded-full ${plan.popular ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
                                    <plan.icon className="w-8 h-8" />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-center text-slate-900 mb-2">{plan.name}</h3>
                            <div className="text-center mb-8">
                                <span className="text-3xl font-bold text-slate-900">{plan.price}</span>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-slate-600">
                                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${plan.popular
                                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                                    : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                                }`}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
