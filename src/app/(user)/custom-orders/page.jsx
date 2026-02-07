'use client';
import React from 'react';
import CustomOrderForm from '@/components/CustomOrderForm/CustomOrderForm';
import TribalBorder from '@/components/TribalBorder/TribalBorder';

const CustomOrdersPage = () => {
    return (
        <div className="min-h-screen bg-primary pb-20">
            {/* Header Section */}
            <div className="bg-secondary/10 py-16 mb-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <span className="text-secondary font-bold tracking-widest text-sm uppercase mb-2 block">Personalized Artistry</span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-text-main mb-6">Custom Art Commissions</h1>
                    <p className="text-lg text-text-main/70 max-w-2xl mx-auto">
                        Connect directly with Odisha's master artisans to create a unique piece of heritage that tells your story.
                        Whether it's a specific size, theme, or traditional style, we bring your vision to life.
                    </p>
                </div>
                <TribalBorder position="top" className="absolute bottom-0 w-full opacity-30" />
            </div>

            {/* Form Section */}
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Information / Sidebar */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-secondary/10">
                            <h3 className="font-serif font-bold text-xl text-text-main mb-4">How it Works</h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm">1</span>
                                    <p className="text-sm text-text-main/80"><span className="font-bold block text-text-main">Share Your Vision</span> Fill out the request form with your requirements, budget, and timeline.</p>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm">2</span>
                                    <p className="text-sm text-text-main/80"><span className="font-bold block text-text-main">Consultation & Quote</span> We'll review your request and connect with suitable artisans to provide a quote.</p>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm">3</span>
                                    <p className="text-sm text-text-main/80"><span className="font-bold block text-text-main">Creation Process</span> Once approved, the artisan begins work. You'll receive updates along the way.</p>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm">4</span>
                                    <p className="text-sm text-text-main/80"><span className="font-bold block text-text-main">Delivery</span> Your custom masterpiece is securely packaged and shipped to your doorstep.</p>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-accent/10 p-6 rounded-xl border border-accent/20">
                            <h3 className="font-serif font-bold text-xl text-text-main mb-2">Why Go Custom?</h3>
                            <p className="text-sm text-text-main/70 mb-4">
                                Custom commissions support sustainable livelihoods for tribal artists and ensure the continuation of ancient techniques.
                            </p>
                            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-accent">
                                <span className="bg-white/50 px-3 py-1 rounded-full">Unique & One-of-a-kind</span>
                                <span className="bg-white/50 px-3 py-1 rounded-full">Perfect Fit</span>
                                <span className="bg-white/50 px-3 py-1 rounded-full">Personal Meaning</span>
                                <span className="bg-white/50 px-3 py-1 rounded-full">Direct Support</span>
                            </div>
                        </div>
                    </div>

                    {/* Main Form Area */}
                    <div className="lg:col-span-2">
                        <CustomOrderForm />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomOrdersPage;
