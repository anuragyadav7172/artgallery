"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { angledSliderImages } from "@/assets/assets";
import { postData } from "@/utility/utility";
import { toast } from "react-toastify";
import { setCredentials } from "@/store/features/auth/authSlice";

const LoginPage = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [otpSent, setOtpSent] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        phoneNumber: "",
        otp: "",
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
        if (name === "phoneNumber") {
            const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
            setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
        } else if (name === "otp") {
            const digitsOnly = value.replace(/\D/g, "").slice(0, 6);
            setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.phoneNumber)
            newErrors.phoneNumber = "Phone number is required";
        else if (formData.phoneNumber.length !== 10)
            newErrors.phoneNumber = "Phone number must be exactly 10 digits";

        if (otpSent && !formData.otp) {
            newErrors.otp = "OTP is required";
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            setIsLoading(true);
            try {
                if (!otpSent) {
                    await postData("/auth/login", { phoneNumber: formData.phoneNumber });
                    setOtpSent(true);
                    toast.success("OTP sent to your phone number");
                } else {
                    const response = await postData("/auth/verify-otp", {
                        phoneNumber: formData.phoneNumber,
                        otp: formData.otp
                    });

                    if (response?.success && response?.data) {
                        localStorage.setItem("microfinancetoken", response.data.tokens);
                        localStorage.setItem("userData", JSON.stringify(response.data.user));

                        // Dispatch to Redux store
                        dispatch(setCredentials({
                            user: response.data.user,
                            token: response.data.tokens
                        }));

                        toast.success("Login Successful!");
                        router.push("/");
                    } else {
                        toast.error(response?.message || "Login failed");
                    }
                }
            } catch (error) {
                console.error("Login Error:", error);
                const msg = error.response?.data?.message || "Action failed. Please try again.";
                setErrors({ form: msg });
                toast.error(msg);
            } finally {
                setIsLoading(false);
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
                                key="text-slide"
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0 flex flex-col justify-center p-10 bg-gradient-to-br from-secondary via-accent to-secondary/90 text-white"
                            >
                                <Link href="/" className="mb-8 block">
                                    <div className="text-5xl font-serif font-bold tracking-tight">
                                        ART
                                        <div className="text-base tracking-[0.2em] font-sans font-normal mt-1 opacity-90">
                                            GALLERY
                                        </div>
                                    </div>
                                </Link>

                                <h1 className="text-4xl font-serif font-bold mb-6 leading-tight">
                                    Welcome Back <br /> <span className="text-white/90">to Your Gallery</span>
                                </h1>

                                <p className="text-lg text-white/80 max-w-md leading-relaxed">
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
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* SLIDE INDICATORS */}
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

                {/* RIGHT LOGIN FORM */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center w-full"
                >
                    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 md:p-10 border border-border-light w-full max-w-lg relative z-10">

                        {/* MOBILE LOGO */}
                        <div className="lg:hidden mb-5 sm:mb-6 text-center">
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
                                Welcome Back
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">
                                Sign In
                            </h2>
                            <p className="text-gray-500 mt-1.5 sm:mt-2 text-xs sm:text-sm">
                                Enter your credentials to continue
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-5">
                            {/* PHONE NUMBER */}
                            {!otpSent ? (
                                <div>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">Phone Number</label>
                                    <div className="relative group">
                                        <div className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-secondary transition-colors">
                                            <Phone size={18} />
                                        </div>
                                        <input
                                            type="tel"
                                            name="phoneNumber"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            maxLength={10}
                                            placeholder="Enter phone number"
                                            className={`w-full pl-10 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 border rounded-lg sm:rounded-xl outline-none transition-all duration-200 ${errors.phoneNumber
                                                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50/50"
                                                : "border-border-light focus:border-secondary focus:ring-4 focus:ring-secondary/10 hover:border-divider"
                                                }`}
                                        />
                                    </div>
                                    {errors.phoneNumber && (
                                        <p className="text-xs text-red-500 mt-1 sm:mt-1.5 font-medium ml-1">{errors.phoneNumber}</p>
                                    )}
                                </div>
                            ) : (
                                /* OTP */
                                <div>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-1.5">Enter OTP</label>
                                    <div className="relative group">
                                        <div className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-secondary transition-colors">
                                            <Lock size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            name="otp"
                                            value={formData.otp}
                                            onChange={handleChange}
                                            maxLength={6}
                                            placeholder="Enter OTP"
                                            className={`w-full pl-10 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-gray-50 border rounded-lg sm:rounded-xl outline-none transition-all duration-200 ${errors.otp
                                                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50/50"
                                                : "border-border-light focus:border-secondary focus:ring-4 focus:ring-secondary/10 hover:border-divider"
                                                }`}
                                        />
                                    </div>
                                    {errors.otp && (
                                        <p className="text-xs text-red-500 mt-1 sm:mt-1.5 font-medium ml-1">{errors.otp}</p>
                                    )}
                                </div>
                            )}

                            {/* REMEMBER & RESEND OTP */}
                            <div className="flex items-center justify-between text-xs sm:text-sm">
                                <label className="flex items-center gap-1.5 sm:gap-2 cursor-pointer group">
                                    <input type="checkbox" className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-gray-300 text-secondary focus:ring-secondary cursor-pointer" />
                                    <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Remember me</span>
                                </label>
                                {otpSent && (
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            try {
                                                setIsLoading(true);
                                                await postData("/auth/login", { phoneNumber: formData.phoneNumber });
                                                toast.success("OTP resent successfully!");
                                            } catch (error) {
                                                toast.error(error.response?.data?.message || "Failed to resend OTP");
                                            } finally {
                                                setIsLoading(false);
                                            }
                                        }}
                                        disabled={isLoading}
                                        className="text-secondary font-medium hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Resend OTP
                                    </button>
                                )}
                            </div>

                            {/* SUBMIT */}
                            <div className="pt-1 sm:pt-2">
                                <motion.button
                                    type="submit"
                                    disabled={isLoading}
                                    whileHover={{ scale: isLoading ? 1 : 1.01 }}
                                    whileTap={{ scale: isLoading ? 1 : 0.98 }}
                                    className={`w-full bg-secondary text-white py-3 sm:py-3.5 rounded-lg sm:rounded-xl font-bold text-base sm:text-lg shadow-lg shadow-secondary/25 hover:shadow-secondary/40 transition-all flex items-center justify-center gap-2 ${isLoading ? "opacity-70 cursor-not-allowed" : ""}`}
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>{otpSent ? "Verify OTP" : "Send OTP"} <ArrowRight size={20} /></>
                                    )}
                                </motion.button>
                            </div>
                        </form>

                        {/* FOOTER */}
                        <p className="text-center text-xs sm:text-sm text-gray-500 mt-5 sm:mt-8">
                            Don't have an account?{" "}
                            <Link href="/signup" className="text-secondary font-bold hover:underline">
                                Create Account
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
