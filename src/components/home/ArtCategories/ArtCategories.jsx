"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { categories, angledSliderImages } from '@/assets/assets';
import { ArrowUpRight } from 'lucide-react';

/**
 * Art Categories Section
 * Displays art categories with high-quality images and premium hover effects
 */
const ArtCategories = () => {
    // Map categories to corresponding high-quality images
    const categoryData = categories.map((cat, index) => ({
        name: cat,
        image: angledSliderImages[index] || angledSliderImages[0], // Fallback
        id: index
    }));

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        // Added extra top padding (py-32) to 'move page bit below' as requested
        <div className="py-32 px-6 bg-[#FAF7F2] relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 bg-[url('/assets/noise.png')] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.p
                        className="text-[#C2A875] text-xs font-bold tracking-[0.2em] uppercase mb-4"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Curated Collections
                    </motion.p>
                    <motion.h2
                        className="text-4xl md:text-6xl font-serif font-bold text-[#2E2E2E] mb-6"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Explore by <span className="italic text-[#C2A875]">Category</span>
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-24 h-1 bg-[#C2A875] mx-auto rounded-full"
                    />
                </div>

                {/* Categories Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {categoryData.map((category) => (
                        <motion.div key={category.name} variants={itemVariants}>
                            <Link href={`/shop?category=${category.name}`} className="block h-full">
                                <motion.div
                                    className="group relative h-[400px] w-full rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500"
                                    whileHover="hover"
                                >
                                    {/* Image Background */}
                                    <div className="absolute inset-0 bg-[#EAE4DA]">
                                        <Image
                                            src={category.image}
                                            alt={category.name}
                                            fill
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                    </div>

                                    {/* Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

                                    {/* Content */}
                                    <div className="absolute inset-0 p-8 flex flex-col justify-end">

                                        {/* Floating Icon/Arrow */}
                                        <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                            <ArrowUpRight size={24} />
                                        </div>

                                        <motion.div
                                            initial={{ y: 0 }}
                                            variants={{
                                                hover: { y: -10 }
                                            }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <h3 className="text-3xl font-serif font-bold text-white mb-2">
                                                {category.name}
                                            </h3>
                                            <div className="h-0.5 w-12 bg-[#C2A875] mb-4 transition-all duration-300 group-hover:w-full"></div>

                                            <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                                Discover authentic {category.name} masterpieces handcrafted by tribal artisans.
                                            </p>
                                        </motion.div>
                                    </div>

                                    {/* Border Effect */}
                                    <div className="absolute inset-4 border border-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                                </motion.div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default ArtCategories;
