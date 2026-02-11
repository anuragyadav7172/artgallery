'use client'
import { Suspense, useState, useEffect } from "react"
import ProductCard from "@/components/ProductCard/ProductCard"
import { MoveLeftIcon } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useSelector } from "react-redux"
import { motion, AnimatePresence } from "framer-motion"
import { categories } from "@/assets/assets"

function ShopContent() {
    const searchParams = useSearchParams()
    const search = searchParams.get('search')
    const categoryParam = searchParams.get('category')
    const router = useRouter()

    // Local state for interactive filtering
    const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All');

    const products = useSelector(state => state.product.list)

    // Sync state with URL param if it changes
    useEffect(() => {
        if (categoryParam) {
            setSelectedCategory(categoryParam);
        } else {
            setSelectedCategory('All');
        }
    }, [categoryParam]);

    // Handle category sorting/ordering
    let displayedProducts = [...products];

    if (selectedCategory !== 'All') {
        displayedProducts.sort((a, b) => {
            if (a.category === selectedCategory && b.category !== selectedCategory) return -1;
            if (a.category !== selectedCategory && b.category === selectedCategory) return 1;
            return 0;
        });
    }

    if (search) {
        displayedProducts = displayedProducts.filter(product =>
            product.name.toLowerCase().includes(search.toLowerCase())
        );
    }

    const handleCategoryClick = (cat) => {
        setSelectedCategory(cat);
        // Optional: Update URL without full reload if desired, or just keep filtering local
        // router.push(`/shop?category=${cat}`, { scroll: false });
    };

    return (
        <div className="min-h-[70vh] mx-6 pt-16">
            <div className=" max-w-7xl mx-auto">
                <h1 onClick={() => router.push('/shop')} className="text-3xl font-serif text-text-main my-8 flex items-center gap-2 cursor-pointer">
                    {search && <MoveLeftIcon size={24} />}
                    <span className="text-secondary font-bold">Tribal Art Gallery</span>
                </h1>

                {/* Category Filter Tabs */}
                <div className="flex flex-wrap gap-2 mb-8 items-center justify-center md:justify-start">
                    <button
                        onClick={() => handleCategoryClick('All')}
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${selectedCategory === 'All' ? 'bg-secondary text-white border-secondary' : 'bg-transparent text-text-main border-secondary/20 hover:border-secondary'}`}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => handleCategoryClick(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${selectedCategory === cat ? 'bg-secondary text-white border-secondary' : 'bg-transparent text-text-main border-secondary/20 hover:border-secondary'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Animated Grid */}
                <motion.div layout className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 xl:gap-8 mx-auto mb-32">
                    <AnimatePresence>
                        {displayedProducts.map((product) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                key={product.id}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    )
}


export default function Shop() {
    return (
        <Suspense fallback={<div>Loading shop...</div>}>
            <ShopContent />
        </Suspense>
    );
}