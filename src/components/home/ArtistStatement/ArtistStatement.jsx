"use client";

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Artist Statement Section
 * About the gallery, mission statement, and story
 */
const ArtistStatement = () => {
    return (
        <div className="py-20 px-6 bg-white">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Image/Visual */}
                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="aspect-square bg-gradient-to-br from-[#C2A875]/20 to-[#F4EFE8] rounded-2xl flex items-center justify-center">
                            <div className="text-center p-8">
                                <span className="text-6xl">🎨</span>
                                <p className="mt-4 font-serif text-2xl text-[#2E2E2E]">Art Gallery</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p className="text-[#C2A875] text-sm font-bold tracking-widest uppercase mb-4">
                            Our Story
                        </p>

                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2E2E2E] mb-6">
                            Where Art Meets <span className="text-[#C2A875]">Passion</span>
                        </h2>

                        <div className="space-y-4 text-[#6B6B6B] leading-relaxed">
                            <p>
                                Welcome to our curated collection of exceptional artworks. We believe that art has the power to transform spaces and inspire lives.
                            </p>

                            <p>
                                Each piece in our gallery is carefully selected for its unique character, craftsmanship, and ability to evoke emotion. We work directly with talented artists to bring you authentic, high-quality art that tells a story.
                            </p>

                            <p>
                                Our mission is to make art accessible to collectors and enthusiasts alike, creating a bridge between artistic vision and those who appreciate it.
                            </p>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <div className="text-center">
                                <p className="text-3xl font-bold text-[#C2A875]">500+</p>
                                <p className="text-sm text-[#6B6B6B]">Artworks</p>
                            </div>
                            <div className="w-px bg-[#EAE4DA]"></div>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-[#C2A875]">50+</p>
                                <p className="text-sm text-[#6B6B6B]">Artists</p>
                            </div>
                            <div className="w-px bg-[#EAE4DA]"></div>
                            <div className="text-center">
                                <p className="text-3xl font-bold text-[#C2A875]">1000+</p>
                                <p className="text-sm text-[#6B6B6B]">Happy Collectors</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ArtistStatement;
