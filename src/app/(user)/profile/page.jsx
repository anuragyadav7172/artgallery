"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
    User, Mail, Phone, Calendar, Edit3, LogOut,
    Save, X, ShoppingBag, Heart, ChevronRight,
    Award, Clock, Shield, Palette, Star, DollarSign,
    ArrowRight, Package, AlertCircle, RefreshCw
} from "lucide-react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { logout, setCredentials } from "@/store/features/auth/authSlice";
import { putData, getData } from "@/utility/utility";

const ProfilePage = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [profileData, setProfileData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [editData, setEditData] = useState({});
    const [activeTab, setActiveTab] = useState("personal");

    // Load profile: localStorage FIRST (instant), then API refresh
    useEffect(() => {
        const token = localStorage.getItem("microfinancetoken");

        if (!token) {
            router.push("/login");
            return;
        }

        // Step 1: Load from localStorage immediately
        const storedUser = localStorage.getItem("userData");
        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);
                if (parsed && typeof parsed === "object") {
                    setProfileData(parsed);
                    dispatch(setCredentials({ user: parsed, token }));
                }
            } catch (e) {
                console.error("Failed to parse stored user data:", e);
            }
        }
        setPageLoading(false);

        // Step 2: Refresh from API in background
        const refreshFromAPI = async () => {
            try {
                const response = await getData("/auth/profile");
                console.log("Profile API response:", response);

                if (response?.success && response?.data?.user) {
                    const freshData = response.data.user;
                    setProfileData(freshData);
                    dispatch(setCredentials({ user: freshData, token }));
                    localStorage.setItem("userData", JSON.stringify(freshData));
                }
            } catch (err) {
                console.error("Profile API error:", err);
                if (err.response?.status === 401 || err.response?.status === 403) {
                    localStorage.removeItem("microfinancetoken");
                    localStorage.removeItem("userData");
                    dispatch(logout());
                    toast.error("Session expired. Please login again.");
                    router.push("/login");
                }
                // For other errors, we already have localStorage data — no action needed
            }
        };

        refreshFromAPI();
    }, [dispatch, router]);

    // Sync edit data when profile data changes
    useEffect(() => {
        if (profileData) {
            setEditData({
                fullName: profileData.fullName || "",
                email: profileData.email || "",
                phoneNumber: profileData.phoneNumber || "",
                dateOfBirth: profileData.dateOfBirth ? profileData.dateOfBirth.split("T")[0] : "",
                gender: profileData.gender || "",
            });
        }
    }, [profileData]);

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        if (name === "phoneNumber") {
            const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
            setEditData((prev) => ({ ...prev, [name]: digitsOnly }));
        } else {
            setEditData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSave = async () => {
        setIsLoading(true);
        try {
            await putData("/user/update-profile", editData);

            const updated = { ...profileData, ...editData };
            setProfileData(updated);
            dispatch(setCredentials({ user: updated, token: localStorage.getItem("microfinancetoken") }));
            localStorage.setItem("userData", JSON.stringify(updated));

            setIsEditing(false);
            toast.success("Profile updated successfully!");
        } catch (err) {
            console.error("Update error:", err);
            toast.error(err.response?.data?.message || "Failed to update profile");
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = async () => {
        const result = await Swal.fire({
            title: "Logout?",
            text: "Are you sure you want to sign out?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#C2A875",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, Logout",
            cancelButtonText: "Cancel",
        });

        if (result.isConfirmed) {
            localStorage.removeItem("microfinancetoken");
            localStorage.removeItem("userData");
            dispatch(logout());
            toast.success("Logged out successfully");
            router.push("/login");
        }
    };

    const handleCancelEdit = () => {
        setEditData({
            fullName: profileData?.fullName || "",
            email: profileData?.email || "",
            phoneNumber: profileData?.phoneNumber || "",
            dateOfBirth: profileData?.dateOfBirth ? profileData.dateOfBirth.split("T")[0] : "",
            gender: profileData?.gender || "",
        });
        setIsEditing(false);
    };

    // Helpers
    const formatDate = (dateStr) => {
        if (!dateStr) return "Not set";
        try {
            return new Date(dateStr).toLocaleDateString("en-IN", {
                day: "numeric", month: "long", year: "numeric",
            });
        } catch { return dateStr; }
    };

    const formatDateTime = (dateStr) => {
        if (!dateStr) return "N/A";
        try {
            return new Date(dateStr).toLocaleString("en-IN", {
                day: "numeric", month: "short", year: "numeric",
                hour: "2-digit", minute: "2-digit",
            });
        } catch { return dateStr; }
    };

    const capitalize = (str) => {
        if (!str) return "Not set";
        return str.charAt(0).toUpperCase() + str.slice(1);
    };

    // ──── DEBUG ────
    console.log("Profile Debug:", {
        pageLoading,
        profileData: profileData ? "exists" : "null",
        token: typeof window !== "undefined" ? !!localStorage.getItem("microfinancetoken") : "SSR",
        userData: typeof window !== "undefined" ? !!localStorage.getItem("userData") : "SSR",
    });

    // ──── LOADING STATE ────
    if (pageLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FAF7F2] to-[#F0EBE1]">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4"
                >
                    <div className="relative">
                        <div className="w-14 h-14 border-4 border-[#EAE4DA] border-t-[#C2A875] rounded-full animate-spin" />
                    </div>
                    <p className="text-[#6B6B6B] text-sm font-medium tracking-wide">Loading your profile...</p>
                </motion.div>
            </div>
        );
    }

    // ──── NO DATA STATE ────
    if (!profileData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FAF7F2] to-[#F0EBE1] px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-xl border border-[#EAE4DA] p-8 max-w-md w-full text-center"
                >
                    <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <AlertCircle size={28} className="text-red-400" />
                    </div>
                    <h2 className="text-lg font-serif font-bold text-[#2E2E2E] mb-2">No Profile Data</h2>
                    <p className="text-sm text-[#6B6B6B] mb-6">Please login to view your profile.</p>
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => router.push("/login")}
                        className="flex items-center gap-2 px-5 py-2.5 bg-[#C2A875] text-white rounded-xl text-sm font-semibold hover:bg-[#A88C5D] transition-all shadow-md mx-auto"
                    >
                        Go to Login
                    </motion.button>
                </motion.div>
            </div>
        );
    }

    // ──── DATA VARIABLES ────
    const user = profileData;
    const userInitial = user.fullName?.charAt(0)?.toUpperCase() || "U";
    const memberSince = formatDate(user.createdAt);
    const lastLogin = formatDateTime(user.lastLoginAt);

    const personalFields = [
        { key: "fullName", label: "Full Name", icon: User, type: "text", value: user.fullName || "Not set" },
        { key: "email", label: "Email Address", icon: Mail, type: "email", value: user.email || "Not set" },
        { key: "phoneNumber", label: "Phone Number", icon: Phone, type: "tel", value: user.phoneNumber || "Not set" },
        { key: "dateOfBirth", label: "Date of Birth", icon: Calendar, type: "date", value: formatDate(user.dateOfBirth) },
        { key: "gender", label: "Gender", icon: User, type: "select", options: ["male", "female", "other"], value: capitalize(user.gender) },
    ];

    const statsCards = [
        { label: "Reward Points", value: user.points ?? 0, icon: Award, iconColor: "#f59e0b", bg: "bg-amber-50" },
        { label: "Wishlist Items", value: user.wishlist?.length ?? 0, icon: Heart, iconColor: "#f43f5e", bg: "bg-rose-50" },
        { label: "Art Preferences", value: user.artPreferences?.length ?? 0, icon: Palette, iconColor: "#8b5cf6", bg: "bg-violet-50" },
        { label: "Fav Artists", value: user.favoriteArtists?.length ?? 0, icon: Star, iconColor: "#0ea5e9", bg: "bg-sky-50" },
    ];

    const quickLinks = [
        { label: "My Orders", icon: Package, path: "/orders", desc: "Track & manage orders" },
        { label: "Wishlist", icon: Heart, path: "/shop", desc: "Your saved artworks" },
        { label: "Browse Gallery", icon: Palette, path: "/shop", desc: "Discover new art" },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#FAF7F2] to-[#F0EBE1] px-3 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:px-8 lg:pt-32 lg:pb-20 relative z-10">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="max-w-5xl mx-auto"
            >
                {/* ──────────── PROFILE HEADER ──────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="relative mb-6 sm:mb-8"
                >
                    {/* Cover */}
                    <div className="h-32 sm:h-40 lg:h-48 rounded-t-2xl sm:rounded-t-3xl overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#C2A875] via-[#A88C5D] to-[#8B7342]" />
                        <div className="absolute inset-0 opacity-20">
                            <svg width="100%" height="100%">
                                <defs>
                                    <pattern id="dots" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                                        <circle cx="30" cy="30" r="1.5" fill="rgba(255,255,255,0.3)" />
                                        <circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.2)" />
                                        <circle cx="50" cy="50" r="1" fill="rgba(255,255,255,0.2)" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#dots)" />
                            </svg>
                        </div>
                        {/* Role badge */}
                        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
                            <Shield size={14} className="text-white" />
                            <span className="text-white text-xs font-semibold tracking-wide uppercase">{user.role || "Member"}</span>
                        </div>
                    </div>

                    {/* Profile Card */}
                    <div className="bg-white rounded-b-2xl sm:rounded-b-3xl shadow-xl border border-[#EAE4DA] border-t-0 px-5 sm:px-8 pb-5 sm:pb-6">
                        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 sm:-mt-12">
                            {/* Avatar */}
                            <div className="relative shrink-0">
                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#C2A875] to-[#8B7342] flex items-center justify-center text-white text-2xl sm:text-3xl font-serif font-bold border-[3px] border-white shadow-lg ring-2 ring-[#C2A875]/20">
                                    {userInitial}
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-lg border-2 border-white flex items-center justify-center">
                                    <svg width="10" height="10" viewBox="0 0 10 10"><path d="M1.5 5.5L3.5 7.5L8.5 2.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0 sm:pb-0.5">
                                <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#2E2E2E] truncate">
                                    {user.fullName || "User"}
                                </h1>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                                    <span className="text-[#6B6B6B] text-xs sm:text-sm flex items-center gap-1.5">
                                        <Mail size={13} className="text-[#C2A875]" />
                                        {user.email || "No email"}
                                    </span>
                                    <span className="text-[#6B6B6B] text-xs sm:text-sm flex items-center gap-1.5">
                                        <Phone size={13} className="text-[#C2A875]" />
                                        {user.phoneNumber || "No phone"}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5">
                                    <span className="text-[#9B9B9B] text-xs flex items-center gap-1">
                                        <Clock size={12} /> Member since {memberSince}
                                    </span>
                                    <span className="text-[#9B9B9B] text-xs flex items-center gap-1">
                                        <Clock size={12} /> Last login {lastLogin}
                                    </span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 shrink-0 sm:pb-0.5">
                                {!isEditing ? (
                                    <>
                                        <motion.button
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={() => setIsEditing(true)}
                                            className="flex items-center gap-2 px-4 py-2.5 bg-[#C2A875]/10 text-[#C2A875] rounded-xl text-sm font-semibold hover:bg-[#C2A875]/20 transition-all border border-[#C2A875]/20"
                                        >
                                            <Edit3 size={15} /> Edit
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={handleLogout}
                                            className="flex items-center gap-2 px-4 py-2.5 bg-red-50 text-red-500 rounded-xl text-sm font-semibold hover:bg-red-100 transition-all border border-red-100"
                                        >
                                            <LogOut size={15} />
                                        </motion.button>
                                    </>
                                ) : (
                                    <>
                                        <motion.button
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={handleSave}
                                            disabled={isLoading}
                                            className="flex items-center gap-2 px-4 py-2.5 bg-[#C2A875] text-white rounded-xl text-sm font-semibold hover:bg-[#A88C5D] transition-all shadow-md shadow-[#C2A875]/25 disabled:opacity-60"
                                        >
                                            {isLoading ? (
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                <Save size={15} />
                                            )}
                                            Save
                                        </motion.button>
                                        <motion.button
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={handleCancelEdit}
                                            className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all"
                                        >
                                            <X size={15} /> Cancel
                                        </motion.button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* ──────────── STATS ROW ──────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8"
                >
                    {statsCards.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                whileHover={{ y: -2, scale: 1.01 }}
                                className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE4DA] p-4 sm:p-5 shadow-sm hover:shadow-md transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${stat.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                        <Icon size={18} style={{ color: stat.iconColor }} />
                                    </div>
                                    <div>
                                        <p className="text-xl sm:text-2xl font-bold text-[#2E2E2E]">{stat.value}</p>
                                        <p className="text-[10px] sm:text-xs text-[#9B9B9B] font-medium tracking-wide">{stat.label}</p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* ──────────── MAIN CONTENT ──────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

                    {/* LEFT: Tabs + Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.15 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        {/* Tab Switcher */}
                        <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE4DA] p-1.5 shadow-sm flex gap-1">
                            {[
                                { id: "personal", label: "Personal Info", icon: User },
                                { id: "preferences", label: "Art Preferences", icon: Palette },
                            ].map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg sm:rounded-xl text-sm font-medium transition-all ${activeTab === tab.id
                                            ? "bg-[#C2A875] text-white shadow-md shadow-[#C2A875]/20"
                                            : "text-[#6B6B6B] hover:bg-[#FAF7F2] hover:text-[#2E2E2E]"
                                            }`}
                                    >
                                        <Icon size={16} />
                                        <span className="hidden sm:inline">{tab.label}</span>
                                        <span className="sm:hidden text-xs">{tab.id === "personal" ? "Personal" : "Preferences"}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Tab Content */}
                        <AnimatePresence mode="wait">
                            {activeTab === "personal" ? (
                                <motion.div
                                    key="personal"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE4DA] shadow-sm"
                                >
                                    <div className="p-5 sm:p-7">
                                        <h2 className="text-base sm:text-lg font-serif font-bold text-[#2E2E2E] mb-5 sm:mb-6 flex items-center gap-2">
                                            <div className="w-1 h-5 bg-[#C2A875] rounded-full" />
                                            Personal Information
                                        </h2>

                                        <div className="space-y-4">
                                            {personalFields.map((field) => {
                                                const Icon = field.icon;
                                                return (
                                                    <div key={field.key} className="group">
                                                        <label className="block text-[11px] sm:text-xs font-semibold text-[#9B9B9B] uppercase tracking-wider mb-1.5">
                                                            {field.label}
                                                        </label>
                                                        {isEditing ? (
                                                            <div className="relative">
                                                                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C2A875]/60 group-focus-within:text-[#C2A875] transition-colors">
                                                                    <Icon size={17} />
                                                                </div>
                                                                {field.type === "select" ? (
                                                                    <select
                                                                        name={field.key}
                                                                        value={editData[field.key] || ""}
                                                                        onChange={handleEditChange}
                                                                        className="w-full pl-11 pr-4 py-3 text-sm bg-[#FAF7F2] border border-[#EAE4DA] rounded-xl outline-none focus:border-[#C2A875] focus:ring-4 focus:ring-[#C2A875]/10 transition-all text-[#2E2E2E] appearance-none"
                                                                    >
                                                                        <option value="">Select</option>
                                                                        {field.options.map((opt) => (
                                                                            <option key={opt} value={opt}>
                                                                                {opt.charAt(0).toUpperCase() + opt.slice(1)}
                                                                            </option>
                                                                        ))}
                                                                    </select>
                                                                ) : (
                                                                    <input
                                                                        type={field.type}
                                                                        name={field.key}
                                                                        value={editData[field.key] || ""}
                                                                        onChange={handleEditChange}
                                                                        maxLength={field.key === "phoneNumber" ? 10 : undefined}
                                                                        className="w-full pl-11 pr-4 py-3 text-sm bg-[#FAF7F2] border border-[#EAE4DA] rounded-xl outline-none focus:border-[#C2A875] focus:ring-4 focus:ring-[#C2A875]/10 transition-all text-[#2E2E2E]"
                                                                    />
                                                                )}
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center gap-3 py-3 px-4 bg-[#FAF7F2]/60 rounded-xl border border-transparent group-hover:border-[#EAE4DA] transition-all">
                                                                <Icon size={17} className="text-[#C2A875] shrink-0" />
                                                                <span className="text-sm text-[#2E2E2E] font-medium">
                                                                    {field.value}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="preferences"
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE4DA] shadow-sm"
                                >
                                    <div className="p-5 sm:p-7">
                                        <h2 className="text-base sm:text-lg font-serif font-bold text-[#2E2E2E] mb-5 sm:mb-6 flex items-center gap-2">
                                            <div className="w-1 h-5 bg-[#C2A875] rounded-full" />
                                            Art Preferences & Settings
                                        </h2>

                                        {/* Price Range */}
                                        <div className="mb-6">
                                            <label className="block text-[11px] sm:text-xs font-semibold text-[#9B9B9B] uppercase tracking-wider mb-2">
                                                Price Range
                                            </label>
                                            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-[#FAF7F2] to-[#F5F0E8] rounded-xl border border-[#EAE4DA]">
                                                <DollarSign size={18} className="text-[#C2A875]" />
                                                <div className="flex items-center gap-2 text-sm font-medium text-[#2E2E2E]">
                                                    <span className="bg-white px-3 py-1.5 rounded-lg border border-[#EAE4DA] shadow-sm">
                                                        ₹{(user.priceRange?.min ?? 0).toLocaleString("en-IN")}
                                                    </span>
                                                    <span className="text-[#9B9B9B]">—</span>
                                                    <span className="bg-white px-3 py-1.5 rounded-lg border border-[#EAE4DA] shadow-sm">
                                                        ₹{(user.priceRange?.max ?? 0).toLocaleString("en-IN")}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Art Preferences */}
                                        <div className="mb-6">
                                            <label className="block text-[11px] sm:text-xs font-semibold text-[#9B9B9B] uppercase tracking-wider mb-2">
                                                Art Preferences
                                            </label>
                                            {user.artPreferences?.length > 0 ? (
                                                <div className="flex flex-wrap gap-2">
                                                    {user.artPreferences.map((pref, i) => (
                                                        <span key={i} className="px-3 py-1.5 bg-violet-50 text-violet-700 rounded-lg text-sm font-medium border border-violet-100">
                                                            {pref}
                                                        </span>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-3 p-4 bg-[#FAF7F2] rounded-xl border border-dashed border-[#EAE4DA]">
                                                    <Palette size={18} className="text-[#C2A875]/50" />
                                                    <p className="text-sm text-[#9B9B9B]">No art preferences set yet. Explore the gallery!</p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Favorite Artists */}
                                        <div className="mb-6">
                                            <label className="block text-[11px] sm:text-xs font-semibold text-[#9B9B9B] uppercase tracking-wider mb-2">
                                                Favorite Artists
                                            </label>
                                            {user.favoriteArtists?.length > 0 ? (
                                                <div className="flex flex-wrap gap-2">
                                                    {user.favoriteArtists.map((artist, i) => (
                                                        <span key={i} className="px-3 py-1.5 bg-sky-50 text-sky-700 rounded-lg text-sm font-medium border border-sky-100">
                                                            {artist}
                                                        </span>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-3 p-4 bg-[#FAF7F2] rounded-xl border border-dashed border-[#EAE4DA]">
                                                    <Star size={18} className="text-[#C2A875]/50" />
                                                    <p className="text-sm text-[#9B9B9B]">No favorite artists yet. Browse artworks to find artists you love!</p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Wishlist */}
                                        <div>
                                            <label className="block text-[11px] sm:text-xs font-semibold text-[#9B9B9B] uppercase tracking-wider mb-2">
                                                Wishlist
                                            </label>
                                            <div className="flex items-center gap-3 p-4 bg-[#FAF7F2] rounded-xl border border-dashed border-[#EAE4DA]">
                                                <Heart size={18} className="text-[#C2A875]/50" />
                                                <p className="text-sm text-[#9B9B9B]">
                                                    {user.wishlist?.length > 0
                                                        ? `${user.wishlist.length} items in your wishlist`
                                                        : "Your wishlist is empty. Start adding artworks you love!"}
                                                </p>
                                            </div>
                                        </div>

                                        {/* CTA */}
                                        <Link href="/shop">
                                            <motion.div
                                                whileHover={{ scale: 1.01 }}
                                                className="mt-6 p-4 bg-gradient-to-r from-[#C2A875]/10 to-[#C2A875]/5 rounded-xl border border-[#C2A875]/20 flex items-center justify-between cursor-pointer group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-[#C2A875] rounded-xl flex items-center justify-center">
                                                        <Palette size={18} className="text-white" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-semibold text-[#2E2E2E]">Explore the Gallery</p>
                                                        <p className="text-xs text-[#9B9B9B]">Discover artworks tailored for you</p>
                                                    </div>
                                                </div>
                                                <ArrowRight size={18} className="text-[#C2A875] group-hover:translate-x-1 transition-transform" />
                                            </motion.div>
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* RIGHT: Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="space-y-4 sm:space-y-6"
                    >
                        {/* Quick Links */}
                        <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE4DA] shadow-sm p-5 sm:p-6">
                            <h3 className="text-sm sm:text-base font-serif font-bold text-[#2E2E2E] mb-4 flex items-center gap-2">
                                <div className="w-1 h-4 bg-[#C2A875] rounded-full" />
                                Quick Actions
                            </h3>
                            <div className="space-y-2">
                                {quickLinks.map((link) => {
                                    const Icon = link.icon;
                                    return (
                                        <motion.div key={link.label} whileHover={{ x: 3 }}>
                                            <Link
                                                href={link.path}
                                                className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FAF7F2] transition-all group border border-transparent hover:border-[#EAE4DA]"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-xl bg-[#C2A875]/10 flex items-center justify-center group-hover:bg-[#C2A875]/20 transition-colors">
                                                        <Icon size={17} className="text-[#C2A875]" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-[#2E2E2E]">{link.label}</p>
                                                        <p className="text-[10px] text-[#9B9B9B]">{link.desc}</p>
                                                    </div>
                                                </div>
                                                <ChevronRight size={15} className="text-[#C2A875]/40 group-hover:text-[#C2A875] transition-colors" />
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Account Info */}
                        <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE4DA] shadow-sm p-5 sm:p-6">
                            <h3 className="text-sm sm:text-base font-serif font-bold text-[#2E2E2E] mb-4 flex items-center gap-2">
                                <div className="w-1 h-4 bg-[#C2A875] rounded-full" />
                                Account Details
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between py-2 border-b border-[#EAE4DA]/50">
                                    <span className="text-xs text-[#9B9B9B] font-medium">Account ID</span>
                                    <span className="text-xs text-[#2E2E2E] font-mono bg-[#FAF7F2] px-2 py-0.5 rounded">
                                        ...{user._id?.slice(-6) || "N/A"}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between py-2 border-b border-[#EAE4DA]/50">
                                    <span className="text-xs text-[#9B9B9B] font-medium">Role</span>
                                    <span className="text-xs text-[#C2A875] font-semibold uppercase tracking-wide bg-[#C2A875]/10 px-2.5 py-0.5 rounded-full">{user.role || "buyer"}</span>
                                </div>
                                <div className="flex items-center justify-between py-2 border-b border-[#EAE4DA]/50">
                                    <span className="text-xs text-[#9B9B9B] font-medium">Points</span>
                                    <span className="text-xs text-amber-600 font-bold flex items-center gap-1">
                                        <Award size={13} /> {user.points ?? 0}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between py-2">
                                    <span className="text-xs text-[#9B9B9B] font-medium">Last Login</span>
                                    <span className="text-xs text-[#6B6B6B]">{lastLogin}</span>
                                </div>
                            </div>
                        </div>

                        {/* Sign Out */}
                        <div className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE4DA] shadow-sm p-5 sm:p-6">
                            <motion.button
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleLogout}
                                className="w-full flex items-center justify-center gap-2.5 py-3 bg-red-50 text-red-500 rounded-xl font-semibold text-sm hover:bg-red-100 transition-all border border-red-100"
                            >
                                <LogOut size={17} /> Sign Out
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default ProfilePage;
