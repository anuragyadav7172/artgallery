'use client'
import { StarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ProductCard = ({ product }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    // calculate the average rating of the product
    const rating = Math.round(product.rating.reduce((acc, curr) => acc + curr.rating, 0) / product.rating.length);

    return (
        <Link href={`/product/${product.id}`} className='group w-full max-w-xs'>
            <div className='bg-white shadow-sm hover:shadow-lg rounded-2xl p-4 transition duration-300 border border-secondary/10 relative overflow-hidden'>
                {/* Image Container */}
                <div className='bg-secondary/5 rounded-xl aspect-[4/5] flex items-center justify-center overflow-hidden mb-4'>
                    <Image width={500} height={500} className='w-full h-full object-cover group-hover:scale-105 transition duration-500' src={product.images[0]} alt={product.name} />
                </div>

                {/* Details */}
                <div className='space-y-2'>
                    <div className='flex justify-between items-start gap-2'>
                        <h3 className='font-serif font-bold text-text-main leading-tight line-clamp-2 group-hover:text-secondary transition-colors'>{product.name}</h3>
                        <p className='font-bold text-secondary font-serif whitespace-nowrap'>{currency}{product.price}</p>
                    </div>

                    <div className='flex items-center gap-2'>
                        <div className='flex'>
                            {Array(5).fill('').map((_, index) => (
                                <StarIcon key={index} size={12} className='mt-0.5' fill={rating >= index + 1 ? "#C2A875" : "#EAE4DA"} stroke={rating >= index + 1 ? "#C2A875" : "#9A948C"} />
                            ))}
                        </div>
                        <span className='text-xs text-text-main/50'>({product.rating.length})</span>
                    </div>
                </div>

                {/* Decorative Bottom Border */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-secondary/0 via-secondary/50 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
        </Link>
    )
}

export default ProductCard