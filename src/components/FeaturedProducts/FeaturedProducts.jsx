"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { angledSliderImages } from '@/assets/assets';

const FeaturedProducts = () => {
    const [hoveredId, setHoveredId] = useState(null);

    // Product data using all 6 AngledSlider images
    const products = [
        {
            id: 1,
            name: "Premium Leather Handbag",
            price: 299.99,
            originalPrice: 399.99,
            image: angledSliderImages[0],
            category: "Accessories",
            rating: 4.8,
            badge: "Sale"
        },
        {
            id: 2,
            name: "Luxury Designer Watch",
            price: 549.99,
            originalPrice: 699.99,
            image: angledSliderImages[1],
            category: "Watches",
            rating: 4.9,
            badge: "New"
        },
        {
            id: 3,
            name: "Signature Perfume",
            price: 189.99,
            originalPrice: 249.99,
            image: angledSliderImages[2],
            category: "Fragrance",
            rating: 4.7,
            badge: "Hot"
        },
        {
            id: 4,
            name: "Classic Sunglasses",
            price: 229.99,
            originalPrice: 299.99,
            image: angledSliderImages[3],
            category: "Eyewear",
            rating: 4.6,
            badge: "Sale"
        },
        {
            id: 5,
            name: "Elegant Jewelry Set",
            price: 399.99,
            originalPrice: 549.99,
            image: angledSliderImages[4],
            category: "Jewelry",
            rating: 4.9,
            badge: "New"
        },
        {
            id: 6,
            name: "Premium Wallet",
            price: 149.99,
            originalPrice: 199.99,
            image: angledSliderImages[5],
            category: "Accessories",
            rating: 4.5,
            badge: "Hot"
        }
    ];

    return (
        <div className="py-12 px-6 bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto">
                {/* Section Header - Compact */}
                <div className="text-center mb-10">
                    <motion.p
                        className="text-[#C2A875] text-xs font-bold tracking-widest uppercase mb-2"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Premium Selection
                    </motion.p>

                    <motion.h2
                        className="text-3xl md:text-4xl font-serif font-bold text-[#2E2E2E]"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Featured <span className="text-[#C2A875]">Products</span>
                    </motion.h2>
                </div>

                {/* Product Grid - 3 Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            className="group relative"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            onMouseEnter={() => setHoveredId(product.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* Card */}
                            <div className="relative bg-white rounded-xl overflow-hidden border border-[#EAE4DA] hover:border-[#C2A875] transition-all duration-300 hover:shadow-xl">

                                {/* Compact Image */}
                                <div className="relative aspect-square overflow-hidden bg-[#F4EFE8]">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />

                                    {/* Small Badge */}
                                    <div className="absolute top-2 left-2 bg-[#C2A875] text-white px-2 py-0.5 rounded-md text-[10px] font-bold">
                                        {product.badge}
                                    </div>

                                    {/* Wishlist - Small */}
                                    <motion.button
                                        className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full shadow-md hover:bg-[#C2A875] hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Heart size={14} />
                                    </motion.button>

                                    {/* Quick Add - Compact */}
                                    <AnimatePresence>
                                        {hoveredId === product.id && (
                                            <motion.button
                                                className="absolute bottom-2 left-2 right-2 bg-[#C2A875] text-white py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 hover:bg-[#A88C5D] transition-colors"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <ShoppingCart size={12} />
                                                Add
                                            </motion.button>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Info */}
                                <div className="p-4">
                                    {/* Category - Small */}
                                    <p className="text-[9px] text-[#C2A875] font-bold tracking-wider uppercase mb-1">
                                        {product.category}
                                    </p>

                                    {/* Product Name - Compact */}
                                    <h3 className="text-sm font-serif font-bold text-[#2E2E2E] mb-1.5 line-clamp-1 group-hover:text-[#C2A875] transition-colors">
                                        {product.name}
                                    </h3>

                                    {/* Rating - Small */}
                                    <div className="flex items-center gap-1 mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                size={10}
                                                className={`${i < Math.floor(product.rating) ? 'text-[#C2A875] fill-[#C2A875]' : 'text-[#E5DED3]'}`}
                                            />
                                        ))}
                                        <span className="text-[9px] text-[#6B6B6B] ml-0.5">
                                            {product.rating}
                                        </span>
                                    </div>

                                    {/* Price - Show on Hover */}
                                    <div className="flex items-baseline gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span className="text-lg font-bold text-[#2E2E2E]">
                                            ${product.price}
                                        </span>
                                        <span className="text-[10px] text-[#9A948C] line-through">
                                            ${product.originalPrice}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Compact View All Button */}
                <motion.div
                    className="text-center mt-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <motion.button
                        className="px-6 py-2.5 bg-white border-2 border-[#C2A875] text-[#C2A875] rounded-full text-sm font-semibold hover:bg-[#C2A875] hover:text-white transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View All Products
                    </motion.button>
                </motion.div>
            </div>
        </div>
    );
};

export default FeaturedProducts;
