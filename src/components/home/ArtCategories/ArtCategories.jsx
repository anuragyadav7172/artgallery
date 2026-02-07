"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { categories } from '@/assets/assets';

/**
 * Art Categories Section
 * Displays art categories with interactive cards
 */
const ArtCategories = () => {
    return (
        <div className="py-16 px-6 bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <motion.p
                        className="text-[#C2A875] text-xs font-bold tracking-widest uppercase mb-2"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Explore Collections
                    </motion.p>

                    <motion.h2
                        className="text-3xl md:text-4xl font-serif font-bold text-[#2E2E2E]"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Art <span className="text-[#C2A875]">Categories</span>
                    </motion.h2>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={`/shop?category=${category}`}>
                                <div className="group relative bg-white rounded-xl p-6 text-center border border-[#EAE4DA] hover:border-[#C2A875] transition-all duration-300 hover:shadow-lg cursor-pointer">
                                    {/* Category Icon/Placeholder */}
                                    <div className="w-16 h-16 mx-auto mb-4 bg-[#C2A875]/10 rounded-full flex items-center justify-center group-hover:bg-[#C2A875]/20 transition-colors">
                                        <span className="text-2xl text-[#C2A875]">🎨</span>
                                    </div>

                                    {/* Category Name */}
                                    <h3 className="font-serif font-bold text-[#2E2E2E] group-hover:text-[#C2A875] transition-colors">
                                        {category}
                                    </h3>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ArtCategories;
