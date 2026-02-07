"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ourSpecsData } from '@/assets/assets';

const OurSpecs = () => {
    return (
        <div className='px-6 py-20 bg-gradient-to-b from-white to-[#FAF7F2]'>
            <div className='max-w-7xl mx-auto'>
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.p
                        className="text-[#C2A875] text-xs font-bold tracking-widest uppercase mb-2"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Why Choose Us
                    </motion.p>

                    <motion.h2
                        className="text-3xl md:text-4xl font-serif font-bold text-[#2E2E2E] mb-4"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Our <span className="text-[#C2A875]">Commitment</span> to You
                    </motion.h2>

                    <motion.p
                        className="text-[#6B6B6B] max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        We offer top-tier service and convenience to ensure your shopping experience is smooth, secure and completely hassle-free.
                    </motion.p>
                </div>

                {/* Specs Grid */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                    {ourSpecsData.map((spec, index) => {
                        const Icon = spec.icon;
                        return (
                            <motion.div
                                key={index}
                                className='group relative overflow-hidden'
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                            >
                                {/* Card */}
                                <div className='relative bg-white rounded-2xl p-8 shadow-sm border border-[#EAE4DA] hover:border-[#C2A875] hover:shadow-2xl transition-all duration-300 h-full'>
                                    {/* Background Gradient Overlay */}
                                    <div
                                        className='absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl'
                                        style={{
                                            background: `linear-gradient(135deg, ${spec.accent}20 0%, ${spec.accent}40 100%)`
                                        }}
                                    />

                                    {/* Icon Container */}
                                    <div className='relative mb-6'>
                                        <div
                                            className='w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg'
                                            style={{ backgroundColor: spec.accent }}
                                        >
                                            <Icon size={28} className="text-white" />
                                        </div>

                                        {/* Decorative Circle */}
                                        <div
                                            className='absolute -top-2 -right-2 w-8 h-8 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500'
                                            style={{ backgroundColor: spec.accent }}
                                        />
                                    </div>

                                    {/* Content */}
                                    <div className='relative'>
                                        <h3 className='text-xl font-serif font-bold text-[#2E2E2E] mb-3 group-hover:text-[#C2A875] transition-colors'>
                                            {spec.title}
                                        </h3>
                                        <p className='text-sm text-[#6B6B6B] leading-relaxed'>
                                            {spec.description}
                                        </p>
                                    </div>

                                    {/* Bottom Accent Line */}
                                    <div
                                        className='absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl'
                                        style={{ backgroundColor: spec.accent }}
                                    />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom Decorative Element */}
                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="inline-flex items-center gap-2 text-[#C2A875] text-sm">
                        <div className="w-12 h-px bg-[#C2A875]"></div>
                        <span className="font-serif">Trusted by art collectors worldwide</span>
                        <div className="w-12 h-px bg-[#C2A875]"></div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default OurSpecs;
