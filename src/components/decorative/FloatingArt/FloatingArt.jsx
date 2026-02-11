"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

/**
 * Floating Art Decorations
 * Displays art images as animated floating decorative elements in the background
 */
const FloatingArt = ({ images, className = "" }) => {
    // Default positions for floating elements
    const positions = [
        { top: '5%', left: '5%', delay: 0, duration: 20 },
        { top: '15%', right: '10%', delay: 2, duration: 25 },
        { top: '35%', left: '15%', delay: 4, duration: 22 },
        { top: '50%', right: '5%', delay: 1, duration: 23 },
        { top: '70%', left: '8%', delay: 3, duration: 21 },
        { top: '85%', right: '12%', delay: 2.5, duration: 24 },
        { top: '10%', right: '35%', delay: 1.5, duration: 26 },
        { top: '60%', left: '40%', delay: 3.5, duration: 22 },
        { top: '90%', left: '25%', delay: 0.5, duration: 28 },
        { top: '25%', right: '45%', delay: 4.5, duration: 20 },
    ];

    // Use provided images or default to empty array
    const artImages = images || [];

    return (
        <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${className}`}>
            {artImages.slice(0, 10).map((image, index) => (
                <motion.div
                    key={index}
                    className="absolute opacity-30"
                    style={positions[index]}
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                        duration: positions[index].duration,
                        delay: positions[index].delay,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <Image
                        src={image}
                        alt={`Floating art ${index + 1}`}
                        width={150}
                        height={150}
                        className="object-contain"
                    />
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingArt;
