"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, User } from "lucide-react";
import Image from "next/image";
import { angledSliderImages } from "@/assets/assets";
import { postData } from "@/utility/utility";
import { toast } from "react-toastify";
import { Calendar, Phone, Users } from "lucide-react";
import Swal from "sweetalert2";

const SignupPage = () => {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        dateOfBirth: "",
        gender: "",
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
        // Allow only digits for phone number, max 10
        if (name === "phoneNumber") {
            const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
            setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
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

        if (!formData.password || formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        } else if (!/[A-Z]/.test(formData.password)) {
            newErrors.password = "Password must contain at least 1 uppercase letter";
        } else if (!/[a-z]/.test(formData.password)) {
            newErrors.password = "Password must contain at least 1 lowercase letter";
        } else if (!/[0-9]/.test(formData.password)) {
            newErrors.password = "Password must contain at least 1 number";
        } else if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(formData.password)) {
            newErrors.password = "Password must contain at least 1 special character";
        }

        if (formData.password !== formData.confirmPassword)
            newErrors.confirmPassword = "Passwords do not match";

        if (!formData.phoneNumber) {
            newErrors.phoneNumber = "Phone number is required";
        } else if (formData.phoneNumber.length !== 10) {
            newErrors.phoneNumber = "Phone number must be exactly 10 digits";
        }

        if (!formData.dateOfBirth)
            newErrors.dateOfBirth = "Date of birth is required";

        if (!formData.gender)
            newErrors.gender = "Gender is required";

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validateForm();
        if (Object.keys(newErrors).length === 0) {
            try {
                const payload = {
                    fullName: formData.name,
                    email: formData.email,
                    phoneNumber: formData.phoneNumber,
                    dateOfBirth: formData.dateOfBirth,
                    gender: formData.gender,
                    password: formData.password
                };

                await postData('/auth/register', payload);
                toast.success("Registration successful! Please login.");
                router.push("/login");
            } catch (error) {
                // Log detailed error only if it's NOT a duplicate account error (409)
                if (error.response?.status !== 409 && !error.response?.data?.message?.toLowerCase().includes("already")) {
                    console.error("Registration error:", error);
                }

                // specific handling for "already exists"
                if (error.response?.status === 409 || error.response?.data?.message?.toLowerCase().includes("already")) {
                    Swal.fire({
                        icon: "info",
                        title: "Account Exists",
                        text: "This email or phone number is already registered.",
                        confirmButtonText: "Okay",
                        confirmButtonColor: "#Cca471",
                        timer: 4000
                    });
                } else {
                    toast.error(error.response?.data?.message || "Registration failed");
                }
            }
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-3 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">

                {/* LEFT SLIDER */}
                <motion.div
                    className="hidden lg:block relative h-[600px] xl:h-[650px] rounded-3xl overflow-hidden shadow-2xl border border-border-light"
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
                                className="absolute inset-0 flex flex-col justify-center p-10 bg-gradient-to-br from-secondary via-accent to-secondary/90 text-white"
                            >
                                <Link href="/" className="mb-8 block">
                                    <div className="text-5xl font-serif font-bold tracking-tight">
                                        ART
                                        <div className="text-base tracking-[0.2em] font-sans font-normal mt-1 opacity-90">GALLERY</div>
                                    </div>
                                </Link>

                                <h1 className="text-4xl font-serif font-bold mb-6 leading-tight">
                                    Join Our <br /> <span className="text-white/90">Art Community</span>
                                </h1>

                                <p className="text-lg text-white/80 max-w-md leading-relaxed">
                                    Discover exclusive artworks, connect with artists worldwide, and curate your own collection.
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
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* SLIDE DOTS */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                        {[...Array(totalSlides)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentSlide(i)}
                                className={`h-2 rounded-full transition-all duration-300 ${i === currentSlide ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/60"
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
                    className="flex justify-center w-full"
                >
                    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 md:p-10 border border-border-light w-full max-w-lg relative z-10">

                        {/* MOBILE LOGO */}
                        <div className="mb-5 sm:mb-6 text-center lg:hidden">
                            <Link href="/">
                                <div className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">
                                    ART
                                    <div className="text-xs tracking-widest text-secondary font-sans uppercase">
                                        GALLERY
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* HEADER */}
                        <div className="mb-5 sm:mb-8">
                            <p className="text-secondary text-xs sm:text-sm font-bold uppercase tracking-widest mb-1.5 sm:mb-2">
                                Get Started
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">
                                Create Account
                            </h2>
                            <p className="text-gray-500 mt-1.5 sm:mt-2 text-xs sm:text-sm">Please fill in your details to sign up.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-5">
                            {["name", "email", "phoneNumber"].map((field) => (
                                <div key={field}>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5 capitalize">
                                        {field === "name" ? "Full Name" : field === "email" ? "Email Address" : "Phone Number"}
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-secondary transition-colors">
                                            {field === "name" ? <User size={18} /> : field === "email" ? <Mail size={18} /> : <Phone size={18} />}
                                        </div>
                                        <input
                                            type={field === "email" ? "email" : field === "phoneNumber" ? "tel" : "text"}
                                            name={field}
                                            value={formData[field]}
                                            onChange={handleChange}
                                            maxLength={field === "phoneNumber" ? 10 : undefined}
                                            placeholder={field === "name" ? "John Doe" : field === "email" ? "name@example.com" : "1234567890"}
                                            className={`w-full pl-10 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 border rounded-lg sm:rounded-xl outline-none transition-all duration-200 ${errors[field]
                                                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50/50"
                                                : "border-border-light focus:border-secondary focus:ring-4 focus:ring-secondary/10 hover:border-divider"
                                                }`}
                                        />
                                    </div>
                                    {errors[field] && (
                                        <p className="text-xs text-red-500 mt-1 sm:mt-1.5 font-medium ml-1">{errors[field]}</p>
                                    )}
                                </div>
                            ))}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                                <div>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">Date of Birth</label>
                                    <div className="relative group">
                                        <div className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-secondary transition-colors">
                                            <Calendar size={18} />
                                        </div>
                                        <input
                                            type="date"
                                            name="dateOfBirth"
                                            value={formData.dateOfBirth}
                                            onChange={handleChange}
                                            className={`w-full pl-10 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 border rounded-lg sm:rounded-xl outline-none transition-all duration-200 ${errors.dateOfBirth
                                                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50/50"
                                                : "border-border-light focus:border-secondary focus:ring-4 focus:ring-secondary/10 hover:border-divider"
                                                }`}
                                        />
                                    </div>
                                    {errors.dateOfBirth && (
                                        <p className="text-xs text-red-500 mt-1 sm:mt-1.5 font-medium ml-1">{errors.dateOfBirth}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">Gender</label>
                                    <div className="relative group">
                                        <div className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-secondary transition-colors">
                                            <Users size={18} />
                                        </div>
                                        <select
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            className={`w-full pl-10 sm:pl-11 pr-8 sm:pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 border rounded-lg sm:rounded-xl outline-none appearance-none transition-all duration-200 ${errors.gender
                                                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50/50"
                                                : "border-border-light focus:border-secondary focus:ring-4 focus:ring-secondary/10 hover:border-divider"
                                                }`}
                                        >
                                            <option value="">Select</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <div className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                        </div>
                                    </div>
                                    {errors.gender && (
                                        <p className="text-xs text-red-500 mt-1 sm:mt-1.5 font-medium ml-1">{errors.gender}</p>
                                    )}
                                </div>
                            </div>

                            {/* PASSWORDS */}
                            {["password", "confirmPassword"].map((field) => (
                                <div key={field}>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">
                                        {field === "password" ? "Password" : "Confirm Password"}
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-secondary transition-colors">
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
                                            placeholder="••••••••"
                                            className={`w-full pl-10 sm:pl-11 pr-11 sm:pr-12 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 border rounded-lg sm:rounded-xl outline-none transition-all duration-200 ${errors[field]
                                                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50/50"
                                                : "border-border-light focus:border-secondary focus:ring-4 focus:ring-secondary/10 hover:border-divider"
                                                }`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => field === "password" ? setShowPassword(!showPassword) : setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-secondary transition-colors p-1"
                                        >
                                            {(field === "password" ? showPassword : showConfirmPassword) ? (
                                                <EyeOff size={18} />
                                            ) : (
                                                <Eye size={18} />
                                            )}
                                        </button>
                                    </div>
                                    {errors[field] && (
                                        <p className="text-xs text-red-500 mt-1 sm:mt-1.5 font-medium ml-1">{errors[field]}</p>
                                    )}
                                </div>
                            ))}

                            <div className="pt-1 sm:pt-2">
                                <motion.button
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full bg-secondary text-white py-3 sm:py-3.5 rounded-lg sm:rounded-xl font-bold text-base sm:text-lg shadow-lg shadow-secondary/25 hover:shadow-secondary/40 transition-all flex items-center justify-center gap-2"
                                >
                                    Create Account <ArrowRight size={20} />
                                </motion.button>
                            </div>
                        </form>

                        <p className="text-center text-xs sm:text-sm text-gray-500 mt-5 sm:mt-8">
                            Already have an account?{" "}
                            <Link href="/login" className="text-secondary font-bold hover:underline">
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
