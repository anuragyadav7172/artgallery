"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';
import { angledSliderImages } from '@/assets/assets';

/**
 * Limited Edition Drop Section
 * Featured limited edition pieces with countdown timer
 */
const LimitedEditionDrop = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 3,
        hours: 12,
        minutes: 45,
        seconds: 30
    });

    // Countdown timer effect
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                } else if (prev.hours > 0) {
                    return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                } else if (prev.days > 0) {
                    return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
                }
                return prev;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const featuredArt = {
        title: "Ethereal Dreams Collection",
        artist: "Master Artist",
        price: 2499,
        edition: "Limited to 50 pieces",
        image: angledSliderImages[0]
    };

    return (
        <div className="py-20 px-6 bg-gradient-to-br from-[#FAF7F2] via-[#F4EFE8] to-[#FAF7F2]">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <motion.div
                        className="inline-flex items-center gap-2 bg-[#C2A875] text-white px-4 py-2 rounded-full mb-4"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <Sparkles size={16} />
                        <span className="text-xs font-bold tracking-widest uppercase">Exclusive Drop</span>
                    </motion.div>

                    <motion.h2
                        className="text-3xl md:text-5xl font-serif font-bold text-[#2E2E2E]"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Limited <span className="text-[#C2A875]">Edition</span>
                    </motion.h2>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Image */}
                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src={featuredArt.image}
                                alt={featuredArt.title}
                                fill
                                className="object-cover"
                            />
                            {/* Limited Badge */}
                            <div className="absolute top-4 right-4 bg-[#C2A875] text-white px-4 py-2 rounded-full text-xs font-bold">
                                {featuredArt.edition}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="text-3xl font-serif font-bold text-[#2E2E2E] mb-2">
                            {featuredArt.title}
                        </h3>
                        <p className="text-[#6B6B6B] mb-6">by {featuredArt.artist}</p>

                        <p className="text-[#6B6B6B] leading-relaxed mb-6">
                            An exclusive collection that captures the essence of contemporary art. Each piece is meticulously crafted and numbered, making it a valuable addition to any collection.
                        </p>

                        {/* Countdown Timer */}
                        <div className="bg-white rounded-xl p-6 mb-6 border border-[#C2A875]/30">
                            <div className="flex items-center gap-2 mb-4">
                                <Clock size={20} className="text-[#C2A875]" />
                                <p className="font-bold text-[#2E2E2E]">Drop Ends In:</p>
                            </div>

                            <div className="grid grid-cols-4 gap-4">
                                {[
                                    { label: 'Days', value: timeLeft.days },
                                    { label: 'Hours', value: timeLeft.hours },
                                    { label: 'Minutes', value: timeLeft.minutes },
                                    { label: 'Seconds', value: timeLeft.seconds }
                                ].map((item, index) => (
                                    <div key={index} className="text-center">
                                        <div className="bg-[#C2A875]/10 rounded-lg p-3 mb-2">
                                            <p className="text-2xl font-bold text-[#C2A875]">
                                                {String(item.value).padStart(2, '0')}
                                            </p>
                                        </div>
                                        <p className="text-xs text-[#6B6B6B]">{item.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Price & CTA */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-[#6B6B6B]">Starting at</p>
                                <p className="text-3xl font-bold text-[#2E2E2E]">${featuredArt.price}</p>
                            </div>
                            <button className="px-8 py-3 bg-[#C2A875] text-white rounded-full font-semibold hover:bg-[#A88C5D] transition-colors">
                                Reserve Now
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default LimitedEditionDrop;
