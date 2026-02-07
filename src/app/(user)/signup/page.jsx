"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, User } from 'lucide-react';
import Image from 'next/image';
import { angledSliderImages } from '@/assets/assets';

const SignupPage = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});

    // Total slides: 1 text slide + 2 image slides = 3 slides
    const totalSlides = 3;
    const displayImages = angledSliderImages.slice(0, 2); // Only use first 2 images

    // Auto-advance slider every 5 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % totalSlides);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name) {
            newErrors.name = 'Name is required';
        } else if (formData.name.length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            // TODO: Implement actual registration logic
            console.log('Registration attempt:', formData);
            // For now, just redirect to login
            router.push('/login');
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#FAF7F2] to-[#F4EFE8] flex items-center justify-center px-6 py-12">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                {/* Left Side - Slider (Text + Images) */}
                <motion.div
                    className="hidden lg:block relative h-[600px] rounded-3xl overflow-hidden bg-gradient-to-br from-secondary/20 to-accent/10 shadow-2xl"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <AnimatePresence mode="wait">
                        {currentSlide === 0 ? (
                            // First Slide - Text Content
                            <motion.div
                                key="text-slide"
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0 flex flex-col justify-center items-start p-12 bg-gradient-to-br from-[#C2A875]/90 to-[#A88C5D]/90"
                            >
                                <Link href="/" className="inline-block mb-8">
                                    <div className="text-5xl font-serif font-bold text-white flex flex-col leading-none">
                                        <span>ART</span>
                                        <span className="text-xl font-sans font-normal tracking-widest">GALLERY</span>
                                    </div>
                                </Link>

                                <h1 className="text-4xl font-serif font-bold text-white leading-tight mb-6">
                                    Join Our <br />
                                    Art Community
                                </h1>

                                <p className="text-lg text-white/90 leading-relaxed max-w-md mb-8">
                                    Create an account to discover exclusive artworks, connect with artists, and build your collection.
                                </p>

                                {/* Decorative Elements */}
                                <div className="flex gap-4">
                                    <div className="w-20 h-1 bg-white rounded-full"></div>
                                    <div className="w-12 h-1 bg-white/70 rounded-full"></div>
                                    <div className="w-8 h-1 bg-white/50 rounded-full"></div>
                                </div>
                            </motion.div>
                        ) : currentSlide > 0 && displayImages[currentSlide - 1] ? (
                            // Image Slides
                            <motion.div
                                key={`image-slide-${currentSlide}`}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={displayImages[currentSlide - 1]}
                                    alt={`Art piece ${currentSlide}`}
                                    fill
                                    className="object-cover"
                                    priority={currentSlide === 1}
                                />
                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                            </motion.div>
                        ) : null}
                    </AnimatePresence>

                    {/* Slide Indicators */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {[...Array(totalSlides)].map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide
                                    ? 'bg-white w-8 shadow-md'
                                    : 'bg-white/50 hover:bg-white/70 w-2'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* Right Side - Registration Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-[#C2A875]/20">
                        {/* Mobile Branding */}
                        <div className="lg:hidden mb-8 text-center">
                            <Link href="/" className="inline-block">
                                <div className="text-3xl font-serif font-bold text-text-main flex flex-col leading-none">
                                    <span>ART</span>
                                    <span className="text-sm font-sans font-normal tracking-widest text-secondary">GALLERY</span>
                                </div>
                            </Link>
                        </div>

                        <div className="mb-8">
                            <h2 className="text-3xl font-serif font-bold text-[#2E2E2E] mb-2">Create Account</h2>
                            <p className="text-[#6B6B6B]">Join us to start your art journey</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name Field */}
                            <div>
                                <label className="block text-sm font-medium text-[#2E2E2E] mb-2">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C2A875]">
                                        <User size={20} />
                                    </div>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C2A875] transition-all ${errors.name ? 'border-red-400' : 'border-[#EAE4DA]'
                                            }`}
                                        placeholder="John Doe"
                                    />
                                </div>
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                                )}
                            </div>

                            {/* Email Field */}
                            <div>
                                <label className="block text-sm font-medium text-[#2E2E2E] mb-2">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C2A875]">
                                        <Mail size={20} />
                                    </div>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C2A875] transition-all ${errors.email ? 'border-red-400' : 'border-[#EAE4DA]'
                                            }`}
                                        placeholder="your.email@example.com"
                                    />
                                </div>
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div>
                                <label className="block text-sm font-medium text-[#2E2E2E] mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C2A875]">
                                        <Lock size={20} />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className={`w-full pl-12 pr-12 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C2A875] transition-all ${errors.password ? 'border-red-400' : 'border-[#EAE4DA]'
                                            }`}
                                        placeholder="Create a password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6B6B] hover:text-[#C2A875] transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                                )}
                            </div>

                            {/* Confirm Password Field */}
                            <div>
                                <label className="block text-sm font-medium text-[#2E2E2E] mb-2">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C2A875]">
                                        <Lock size={20} />
                                    </div>
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className={`w-full pl-12 pr-12 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C2A875] transition-all ${errors.confirmPassword ? 'border-red-400' : 'border-[#EAE4DA]'
                                            }`}
                                        placeholder="Confirm your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6B6B] hover:text-[#C2A875] transition-colors"
                                    >
                                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {errors.confirmPassword && (
                                    <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>
                                )}
                            </div>

                            {/* Terms & Conditions */}
                            <div className="flex items-start gap-2">
                                <input
                                    type="checkbox"
                                    id="terms"
                                    className="w-4 h-4 mt-1 rounded border-[#C2A875] text-[#C2A875] focus:ring-[#C2A875]"
                                    required
                                />
                                <label htmlFor="terms" className="text-sm text-[#6B6B6B]">
                                    I agree to the{' '}
                                    <Link href="/terms" className="text-[#C2A875] hover:underline">
                                        Terms & Conditions
                                    </Link>
                                    {' '}and{' '}
                                    <Link href="/privacy" className="text-[#C2A875] hover:underline">
                                        Privacy Policy
                                    </Link>
                                </label>
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                className="w-full bg-[#C2A875] text-white py-3 rounded-xl font-semibold hover:bg-[#A88C5D] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Create Account
                                <ArrowRight size={20} />
                            </motion.button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-[#EAE4DA]"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-white text-[#6B6B6B]">or</span>
                            </div>
                        </div>

                        {/* Login Link */}
                        <div className="text-center">
                            <p className="text-[#6B6B6B]">
                                Already have an account?{' '}
                                <Link href="/login" className="text-[#C2A875] font-semibold hover:underline">
                                    Sign In
                                </Link>
                            </p>
                        </div>

                        {/* Back to Home */}
                        <div className="text-center mt-6">
                            <Link href="/" className="text-sm text-[#6B6B6B] hover:text-[#C2A875] transition-colors">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default SignupPage;
