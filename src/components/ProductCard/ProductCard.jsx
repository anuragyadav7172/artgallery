'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useDispatch } from 'react-redux'
import { addToCart } from '@/store/features/cart/cartSlice'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Heart, Star } from 'lucide-react'

const ProductCard = ({ product }) => {
    const dispatch = useDispatch()
    const [isHovered, setIsHovered] = useState(false)
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    const handleAddToCart = (e) => {
        e.preventDefault()
        e.stopPropagation()
        dispatch(addToCart({ productId: product.id }))
        toast.success("Added to cart")
    }

    const rating = Math.round(product.rating.reduce((acc, curr) => acc + curr.rating, 0) / product.rating.length) || 0;
    const isSale = product.mrp > product.price;

    return (
        <Link
            href={`/product/${product.id}`}
            className="group relative block h-full w-full max-w-xs mx-auto"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative bg-white rounded-xl overflow-hidden border border-[#EAE4DA] hover:border-[#C2A875] transition-all duration-300 hover:shadow-xl h-full flex flex-col">

                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-[#F4EFE8]">
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Sale Badge */}
                    {isSale && (
                        <div className="absolute top-2 left-2 bg-[#C2A875] text-white px-2 py-0.5 rounded-md text-[10px] font-bold">
                            Sale
                        </div>
                    )}

                    {/* Wishlist Button */}
                    <motion.button
                        className="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full shadow-md hover:bg-[#C2A875] hover:text-white transition-colors opacity-0 group-hover:opacity-100 z-10"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toast.success("Added to wishlist");
                        }}
                    >
                        <Heart size={14} />
                    </motion.button>

                    {/* Quick Add Button */}
                    <AnimatePresence>
                        {isHovered && (
                            <motion.button
                                className="absolute bottom-2 left-2 right-2 bg-[#C2A875] text-white py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 hover:bg-[#A88C5D] transition-colors z-10"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleAddToCart}
                            >
                                <ShoppingCart size={12} />
                                Add
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col flex-grow">
                    <p className="text-[9px] text-[#C2A875] font-bold tracking-wider uppercase mb-1">
                        {product.category}
                    </p>

                    <h3 className="text-sm font-serif font-bold text-[#2E2E2E] mb-1.5 line-clamp-1 group-hover:text-[#C2A875] transition-colors">
                        {product.name}
                    </h3>

                    <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={10}
                                className={`${i < rating ? 'text-[#C2A875] fill-[#C2A875]' : 'text-[#E5DED3]'}`}
                            />
                        ))}
                        <span className="text-[9px] text-[#6B6B6B] ml-0.5">({product.rating.length})</span>
                    </div>

                    <div className="mt-auto flex items-baseline gap-1.5">
                        <span className="text-lg font-bold text-[#2E2E2E]">
                            {currency}{product.price.toLocaleString('en-IN')}
                        </span>
                        {isSale && (
                            <span className="text-[10px] text-[#9A948C] line-through">
                                {currency}{product.mrp.toLocaleString('en-IN')}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default ProductCard