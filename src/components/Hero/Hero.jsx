
'use client'
import { ArrowRightIcon } from 'lucide-react'
import React from 'react'
import CategoriesMarquee from '@/components/CategoriesMarquee/CategoriesMarquee'
import Link from 'next/link'
import { TribalArtCorner } from '@/components/TribalDecorations/TribalDecorations'
import { tribalArtImages } from '@/assets/assets'

const Hero = () => {
    return (
        <div className='mx-6'>
            <div className='relative flex flex-col md:flex-row items-center justify-between gap-8 max-w-7xl mx-auto my-10 bg-secondary/10 rounded-3xl p-8 md:p-16 overflow-hidden'>

                {/* Tribal Art Corner Decorations */}
                <TribalArtCorner image={tribalArtImages[0]} corner="top-left" size={100} />
                <TribalArtCorner image={tribalArtImages[1]} corner="bottom-right" size={100} />

                {/* Background Pattern Hint */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10"></div>

                <div className='flex-1 space-y-6 z-10'>
                    <span className='inline-block px-4 py-1.5 rounded-full bg-secondary text-white text-xs font-semibold tracking-wide'>
                        PREMIUM SHOPPING
                    </span>
                    <h1 className='text-4xl md:text-6xl font-serif font-bold text-text-main leading-tight'>
                        Discover <span className="text-secondary">Elegant</span> Products
                    </h1>
                    <p className='text-lg text-text-main/80 font-sans max-w-lg'>
                        Explore our curated collection of premium products with exceptional quality and timeless design.
                    </p>
                    <div className="flex gap-4">
                        <Link href="/shop">
                            <button className='bg-secondary text-white px-8 py-3 rounded-full font-medium hover:bg-accent transition flex items-center gap-2'>
                                Explore Collection <ArrowRightIcon size={20} />
                            </button>
                        </Link>
                        <Link href="/about">
                            <button className='border-2 border-secondary text-secondary px-8 py-3 rounded-full font-medium hover:bg-secondary hover:text-white transition'>
                                Learn More
                            </button>
                        </Link>
                    </div>
                </div>

                <div className='flex-1 relative w-full flex justify-center'>
                    {/* Decorative element */}
                    <div className="relative w-full max-w-md aspect-square">
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-accent/10 to-transparent rounded-3xl"></div>
                        <div className="absolute inset-8 border-2 border-secondary/30 rounded-3xl"></div>
                        <div className="absolute inset-16 border border-secondary/20 rounded-3xl"></div>
                    </div>
                </div>
            </div>

            <div className="my-12">
                <CategoriesMarquee />
            </div>
        </div>
    )
}

export default Hero