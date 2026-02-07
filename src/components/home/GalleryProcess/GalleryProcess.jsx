"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Search, Heart, ShoppingCart, Package } from 'lucide-react';

/**
 * Gallery Process Section
 * How it works - step-by-step process from browsing to delivery
 */
const GalleryProcess = () => {
    const steps = [
        {
            icon: Search,
            title: "Browse & Discover",
            description: "Explore our curated collection of exceptional artworks from talented artists worldwide."
        },
        {
            icon: Heart,
            title: "Select Your Favorite",
            description: "Find the perfect piece that speaks to you. Add to wishlist or cart with a single click."
        },
        {
            icon: ShoppingCart,
            title: "Secure Checkout",
            description: "Complete your purchase with our secure payment system. Multiple payment options available."
        },
        {
            icon: Package,
            title: "Safe Delivery",
            description: "Your artwork is professionally packaged and shipped directly to your doorstep."
        }
    ];

    return (
        <div className="py-20 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.p
                        className="text-[#C2A875] text-xs font-bold tracking-widest uppercase mb-2"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        How It Works
                    </motion.p>

                    <motion.h2
                        className="text-3xl md:text-4xl font-serif font-bold text-[#2E2E2E]"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Your Journey to <span className="text-[#C2A875]">Owning Art</span>
                    </motion.h2>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={index}
                                className="relative text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {/* Step Number */}
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#C2A875] text-white rounded-full flex items-center justify-center font-bold text-sm">
                                    {index + 1}
                                </div>

                                {/* Icon */}
                                <div className="mb-4 pt-6">
                                    <div className="w-20 h-20 mx-auto bg-[#C2A875]/10 rounded-full flex items-center justify-center">
                                        <Icon size={32} className="text-[#C2A875]" />
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="font-serif font-bold text-xl text-[#2E2E2E] mb-3">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-[#6B6B6B] text-sm leading-relaxed">
                                    {step.description}
                                </p>

                                {/* Connector Line (not on last item) */}
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-[#EAE4DA]">
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#C2A875] rounded-full"></div>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* CTA */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <button className="px-8 py-3 bg-[#C2A875] text-white rounded-full font-semibold hover:bg-[#A88C5D] transition-colors">
                        Start Collecting Today
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default GalleryProcess;
