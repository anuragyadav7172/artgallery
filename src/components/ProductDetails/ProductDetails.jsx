'use client'

import { addToCart } from "@/store/features/cart/cartSlice";
import { StarIcon, TagIcon, EarthIcon, CreditCardIcon, UserIcon, Ruler, Hammer } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Rating from "@/components/Rating/Rating";
import Image from "next/image";
import Counter from "@/components/Counter/Counter";
import { useDispatch, useSelector } from "react-redux";
import TribalBorder from "@/components/TribalBorder/TribalBorder";
import toast from "react-hot-toast";

const ProductDetails = ({ product }) => {

    const productId = product.id;
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';

    const cart = useSelector(state => state.cart.cartItems);
    const dispatch = useDispatch();

    const router = useRouter()

    const [mainImage, setMainImage] = useState(product.images[0]);

    const addToCartHandler = () => {
        dispatch(addToCart({ productId }))
        toast.success("Added to cart")
    }

    const averageRating = product.rating.reduce((acc, item) => acc + item.rating, 0) / product.rating.length;

    return (
        <div className="flex max-lg:flex-col gap-12 bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-secondary/10 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

            <div className="flex max-sm:flex-col-reverse gap-3 flex-1">
                <div className="flex sm:flex-col gap-3">
                    {product.images.map((image, index) => (
                        <div key={index} onClick={() => setMainImage(product.images[index])} className="bg-secondary/5 border border-secondary/10 flex items-center justify-center size-24 rounded-lg group cursor-pointer hover:border-secondary/50 transition">
                            <Image src={image} className="group-hover:scale-105 transition object-cover rounded-md" alt="" width={60} height={60} />
                        </div>
                    ))}
                </div>
                <div className="flex justify-center items-center w-full bg-secondary/5 rounded-2xl border border-secondary/10 relative overflow-hidden">
                    <Image src={mainImage} alt={product.name} width={500} height={500} className="object-cover w-full h-full" />
                </div>
            </div>

            <div className="flex-1 space-y-6">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-text-main">{product.name}</h1>
                    <div className='flex items-center mt-2 gap-2'>
                        <div className="flex">
                            {Array(5).fill('').map((_, index) => (
                                <StarIcon key={index} size={16} className='mt-0.5' fill={averageRating >= index + 1 ? "#C2A875" : "#EAE4DA"} stroke={averageRating >= index + 1 ? "#C2A875" : "#9A948C"} />
                            ))}
                        </div>
                        <p className="text-sm text-text-main/60 font-medium font-sans">({product.rating.length} Reviews)</p>
                    </div>
                </div>

                <div className="flex items-baseline gap-3">
                    <p className="text-3xl font-bold text-secondary font-serif"> {currency}{product.price.toLocaleString('en-IN')} </p>
                    {product.mrp > product.price && (
                        <p className="text-xl text-text-main/40 line-through font-serif">{currency}{product.mrp.toLocaleString('en-IN')}</p>
                    )}
                    {product.mrp > product.price && (
                        <span className="text-xs font-bold bg-accent/20 text-accent px-2 py-1 rounded-full">
                            Save {((product.mrp - product.price) / product.mrp * 100).toFixed(0)}%
                        </span>
                    )}
                </div>

                {/* Art Details */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-secondary/20">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-secondary/10 rounded-full text-secondary">
                            <Ruler size={20} />
                        </div>
                        <div>
                            <p className="text-xs text-text-main/50 uppercase tracking-wide font-bold">Dimensions</p>
                            <p className="text-text-main font-medium">{product.dimensions || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-secondary/10 rounded-full text-secondary">
                            <Hammer size={20} />
                        </div>
                        <div>
                            <p className="text-xs text-text-main/50 uppercase tracking-wide font-bold">Material</p>
                            <p className="text-text-main font-medium">{product.materials || 'N/A'}</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-end gap-5 pt-4">
                    {
                        cart[productId] && (
                            <div className="flex flex-col gap-2">
                                <p className="text-sm text-text-main font-semibold">Quantity</p>
                                <Counter productId={productId} />
                            </div>
                        )
                    }
                    <button onClick={() => !cart[productId] ? addToCartHandler() : router.push('/cart')} className="flex-1 bg-secondary text-white px-10 py-4 text-base font-bold rounded-full hover:bg-secondary/90 hover:shadow-lg active:scale-95 transition">
                        {!cart[productId] ? 'Add to Collection' : 'View Cart'}
                    </button>
                </div>

                <div className="flex flex-col gap-3 text-sm text-text-main/60 pt-4 font-sans">
                    <p className="flex gap-3 items-center"> <EarthIcon size={16} className="text-secondary" /> Authentic Tribal Origin </p>
                    <p className="flex gap-3 items-center"> <CreditCardIcon size={16} className="text-secondary" /> Secure Payment & Global Shipping </p>
                    <p className="flex gap-3 items-center"> <UserIcon size={16} className="text-secondary" /> Support Local Artisans </p>
                </div>
            </div>
            <TribalBorder position="left" className="absolute left-0 top-0 h-full w-1 opacity-50 hidden lg:block" />
        </div>
    )
}

export default ProductDetails