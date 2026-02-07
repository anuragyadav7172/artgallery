
'use client'
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import TribalBorder from "@/components/TribalBorder/TribalBorder";

const Navbar = () => {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const cartCount = useSelector(state => state.cart.total);

    const handleSearch = (e) => {
        e.preventDefault();
        router.push(`/shop?search=${search}`);
    };

    return (
        <nav className="relative bg-primary shadow-sm z-50">
            <div className="mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-4 transition-all">

                    {/* Branding */}
                    <Link href="/" className="relative text-3xl font-serif font-bold text-text-main flex flex-col leading-none">
                        <span>ART</span>
                        <span className="text-sm font-sans font-normal tracking-widest text-secondary">GALLERY</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-8 text-text-main font-medium font-sans">
                        <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
                        <Link href="/shop" className="hover:text-secondary transition-colors">Gallery</Link>
                        <Link href="/custom-orders" className="hover:text-secondary transition-colors">Custom Orders</Link>
                        <Link href="/about" className="hover:text-secondary transition-colors">About</Link>

                        <form onSubmit={handleSearch} className="hidden xl:flex items-center w-64 text-sm gap-2 bg-white border border-secondary/30 px-4 py-2 rounded-full">
                            <Search size={18} className="text-secondary" />
                            <input
                                className="w-full bg-transparent outline-none placeholder-text-main/50 text-text-main"
                                type="text"
                                placeholder="Search art..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </form>

                        <Link href="/cart" className="relative flex items-center gap-2 text-text-main hover:text-secondary transition-colors">
                            <ShoppingCart size={20} />
                            <span className="hidden lg:inline">Cart</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 text-[10px] text-white bg-secondary w-5 h-5 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        <Link href="/login">
                            <button className="px-6 py-2 bg-secondary hover:bg-secondary/90 transition text-white rounded-full font-medium">
                                Login
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <Link href="/cart" className="relative text-text-main">
                            <ShoppingCart size={24} />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 text-[10px] text-white bg-secondary w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-text-main">
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-primary border-t border-secondary/20 p-4 absolute top-full left-0 w-full shadow-lg flex flex-col gap-4 font-sans text-text-main">
                    <Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link href="/shop" onClick={() => setIsMenuOpen(false)}>Gallery</Link>
                    <Link href="/custom-orders" onClick={() => setIsMenuOpen(false)}>Custom Orders</Link>
                    <Link href="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
                    <form onSubmit={(e) => { handleSearch(e); setIsMenuOpen(false); }} className="flex items-center gap-2 bg-white border border-secondary/30 px-4 py-2 rounded-full">
                        <Search size={18} className="text-secondary" />
                        <input className="w-full bg-transparent outline-none" type="text" placeholder="Search art..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    </form>
                    <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                        <button className="px-6 py-2 bg-secondary text-white rounded-full w-full">Login</button>
                    </Link>
                </div>
            )}
        </nav>
    )
}


export default Navbar