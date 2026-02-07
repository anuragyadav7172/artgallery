"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Palette, Brush, Sparkles, GalleryVertical } from 'lucide-react';
import Image from 'next/image';
import { angledSliderImages } from '@/assets/assets';

const LoginPage = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [isPainting, setIsPainting] = useState(false);
    const canvasRef = useRef(null);

    // Total slides: 1 text slide + 2 image slides = 3 slides
    const totalSlides = 3;
    const displayImages = angledSliderImages.slice(0, 2);

    // Interactive paint effect on hover
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const particles = [];
        const particleCount = 30;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.color = `hsl(${Math.random() * 60 + 20}, 70%, 60%)`;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const animate = () => {
            if (!isPainting) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                return;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'rgba(194, 168, 117, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            requestAnimationFrame(animate);
        };

        animate();
    }, [isPainting]);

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
        // Visual feedback on typing
        if (name === 'password' && value.length > 0) {
            setIsPainting(true);
            setTimeout(() => setIsPainting(false), 1000);
        }

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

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

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            // Animation sequence before redirect
            setIsPainting(true);
            setTimeout(() => {
                router.push('/');
            }, 800);
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0F0F1E] via-[#1A1A2E] to-[#16213E] flex items-center justify-center px-6 py-12 overflow-hidden relative">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

                {/* Floating art frames */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute border border-white/10 w-16 h-20"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: Math.random() * window.innerHeight,
                            rotate: Math.random() * 360
                        }}
                        animate={{
                            y: [null, `+=${Math.random() * 100 - 50}px`],
                            rotate: [null, `+=${Math.random() * 10 - 5}deg`]
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
                {/* Left Side - Artistic Slider with Canvas Overlay */}
                <motion.div
                    className="hidden lg:block relative h-[600px] rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl shadow-purple-500/20"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    onMouseEnter={() => setIsPainting(true)}
                    onMouseLeave={() => setIsPainting(false)}
                >
                    <canvas
                        ref={canvasRef}
                        className="absolute inset-0 z-20 pointer-events-none"
                    />

                    <AnimatePresence mode="wait">
                        {currentSlide === 0 ? (
                            <motion.div
                                key="text-slide"
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0 flex flex-col justify-center items-start p-12 bg-gradient-to-br from-[#C2A875]/90 via-[#A88C5D]/80 to-[#8B6914]/90"
                            >
                                <motion.div
                                    className="mb-8"
                                    animate={{ rotate: [0, 5, -5, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <Palette size={48} className="text-white/90" />
                                </motion.div>

                                <h1 className="text-5xl font-serif font-bold text-white leading-tight mb-6">
                                    <span className="bg-gradient-to-r from-amber-200 to-white bg-clip-text text-transparent">
                                        Enter the<br />Gallery
                                    </span>
                                </h1>

                                <p className="text-lg text-white/80 leading-relaxed max-w-md mb-8 font-light">
                                    Where every login reveals a new masterpiece. Your journey through art begins here.
                                </p>

                                {/* Animated brush strokes */}
                                <div className="flex gap-3 mt-4">
                                    <motion.div
                                        className="w-24 h-1 bg-gradient-to-r from-amber-300 to-transparent rounded-full"
                                        animate={{ width: ["24px", "48px", "24px"] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                    <motion.div
                                        className="w-16 h-1 bg-gradient-to-r from-purple-300 to-transparent rounded-full"
                                        animate={{ width: ["16px", "32px", "16px"] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                                    />
                                </div>
                            </motion.div>
                        ) : currentSlide > 0 && displayImages[currentSlide - 1] ? (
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
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30"></div>

                                {/* Floating art details overlay */}
                                <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-sm p-3 rounded-lg">
                                    <span className="text-white text-sm font-light">Masterpiece #{currentSlide}</span>
                                </div>
                            </motion.div>
                        ) : null}
                    </AnimatePresence>

                    {/* Interactive Slide Indicators */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
                        {[...Array(totalSlides)].map((_, index) => (
                            <motion.button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className="relative"
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <div className={`w-3 h-3 rounded-full transition-all ${index === currentSlide
                                    ? 'bg-white shadow-lg shadow-amber-400/50'
                                    : 'bg-white/40 hover:bg-white/60'
                                    }`} />
                                {index === currentSlide && (
                                    <motion.div
                                        className="absolute -inset-2 border border-amber-400/30 rounded-full"
                                        animate={{ scale: [1, 1.5, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Right Side - Artistic Login Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    {/* Decorative floating elements */}
                    <motion.div
                        className="absolute -top-6 -right-6 text-amber-400/30"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        <Sparkles size={100} />
                    </motion.div>

                    <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20 relative overflow-hidden">
                        {/* Animated border effect */}
                        <div className="absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-br from-amber-400/20 via-purple-400/20 to-transparent">
                            <div className="w-full h-full rounded-3xl bg-gradient-to-br from-black/80 via-gray-900/90 to-black/80"></div>
                        </div>

                        <div className="relative z-10">
                            {/* Artistic Header */}
                            <motion.div
                                className="mb-8 text-center"
                                initial={{ y: -20 }}
                                animate={{ y: 0 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="inline-flex items-center gap-3 mb-4">
                                    <GalleryVertical className="text-amber-400" size={32} />
                                    <div className="text-3xl font-serif font-bold">
                                        <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-amber-100 bg-clip-text text-transparent">
                                            ARTISTIC ACCESS
                                        </span>
                                    </div>
                                </div>

                                <p className="text-gray-300/80 font-light tracking-wide">
                                    Unlock the gallery of your imagination
                                </p>
                            </motion.div>

                            {/* Interactive Form */}
                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* Email Field with artistic flair */}
                                <motion.div
                                    whileHover={{ scale: 1.01 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <label className="block text-sm font-medium text-gray-300 mb-3 pl-1">
                                        <span className="flex items-center gap-2">
                                            <Mail size={16} className="text-amber-400" />
                                            Email Palette
                                        </span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400">
                                            <Mail size={20} />
                                        </div>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`w-full pl-12 pr-4 py-4 bg-black/30 border-2 rounded-xl focus:outline-none transition-all duration-300 text-white placeholder-gray-500
                                                ${errors.email
                                                    ? 'border-red-500/50 focus:border-red-400'
                                                    : 'border-white/10 focus:border-amber-400/50 group-hover:border-amber-400/30'
                                                }`}
                                            placeholder="brush@canvas.com"
                                        />
                                        {!errors.email && formData.email && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="absolute right-4 top-1/2 -translate-y-1/2"
                                            >
                                                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                                            </motion.div>
                                        )}
                                    </div>
                                    {errors.email && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="mt-2 text-sm text-red-400 flex items-center gap-2"
                                        >
                                            <span>⚠</span> {errors.email}
                                        </motion.p>
                                    )}
                                </motion.div>

                                {/* Password Field with creative reveal */}
                                <motion.div
                                    whileHover={{ scale: 1.01 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <label className="block text-sm font-medium text-gray-300 mb-3 pl-1">
                                        <span className="flex items-center gap-2">
                                            <Lock size={16} className="text-amber-400" />
                                            Secret Brushstrokes
                                        </span>
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400">
                                            <Lock size={20} />
                                        </div>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            className={`w-full pl-12 pr-12 py-4 bg-black/30 border-2 rounded-xl focus:outline-none transition-all duration-300 text-white placeholder-gray-500
                                                ${errors.password
                                                    ? 'border-red-500/50 focus:border-red-400'
                                                    : 'border-white/10 focus:border-amber-400/50 group-hover:border-amber-400/30'
                                                }`}
                                            placeholder="••••••••"
                                        />
                                        <motion.button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-400 transition-colors"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </motion.button>

                                        {/* Strength indicator */}
                                        {formData.password.length > 0 && (
                                            <div className="absolute -bottom-5 left-0 right-0 flex gap-1">
                                                {[...Array(4)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ scale: 0 }}
                                                        animate={{
                                                            scale: formData.password.length > i * 2 ? 1 : 0,
                                                            backgroundColor: formData.password.length > 6
                                                                ? '#10B981'
                                                                : formData.password.length > 3
                                                                    ? '#F59E0B'
                                                                    : '#EF4444'
                                                        }}
                                                        className="w-full h-1 rounded-full"
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    {errors.password && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="mt-2 text-sm text-red-400 flex items-center gap-2"
                                        >
                                            <span>⚠</span> {errors.password}
                                        </motion.p>
                                    )}
                                </motion.div>

                                {/* Artistic Checkbox */}
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                className="sr-only peer"
                                            />
                                            <div className="w-5 h-5 bg-black/30 border border-amber-400/30 rounded peer-checked:bg-amber-400/20 transition-colors group-hover:border-amber-400/50 flex items-center justify-center">
                                                <motion.div
                                                    initial={{ scale: 0 }}
                                                    whileHover={{ scale: 0.8 }}
                                                    className="w-2 h-2 bg-amber-400 rounded"
                                                />
                                            </div>
                                        </div>
                                        <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                                            Remember my palette
                                        </span>
                                    </label>

                                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                        <Link href="/forgot-password" className="text-sm text-amber-400/80 hover:text-amber-300 transition-colors group">
                                            <span className="flex items-center gap-1">
                                                <Brush size={14} />
                                                Forgot Password?
                                            </span>
                                        </Link>
                                    </motion.div>
                                </div>

                                {/* Submit Button - Masterpiece Creation */}
                                <motion.button
                                    type="submit"
                                    className="w-full relative group"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 rounded-xl blur opacity-70 group-hover:opacity-90 transition-opacity"></div>
                                    <div className="relative bg-gradient-to-r from-amber-500 to-amber-600 py-4 rounded-xl font-semibold text-white shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/30 transition-all flex items-center justify-center gap-3">
                                        <span>Unlock Gallery</span>
                                        <motion.div
                                            animate={{ rotate: isPainting ? 360 : 0 }}
                                            transition={{ duration: 1 }}
                                        >
                                            <Sparkles size={20} />
                                        </motion.div>
                                    </div>
                                </motion.button>
                            </form>

                            {/* Artistic Divider */}
                            <div className="relative my-10">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-white/10"></div>
                                </div>
                                <div className="relative flex justify-center">
                                    <span className="px-4 bg-gradient-to-br from-black/80 to-gray-900/90 text-gray-500 text-sm font-light tracking-widest">
                                        OR DISCOVER MORE
                                    </span>
                                </div>
                            </div>

                            {/* Create Account with artistic touch */}
                            <div className="text-center">
                                <p className="text-gray-400 mb-4">
                                    New to the gallery?
                                </p>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Link href="/signup" className="inline-flex items-center gap-2 px-6 py-3 border border-amber-400/30 rounded-xl text-amber-400 hover:border-amber-400/50 hover:bg-amber-400/5 transition-all group">
                                        <span>Create Your Masterpiece</span>
                                        <motion.div
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        >
                                            <Palette size={18} className="group-hover:rotate-12 transition-transform" />
                                        </motion.div>
                                    </Link>
                                </motion.div>
                            </div>

                            {/* Back to Gallery */}
                            <motion.div
                                className="text-center mt-8"
                                whileHover={{ scale: 1.05 }}
                            >
                                <Link href="/" className="text-sm text-gray-500 hover:text-amber-400 transition-colors inline-flex items-center gap-2 group">
                                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                                    <span>Return to Gallery Entrance</span>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Floating Paint Drips */}
            <div className="fixed bottom-0 left-0 right-0 h-20 pointer-events-none z-0">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bottom-0 w-8 h-12 bg-gradient-to-t from-amber-500/10 to-transparent rounded-t-lg"
                        style={{ left: `${(i + 1) * 12}%` }}
                        animate={{
                            height: ["20px", "48px", "20px"],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default LoginPage;