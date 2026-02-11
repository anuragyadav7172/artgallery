"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '@/components/ProductCard/ProductCard';
import Link from 'next/link';
import { addToCart } from '@/store/features/cart/cartSlice';
import toast from 'react-hot-toast';

const FeaturedProducts = () => {
    const dispatch = useDispatch();
    const [hoveredId, setHoveredId] = useState(null);

    const products = useSelector(state => state.product.list).slice(0, 6);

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
                        >
                            <ProductCard product={product} />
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
                    <Link
                        href="/shop"
                        className="inline-block px-6 py-2.5 bg-white border-2 border-[#C2A875] text-[#C2A875] rounded-full text-sm font-semibold hover:bg-[#C2A875] hover:text-white transition-all duration-300 transform hover:scale-105"
                    >
                        View All Products
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default FeaturedProducts;
