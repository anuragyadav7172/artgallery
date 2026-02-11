
'use client'
import { Search, ShoppingCart, Menu, X, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const cartCount = useSelector(state => state.cart.total);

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

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) {
            router.push(`/shop?search=${search}`);
        }
    };

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Gallery", path: "/shop" },
        { name: "Custom Orders", path: "/custom-orders" },
        { name: "About", path: "/about" },
    ];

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

                                <Link href="/login" className="p-2 hover:bg-[#C2A875]/10 rounded-full transition-colors">
                                    <User size={20} />
                                </Link>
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

                            <Link href="/login" onClick={() => setIsMenuOpen(false)} className="mt-2">
                                <button className="w-full py-3 bg-[#2E2E2E] text-[#FAF7F2] rounded-xl font-medium hover:bg-[#2E2E2E]/90 transition-colors">
                                    Login / Sign Up
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;