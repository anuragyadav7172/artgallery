"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

/**
 * Art Section Divider
 * Creates an elegant section divider with artistic elements
 */
const ArtDivider = ({ image, className = "" }) => {
    return (
        <div className={`relative w-full py-4 flex items-center justify-center ${className}`}>
            {/* Horizontal Line */}
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-[#C2A875]/30"></div>
            </div>

            {/* Center Art Element */}
            {image && (
                <div className="relative bg-[#FAF7F2] px-8">
                    <motion.div
                        animate={{
                            rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <Image
                            src={image}
                            alt="Section divider"
                            width={40}
                            height={40}
                            className="object-contain opacity-60"
                        />
                    </motion.div>
                </div>
            )}


        </div>
    );
};

export default ArtDivider;
