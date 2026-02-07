"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { angledSliderImages } from '@/assets/assets';

/**
 * Instagram Gallery Section
 * Social proof with Instagram feed integration
 */
const InstagramGallery = () => {
    // Using sample images - in production, these would come from Instagram API
    const instagramPosts = angledSliderImages.slice(0, 6);

    return (
        <div className="py-20 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <motion.div
                        className="inline-flex items-center gap-2 mb-4"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Instagram size={24} className="text-[#C2A875]" />
                        <p className="text-[#C2A875] text-sm font-bold tracking-widest uppercase">
                            Follow Us
                        </p>
                    </motion.div>

                    <motion.h2
                        className="text-3xl md:text-4xl font-serif font-bold text-[#2E2E2E] mb-4"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        @ArtGallery on <span className="text-[#C2A875]">Instagram</span>
                    </motion.h2>

                    <motion.p
                        className="text-[#6B6B6B] max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Join our community of art lovers and get daily inspiration from our curated collection
                    </motion.p>
                </div>

                {/* Instagram Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                    {instagramPosts.map((image, index) => (
                        <motion.div
                            key={index}
                            className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <Image
                                src={image}
                                alt={`Instagram post ${index + 1}`}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-[#C2A875]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram size={32} className="text-white" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
                    >
                        <Instagram size={20} />
                        Follow on Instagram
                    </a>
                </motion.div>
            </div>
        </div>
    );
};

export default InstagramGallery;
