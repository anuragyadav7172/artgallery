"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

/**
 * Floating Tribal Art Decorations
 * Displays tribal art images as animated floating decorative elements
 */
export const FloatingTribalArt = ({ images, className = "" }) => {
    const positions = [
        { top: '10%', left: '5%', delay: 0, duration: 20 },
        { top: '60%', right: '8%', delay: 2, duration: 25 },
        { top: '30%', right: '15%', delay: 4, duration: 22 },
        { top: '75%', left: '10%', delay: 1, duration: 23 },
        { top: '45%', left: '12%', delay: 3, duration: 21 },
    ];

    return (
        <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${className}`}>
            {images.slice(0, 5).map((image, index) => (
                <motion.div
                    key={index}
                    className="absolute opacity-10"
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
                        alt={`Tribal decoration ${index + 1}`}
                        width={150}
                        height={150}
                        className="object-contain"
                    />
                </motion.div>
            ))}
        </div>
    );
};

/**
 * Tribal Art Border
 * Creates a decorative border using tribal art images
 */
export const TribalArtBorder = ({ images, position = "top", isFixed = false, size = 60, className = "" }) => {
    const positionClass = isFixed ? "fixed" : "absolute";
    const borderClasses = {
        top: "top-0 left-0 right-0 h-24",
        bottom: "bottom-0 left-0 right-0 h-24",
        left: "left-0 top-0 bottom-0 w-24",
        right: "right-0 top-0 bottom-0 w-24",
    };

    const getRotation = () => {
        if (position === 'left') return 90;
        if (position === 'right') return 270;
        return 0; // default for top/bottom
    };
    const baseRotation = getRotation();
    const isHorizontal = position === 'top' || position === 'bottom';

    return (
        <div className={`${positionClass} ${borderClasses[position]} bg-gradient-to-${isHorizontal ? 'b' : 'r'} from-[#FAF7F2] to-transparent overflow-hidden ${className}`}>
            <div className={`flex ${isHorizontal ? 'flex-row' : 'flex-col'} items-center justify-center gap-8 h-full w-full p-2`}>
                {images.map((image, index) => (
                    <motion.div
                        key={index}
                        className="opacity-40"
                        initial={{ rotate: baseRotation }}
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: baseRotation
                        }}
                        whileHover={{ scale: 1.3, rotate: baseRotation + 15, opacity: 1 }}
                        transition={{
                            duration: 3,
                            delay: index * 0.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <Image
                            src={image}
                            alt={`Border decoration ${index + 1}`}
                            width={size}
                            height={size}
                            className="object-contain"
                        />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

/**
 * Tribal Art Section Divider
 * Creates an elegant section divider with tribal art
 */
export const TribalArtDivider = ({ image, className = "" }) => {
    return (
        <div className={`relative w-full py-12 flex items-center justify-center ${className}`}>
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-[#C2A875]/30"></div>
            </div>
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
                        width={100}
                        height={100}
                        className="object-contain opacity-40"
                    />
                </motion.div>
            </div>
        </div>
    );
};

/**
 * Tribal Art Corner Decoration
 * Adds decorative tribal art to corners of sections
 */
export const TribalArtCorner = ({ image, corner = "top-left", size = 120, className = "" }) => {
    const cornerClasses = {
        "top-left": "top-0 left-0",
        "top-right": "top-0 right-0 rotate-90",
        "bottom-left": "bottom-0 left-0 -rotate-90",
        "bottom-right": "bottom-0 right-0 rotate-180",
    };

    return (
        <div className={`absolute ${cornerClasses[corner]} opacity-20 pointer-events-none ${className}`}>
            <motion.div
                animate={{
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                <Image
                    src={image}
                    alt="Corner decoration"
                    width={size}
                    height={size}
                    className="object-contain"
                />
            </motion.div>
        </div>
    );
};

/**
 * Tribal Art Marquee
 * Creates a scrolling marquee of tribal art images
 */
export const TribalArtMarquee = ({ images, speed = 30, className = "" }) => {
    const duplicatedImages = [...images, ...images, ...images];

    return (
        <div className={`relative w-full overflow-hidden py-8 bg-gradient-to-r from-[#FAF7F2] via-[#F4EFE8] to-[#FAF7F2] ${className}`}>
            <motion.div
                className="flex gap-12 items-center"
                animate={{
                    x: [0, -1000],
                }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {duplicatedImages.map((image, index) => (
                    <div key={index} className="flex-shrink-0 opacity-30">
                        <Image
                            src={image}
                            alt={`Marquee item ${index + 1}`}
                            width={80}
                            height={80}
                            className="object-contain"
                        />
                    </div>
                ))}
            </motion.div>
        </div>
    );
};
