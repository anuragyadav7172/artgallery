'use client';
import React from 'react';
import CustomOrderForm from '@/components/CustomOrderForm/CustomOrderForm';
import TribalBorder from '@/components/TribalBorder/TribalBorder';
import { motion } from 'framer-motion';
import { Palette, MessageCircle, Hammer, Truck, Star, Quote } from 'lucide-react';
import Image from 'next/image';
import { productDummyData } from '@/assets/assets';

// Animated Section Component
const AnimatedSection = ({ children, className }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={className}
    >
        {children}
    </motion.div>
);

const CustomOrdersPage = () => {

    // Use first 3 products as portfolio examples
    const portfolioItems = productDummyData.slice(0, 3);

    const steps = [
        { icon: MessageCircle, title: "1. Consultation", desc: "Share your vision, budget, and timeline with us." },
        { icon: Palette, title: "2. Design & Quote", desc: "We match you with an artisan and provide a quote." },
        { icon: Hammer, title: "3. Creation", desc: "Watch your masterpiece come to life with updates." },
        { icon: Truck, title: "4. Delivery", desc: "Securely packaged and shipped worldwide." },
    ];

    const testimonials = [
        { name: "Priya Menon", role: "Interior Designer", quote: "The Pattachitra scroll I ordered became the centerpiece of my living room. The detail is unmatched." },
        { name: "David Ross", role: "Collector, UK", quote: "Authentic, timely, and beautifully packaged. Bringing a piece of Odisha to London was seamless." },
    ];

    return (
        <div className="min-h-screen bg-[#FAF7F2] pb-24 font-sans text-[#2E2E2E]">

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-5 bg-[url('/assets/noise.png')] pointer-events-none"></div>
                {/* Decorative Blobs */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C2A875]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
                />
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#EAE4DA] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"
                />

                <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-[#C2A875] font-bold tracking-[0.2em] text-sm uppercase mb-3 block">
                            Heritage Reimagined
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#2E2E2E] mb-6 leading-tight">
                            Your Vision, <br /><span className="italic text-[#C2A875]">Masterfully Crafted</span>
                        </h1>
                        <p className="text-xl text-[#2E2E2E]/70 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Commission exclusive, one-of-a-kind art pieces directly from Odisha's finest tribal artisans. Tailored to your space, style, and soul.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Process Section */}
            <div className="py-20 bg-white/50 backdrop-blur-sm border-y border-[#EAE4DA]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-serif font-bold">The Commission Process</h2>
                        <div className="w-16 h-1 bg-[#C2A875] mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative text-center group"
                            >
                                <div className="w-20 h-20 mx-auto bg-white border border-[#EAE4DA] rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#C2A875] group-hover:text-white transition-all duration-300 relative z-10">
                                    <step.icon size={32} strokeWidth={1.5} />
                                </div>
                                {/* Connector Line */}
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-[1px] bg-[#EAE4DA] -z-0"></div>
                                )}
                                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                                <p className="text-sm text-[#2E2E2E]/70 px-4">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Form (Sticky) */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                        <AnimatedSection>
                            <CustomOrderForm />
                        </AnimatedSection>
                    </div>

                    {/* Right Column: Portfolio & Testimonials */}
                    <div className="lg:col-span-5 order-1 lg:order-2 space-y-16 lg:sticky lg:top-24">

                        {/* Portfolio / Recent Work */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <h3 className="font-serif font-bold text-2xl">Recent Commissions</h3>
                                <div className="h-[1px] flex-grow bg-[#EAE4DA]"></div>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                {portfolioItems.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        whileHover={{ y: -5 }}
                                        className="bg-white p-4 rounded-xl shadow-sm border border-[#EAE4DA] flex gap-4 items-center group cursor-pointer"
                                    >
                                        <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                                            {item.images[0] ? (
                                                <Image
                                                    src={item.images[0]}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-xs">No Img</div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-xs text-[#C2A875] uppercase font-bold">{item.category}</p>
                                            <h4 className="font-serif font-bold text-lg leading-tight mb-1">{item.name}</h4>
                                            <div className="flex items-center gap-1">
                                                <Star size={12} className="fill-[#C2A875] text-[#C2A875]" />
                                                <span className="text-xs text-[#2E2E2E]/60">Commissioned by {item.rating[0]?.user?.name || "Art Lover"}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Testimonials */}
                        <div className="bg-[#2E2E2E] text-[#FAF7F2] p-8 rounded-2xl relative overflow-hidden">
                            <Quote className="absolute top-4 right-6 text-white/5 w-24 h-24 rotate-180" />
                            <h3 className="font-serif font-bold text-xl mb-6 relative z-10">Client Stories</h3>

                            <div className="space-y-6 relative z-10">
                                {testimonials.map((t, i) => (
                                    <div key={i} className="border-b border-white/10 last:border-0 pb-4 last:pb-0">
                                        <p className="italic text-white/80 mb-3 text-sm leading-relaxed">"{t.quote}"</p>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#C2A875] flex items-center justify-center font-bold text-[#2E2E2E] text-xs">
                                                {t.name[0]}
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm">{t.name}</p>
                                                <p className="text-xs text-white/50">{t.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <TribalBorder position="bottom" className="opacity-40" />
        </div>
    );
};

export default CustomOrdersPage;
