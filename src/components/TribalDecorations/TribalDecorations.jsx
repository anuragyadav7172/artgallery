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
        { top: '5%', left: '2%', delay: 0, duration: 25, rotation: 15 },
        { top: '20%', right: '5%', delay: 2, duration: 28, rotation: -10 },
        { top: '45%', left: '12%', delay: 4, duration: 30, rotation: 5 },
        { top: '65%', right: '8%', delay: 1.5, duration: 24, rotation: -20 },
        { top: '85%', left: '5%', delay: 3, duration: 26, rotation: 10 },
    ];

    return (
        <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${className}`}>
            {images.slice(0, 5).map((image, index) => (
                <motion.div
                    key={index}
                    className="absolute opacity-70"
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
                        width={200}
                        height={200}
                        className="object-contain"
                    />
                </motion.div>
            ))}
        </div>
    );
};

/**
 * Tribal Art Border
 * Creates a decorative border using tribal art images that fill the full page height.
 * The `size` prop controls the WIDTH of the border strip.
 */
export const TribalArtBorder = ({ images, position = "top", isFixed = false, size = 80, className = "" }) => {
    const positionClass = isFixed ? "fixed" : "absolute";
    const isLeft = position === "left";
    const isRight = position === "right";
    const isVertical = isLeft || isRight;

    if (isVertical) {
        return (
            <div
                className={`${positionClass} ${isLeft ? 'left-0' : 'right-0'} top-0 bottom-0 ${className}`}
                style={{ width: size }}
            >
                <div className="flex flex-col items-center justify-between h-full w-full py-4 gap-2">
                    {images.map((image, index) => (
                        <motion.div
                            key={index}
                            className="relative flex-1 w-full"
                            initial={{ rotate: isLeft ? 15 : -15 }}
                            animate={{ rotate: isLeft ? 15 : -15 }}
                            transition={{ duration: 0 }}
                        >
                            <Image
                                src={image}
                                alt={`Border decoration ${index + 1}`}
                                fill
                                sizes={`${size}px`}
                                className="object-contain"
                                style={{
                                    transform: isRight ? 'scaleX(-1)' : 'none',
                                }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        );
    }

    // Horizontal borders
    const isTop = position === "top";
    return (
        <div
            className={`${positionClass} ${isTop ? 'top-0' : 'bottom-0'} left-0 right-0 ${className}`}
            style={{ height: size }}
        >
            <div className="flex flex-row items-center justify-between h-full w-full px-4 gap-2">
                {images.map((image, index) => (
                    <motion.div
                        key={index}
                        className="relative flex-1 h-full"
                        initial={{ rotate: 15 }}
                        animate={{ rotate: 15 }}
                        transition={{ duration: 0 }}
                    >
                        <Image
                            src={image}
                            alt={`Border decoration ${index + 1}`}
                            fill
                            sizes="20vw"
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
