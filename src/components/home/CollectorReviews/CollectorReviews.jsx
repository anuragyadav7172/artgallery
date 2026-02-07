"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

/**
 * Collector Reviews Section
 * Customer testimonials and ratings
 */
const CollectorReviews = () => {
    const reviews = [
        {
            id: 1,
            name: "Sarah Johnson",
            rating: 5,
            review: "Absolutely stunning pieces! The quality exceeded my expectations. The art has transformed my living space.",
            date: "2 weeks ago"
        },
        {
            id: 2,
            name: "Michael Chen",
            rating: 5,
            review: "Exceptional service and beautiful artwork. The team was helpful in selecting the perfect piece for my collection.",
            date: "1 month ago"
        },
        {
            id: 3,
            name: "Emma Williams",
            rating: 5,
            review: "I've purchased multiple pieces and each one is a masterpiece. Highly recommend to any art enthusiast!",
            date: "3 weeks ago"
        }
    ];

    return (
        <div className="py-20 px-6 bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <motion.p
                        className="text-[#C2A875] text-xs font-bold tracking-widest uppercase mb-2"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Testimonials
                    </motion.p>

                    <motion.h2
                        className="text-3xl md:text-4xl font-serif font-bold text-[#2E2E2E]"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        What Our <span className="text-[#C2A875]">Collectors Say</span>
                    </motion.h2>
                </div>

                {/* Reviews Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            className="bg-white rounded-xl p-6 shadow-sm border border-[#EAE4DA] hover:shadow-lg transition-shadow"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            {/* Rating Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        className="text-[#C2A875] fill-[#C2A875]"
                                    />
                                ))}
                            </div>

                            {/* Review Text */}
                            <p className="text-[#6B6B6B] mb-4 leading-relaxed">
                                "{review.review}"
                            </p>

                            {/* Reviewer Info */}
                            <div className="flex items-center justify-between pt-4 border-t border-[#EAE4DA]">
                                <div>
                                    <p className="font-bold text-[#2E2E2E]">{review.name}</p>
                                    <p className="text-xs text-[#9A948C]">{review.date}</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-[#C2A875]/20 flex items-center justify-center">
                                    <span className="text-[#C2A875] font-bold">
                                        {review.name.charAt(0)}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Overall Rating */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full border border-[#C2A875]/30">
                        <Star size={20} className="text-[#C2A875] fill-[#C2A875]" />
                        <span className="font-bold text-[#2E2E2E]">4.9/5</span>
                        <span className="text-[#6B6B6B]">from 1000+ reviews</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default CollectorReviews;
