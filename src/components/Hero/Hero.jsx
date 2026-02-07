"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import CategoriesMarquee from '@/components/CategoriesMarquee/CategoriesMarquee';
import { TribalArtCorner } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages, angledSliderImages } from '@/assets/assets';

const Hero = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Auto-change images every 4 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % angledSliderImages.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className='mx-6'>
            <div className='relative flex flex-col md:flex-row items-center justify-between gap-8 max-w-7xl mx-auto my-10 bg-secondary/10 rounded-3xl p-8 md:p-16 overflow-hidden'>

                {/* Tribal Art Corner Decorations */}
                <TribalArtCorner image={tribalArtImages[0]} corner="top-left" size={100} />
                <TribalArtCorner image={tribalArtImages[1]} corner="bottom-right" size={100} />

                {/* Background Pattern Hint */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10"></div>

                <div className='flex-1 space-y-6 z-10'>
                    <span className='inline-block px-4 py-1.5 rounded-full bg-secondary text-white text-xs font-semibold tracking-wide'>
                        PREMIUM SHOPPING
                    </span>
                    <h1 className='text-4xl md:text-6xl font-serif font-bold text-text-main leading-tight'>
                        Discover <span className="text-secondary">Elegant</span> Products
                    </h1>
                    <p className='text-lg text-text-main/80 font-sans max-w-lg'>
                        Explore our curated collection of premium products with exceptional quality and timeless design.
                    </p>
                    <div className="flex gap-4">
                        <Link href="/shop">
                            <button className='bg-secondary text-white px-8 py-3 rounded-full font-medium hover:bg-accent transition flex items-center gap-2'>
                                Explore Collection <ArrowRightIcon size={20} />
                            </button>
                        </Link>
                        <Link href="/about">
                            <button className='border-2 border-secondary text-secondary px-8 py-3 rounded-full font-medium hover:bg-secondary hover:text-white transition'>
                                Learn More
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Auto-Changing Images - No Visible Controls */}
                <div className='flex-1 relative w-full flex justify-center'>
                    <div className="relative w-full max-w-md aspect-square" style={{ perspective: '1200px' }}>
                        {/* Image Container with 3D Effect */}
                        <div
                            className="relative w-full h-full rounded-3xl overflow-hidden bg-white transition-transform duration-500 hover:scale-105 border-4 border-secondary/20"
                            style={{
                                transform: 'rotateY(-5deg) rotateX(2deg)',
                                boxShadow: '20px 20px 60px rgba(194, 168, 117, 0.3), -20px -20px 60px rgba(255, 255, 255, 0.5)',
                                transformStyle: 'preserve-3d'
                            }}
                        >
                            {/* Inner shadow for depth */}
                            <div className="absolute inset-0 shadow-inner pointer-events-none z-20" style={{
                                boxShadow: 'inset 0 0 30px rgba(0,0,0,0.1)'
                            }}></div>

                            {/* Auto-changing images with smooth transitions */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentImageIndex}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.8, ease: "easeInOut" }}
                                    className="relative w-full h-full"
                                >
                                    <Image
                                        src={angledSliderImages[currentImageIndex]}
                                        alt={`Art piece ${currentImageIndex + 1}`}
                                        fill
                                        className="object-cover"
                                        priority={currentImageIndex === 0}
                                    />

                                    {/* Subtle gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5 pointer-events-none"></div>
                                </motion.div>
                            </AnimatePresence>

                            {/* 3D Frame highlight */}
                            <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)'
                            }}></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="my-12">
                <CategoriesMarquee />
            </div>
        </div>
    );
};

export default Hero;