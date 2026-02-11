"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import Image from "next/image";
import { angledSliderImages } from "@/assets/assets";

const LoginPage = () => {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});

    const totalSlides = 3;
    const displayImages = angledSliderImages.slice(0, 2);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % totalSlides);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email)
            newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email))
            newErrors.email = "Invalid email address";

        if (!formData.password)
            newErrors.password = "Password is required";
        else if (formData.password.length < 6)
            newErrors.password = "Password must be at least 6 characters";

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            console.log("Login attempt:", formData);
            router.push("/");
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <div className="min-h-[100svh] bg-gradient-to-br from-bg-main to-bg-alt flex items-center justify-center px-3 sm:px-6 py-4 overflow-hidden">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-center">

                {/* LEFT SLIDER */}
                <motion.div
                    className="hidden lg:block relative min-h-[520px] rounded-3xl overflow-hidden shadow-2xl border-2 border-border-light"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <AnimatePresence mode="wait">
                        {currentSlide === 0 ? (
                            <motion.div
                                key="text-slide"
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0 flex flex-col justify-center p-8 bg-gradient-to-br from-secondary via-accent to-secondary/80"
                            >
                                <Link href="/" className="mb-6">
                                    <div className="text-4xl font-serif font-bold text-white">
                                        ART
                                        <div className="text-sm tracking-widest font-sans">
                                            GALLERY
                                        </div>
                                    </div>
                                </Link>

                                <h1 className="text-3xl font-serif font-bold text-white mb-4">
                                    Welcome Back <br /> to Your Gallery
                                </h1>

                                <p className="text-white/80 max-w-md">
                                    Sign in to explore exclusive artworks and manage your collection.
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key={`image-${currentSlide}`}
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={displayImages[currentSlide - 1]}
                                    alt="Art"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* SLIDE INDICATORS */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                        {[...Array(totalSlides)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentSlide(i)}
                                className={`h-2 rounded-full transition-all ${i === currentSlide ? "w-8 bg-white" : "w-2 bg-white/50"
                                    }`}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* RIGHT LOGIN FORM */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center"
                >
                    <div className="bg-bg-section rounded-3xl shadow-2xl p-4 sm:p-5 md:p-6 border-2 border-border-light w-full max-w-md">

                        {/* MOBILE LOGO */}
                        <div className="lg:hidden mb-4 text-center">
                            <Link href="/">
                                <div className="text-2xl font-serif font-bold text-text-primary">
                                    ART
                                    <div className="text-xs tracking-widest text-secondary">
                                        GALLERY
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* HEADER */}
                        <div className="mb-4">
                            <p className="text-secondary text-xs font-bold uppercase tracking-widest">
                                Welcome Back
                            </p>
                            <h2 className="text-lg sm:text-xl font-serif font-bold">
                                Sign <span className="text-secondary">In</span>
                            </h2>
                            <p className="text-xs sm:text-sm text-text-secondary">
                                Enter your credentials to continue
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3">
                            {/* EMAIL */}
                            <div>
                                <label className="text-xs font-medium">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your.email@example.com"
                                        className={`w-full pl-10 pr-3 py-2.5 border-2 rounded-xl ${errors.email ? "border-red-400" : "border-border-light"
                                            }`}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                                )}
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label className="text-xs font-medium">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter password"
                                        className={`w-full pl-10 pr-10 py-2.5 border-2 rounded-xl ${errors.password ? "border-red-400" : "border-border-light"
                                            }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                                )}
                            </div>

                            {/* REMEMBER & FORGOT */}
                            <div className="flex items-center justify-between text-xs">
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="w-4 h-4" />
                                    Remember me
                                </label>
                                <Link href="/forgot-password" className="text-secondary">
                                    Forgot?
                                </Link>
                            </div>

                            {/* SUBMIT */}
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full bg-secondary text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2"
                            >
                                Sign In <ArrowRight size={18} />
                            </motion.button>
                        </form>

                        {/* FOOTER */}
                        <p className="text-center text-sm mt-4">
                            Don’t have an account?{" "}
                            <Link href="/signup" className="text-secondary font-semibold">
                                Create Account
                            </Link>
                        </p>

                        <div className="text-center mt-3">
                            <Link href="/" className="text-xs text-text-secondary">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
