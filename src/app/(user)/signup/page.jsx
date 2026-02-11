"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, User } from "lucide-react";
import Image from "next/image";
import { angledSliderImages } from "@/assets/assets";

const SignupPage = () => {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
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

        if (!formData.name || formData.name.length < 2)
            newErrors.name = "Name must be at least 2 characters";

        if (!formData.email)
            newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email))
            newErrors.email = "Invalid email address";

        if (!formData.password || formData.password.length < 6)
            newErrors.password = "Password must be at least 6 characters";

        if (formData.password !== formData.confirmPassword)
            newErrors.confirmPassword = "Passwords do not match";

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();
        if (Object.keys(newErrors).length === 0) {
            console.log("Signup Data:", formData);
            router.push("/login");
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
                                key="text"
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0 flex flex-col justify-center p-8 bg-gradient-to-br from-secondary via-accent to-secondary/80"
                            >
                                <Link href="/" className="mb-6">
                                    <div className="text-4xl font-serif font-bold text-white">
                                        ART
                                        <div className="text-sm tracking-widest font-sans">GALLERY</div>
                                    </div>
                                </Link>

                                <h1 className="text-3xl font-serif font-bold text-white mb-4">
                                    Join Our <br /> Art Community
                                </h1>

                                <p className="text-white/80 max-w-md">
                                    Discover exclusive artworks and connect with artists worldwide.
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
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* SLIDE DOTS */}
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

                {/* RIGHT FORM */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center"
                >
                    <div className="bg-bg-section rounded-3xl shadow-2xl p-4 sm:p-5 md:p-6 border-2 border-border-light w-full max-w-md">

                        <div className="mb-4 text-center lg:hidden">
                            <Link href="/">
                                <div className="text-2xl font-serif font-bold text-text-primary">
                                    ART
                                    <div className="text-xs tracking-widest text-secondary">
                                        GALLERY
                                    </div>
                                </div>
                            </Link>
                        </div>

                        <div className="mb-4">
                            <p className="text-secondary text-xs font-bold uppercase tracking-widest">
                                Get Started
                            </p>
                            <h2 className="text-lg sm:text-xl font-serif font-bold">
                                Create <span className="text-secondary">Account</span>
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3">
                            {["name", "email"].map((field, i) => (
                                <div key={field}>
                                    <label className="text-xs font-medium">
                                        {field === "name" ? "Full Name" : "Email Address"}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary">
                                            {field === "name" ? <User size={18} /> : <Mail size={18} />}
                                        </div>
                                        <input
                                            type={field === "email" ? "email" : "text"}
                                            name={field}
                                            value={formData[field]}
                                            onChange={handleChange}
                                            placeholder={field === "name" ? "John Doe" : "email@example.com"}
                                            className={`w-full pl-10 pr-4 py-2.5 border-2 rounded-xl ${errors[field] ? "border-red-400" : "border-border-light"
                                                }`}
                                        />
                                    </div>
                                    {errors[field] && (
                                        <p className="text-xs text-red-500 mt-1">{errors[field]}</p>
                                    )}
                                </div>
                            ))}

                            {/* PASSWORDS */}
                            {["password", "confirmPassword"].map((field) => (
                                <div key={field}>
                                    <label className="text-xs font-medium">
                                        {field === "password" ? "Password" : "Confirm Password"}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary">
                                            <Lock size={18} />
                                        </div>
                                        <input
                                            type={
                                                field === "password"
                                                    ? (showPassword ? "text" : "password")
                                                    : (showConfirmPassword ? "text" : "password")
                                            }
                                            name={field}
                                            value={formData[field]}
                                            onChange={handleChange}
                                            className={`w-full pl-10 pr-10 py-2.5 border-2 rounded-xl ${errors[field] ? "border-red-400" : "border-border-light"
                                                }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => field === "password" ? setShowPassword(!showPassword) : setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-secondary transition-colors"
                                        >
                                            {(field === "password" ? showPassword : showConfirmPassword) ? (
                                                <EyeOff size={18} />
                                            ) : (
                                                <Eye size={18} />
                                            )}
                                        </button>
                                    </div>
                                    {errors[field] && (
                                        <p className="text-xs text-red-500 mt-1">{errors[field]}</p>
                                    )}
                                </div>
                            ))}

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full bg-secondary text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2"
                            >
                                Create Account <ArrowRight size={18} />
                            </motion.button>
                        </form>

                        <p className="text-center text-sm mt-4">
                            Already have an account?{" "}
                            <Link href="/login" className="text-secondary font-semibold">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default SignupPage;
