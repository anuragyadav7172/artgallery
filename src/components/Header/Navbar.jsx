
'use client'
import { Search, ShoppingCart, Menu, X, User, LogOut, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { initializeAuth, logout } from "@/store/features/auth/authSlice";
import { toast } from "react-toastify";

const Navbar = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const [search, setSearch] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);
    const cartCount = useSelector(state => state.cart.total);
    const { user, isAuthenticated } = useSelector(state => state.auth);

    // Initialize auth from localStorage
    useEffect(() => {
        dispatch(initializeAuth());
    }, [dispatch]);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close profile dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) {
            router.push(`/shop?search=${search}`);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("microfinancetoken");
        localStorage.removeItem("userData");
        dispatch(logout());
        setIsProfileOpen(false);
        setIsMenuOpen(false);
        toast.success("Logged out successfully");
        router.push("/login");
    };

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Gallery", path: "/shop" },
        { name: "Custom Orders", path: "/custom-orders" },
        { name: "About", path: "/about" },
    ];

    const userInitial = user?.fullName?.charAt(0)?.toUpperCase() || "U";

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#FAF7F2]/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}
        >
            <div className="mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto">

                    {/* Branding */}
                    <Link href="/" className="relative group">
                        <div className="flex flex-col leading-none">
                            <span className={`text-3xl font-serif font-bold transition-colors ${isScrolled ? 'text-[#2E2E2E]' : 'text-[#2E2E2E]'}`}>
                                ART
                            </span>
                            <span className="text-xs font-sans font-medium tracking-[0.2em] text-[#C2A875]">
                                GALLERY
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center gap-6 text-sm font-medium tracking-wide">
                            {navLinks.map((link) => (
                                <Link key={link.name} href={link.path} className="relative group p-1">
                                    <span className="text-[#2E2E2E]/80 group-hover:text-[#C2A875] transition-colors duration-300">
                                        {link.name}
                                    </span>
                                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C2A875] transition-all duration-300 group-hover:w-full"></span>
                                </Link>
                            ))}
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Search Bar */}
                            <form
                                onSubmit={handleSearch}
                                className={`hidden xl:flex items-center w-56 text-sm gap-2 border px-3 py-1.5 rounded-full transition-all duration-300 ${isScrolled ? 'bg-white border-[#EAE4DA] focus-within:border-[#C2A875]' : 'bg-white/50 border-[#EAE4DA] focus-within:border-[#C2A875]'}`}
                            >
                                <Search size={16} className="text-[#C2A875]" />
                                <input
                                    className="w-full bg-transparent outline-none placeholder-[#2E2E2E]/40 text-[#2E2E2E]"
                                    type="text"
                                    placeholder="Search..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </form>

                            {/* Icons */}
                            <div className="flex items-center gap-3 text-[#2E2E2E]">
                                <Link href="/cart" className="relative p-2 hover:bg-[#C2A875]/10 rounded-full transition-colors">
                                    <ShoppingCart size={20} />
                                    {cartCount > 0 && (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute top-0 right-0 text-[9px] font-bold text-white bg-[#C2A875] w-4 h-4 flex items-center justify-center rounded-full shadow-sm"
                                        >
                                            {cartCount}
                                        </motion.span>
                                    )}
                                </Link>

                                {/* Auth: Profile Dropdown or Login */}
                                {isAuthenticated ? (
                                    <div className="relative" ref={profileRef}>
                                        <button
                                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                                            className="flex items-center gap-1.5 p-1 hover:bg-[#C2A875]/10 rounded-full transition-colors"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C2A875] to-[#A88C5D] flex items-center justify-center text-white text-sm font-bold shadow-sm">
                                                {userInitial}
                                            </div>
                                            <ChevronDown size={14} className={`text-[#2E2E2E]/60 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        <AnimatePresence>
                                            {isProfileOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#EAE4DA] overflow-hidden z-50"
                                                >
                                                    {/* User Info */}
                                                    <div className="px-4 py-3.5 border-b border-[#EAE4DA] bg-gradient-to-r from-[#FAF7F2] to-white">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C2A875] to-[#A88C5D] flex items-center justify-center text-white font-bold font-serif shadow-sm">
                                                                {userInitial}
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-sm font-semibold text-[#2E2E2E] truncate">{user?.fullName || "User"}</p>
                                                                <p className="text-xs text-[#6B6B6B] truncate">{user?.email || user?.phoneNumber || ""}</p>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Menu Items */}
                                                    <div className="py-2">
                                                        <Link
                                                            href="/profile"
                                                            onClick={() => setIsProfileOpen(false)}
                                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#2E2E2E] hover:bg-[#FAF7F2] transition-colors"
                                                        >
                                                            <User size={16} className="text-[#C2A875]" />
                                                            My Profile
                                                        </Link>
                                                        <Link
                                                            href="/orders"
                                                            onClick={() => setIsProfileOpen(false)}
                                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#2E2E2E] hover:bg-[#FAF7F2] transition-colors"
                                                        >
                                                            <ShoppingCart size={16} className="text-[#C2A875]" />
                                                            My Orders
                                                        </Link>
                                                    </div>

                                                    {/* Logout */}
                                                    <div className="border-t border-[#EAE4DA] py-2">
                                                        <button
                                                            onClick={handleLogout}
                                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                                        >
                                                            <LogOut size={16} />
                                                            Sign Out
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <Link href="/login" className="p-2 hover:bg-[#C2A875]/10 rounded-full transition-colors">
                                        <User size={20} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <Link href="/cart" className="relative p-2 text-[#2E2E2E]">
                            <ShoppingCart size={22} />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 text-[9px] font-bold text-white bg-[#C2A875] w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 text-[#2E2E2E] hover:bg-[#C2A875]/10 rounded-full transition-colors"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#FAF7F2] border-t border-[#EAE4DA] overflow-hidden"
                    >
                        <div className="px-6 py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-lg font-medium text-[#2E2E2E] hover:text-[#C2A875] transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <form onSubmit={(e) => { handleSearch(e); setIsMenuOpen(false); }} className="flex items-center gap-2 bg-white border border-[#EAE4DA] px-4 py-3 rounded-xl mt-2">
                                <Search size={18} className="text-[#C2A875]" />
                                <input
                                    className="w-full bg-transparent outline-none text-[#2E2E2E]"
                                    type="text"
                                    placeholder="Search art..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </form>

                            {/* Mobile Auth Section */}
                            {isAuthenticated ? (
                                <div className="mt-2 space-y-2">
                                    {/* User Info Card */}
                                    <div className="flex items-center gap-3 bg-white border border-[#EAE4DA] p-3 rounded-xl">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C2A875] to-[#A88C5D] flex items-center justify-center text-white font-bold font-serif shadow-sm">
                                            {userInitial}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-[#2E2E2E] truncate">{user?.fullName || "User"}</p>
                                            <p className="text-xs text-[#6B6B6B] truncate">{user?.email || user?.phoneNumber || ""}</p>
                                        </div>
                                    </div>

                                    <Link
                                        href="/profile"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center gap-3 bg-white border border-[#EAE4DA] p-3 rounded-xl hover:bg-[#FAF7F2] transition-colors"
                                    >
                                        <User size={18} className="text-[#C2A875]" />
                                        <span className="text-sm font-medium text-[#2E2E2E]">My Profile</span>
                                    </Link>

                                    <Link
                                        href="/orders"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center gap-3 bg-white border border-[#EAE4DA] p-3 rounded-xl hover:bg-[#FAF7F2] transition-colors"
                                    >
                                        <ShoppingCart size={18} className="text-[#C2A875]" />
                                        <span className="text-sm font-medium text-[#2E2E2E]">My Orders</span>
                                    </Link>

                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors border border-red-100"
                                    >
                                        <LogOut size={18} /> Sign Out
                                    </button>
                                </div>
                            ) : (
                                <Link href="/login" onClick={() => setIsMenuOpen(false)} className="mt-2">
                                    <button className="w-full py-3 bg-[#2E2E2E] text-[#FAF7F2] rounded-xl font-medium hover:bg-[#2E2E2E]/90 transition-colors">
                                        Login / Sign Up
                                    </button>
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;