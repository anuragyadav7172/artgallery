'use client'
import Counter from "@/components/Counter/Counter";
import OrderSummary from "@/components/OrderSummary/OrderSummary";
import PageTitle from "@/components/PageTitle/PageTitle";
import { deleteItemFromCart } from "@/store/features/cart/cartSlice";
import { Trash2Icon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Cart() {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';

    const { cartItems } = useSelector(state => state.cart);
    const products = useSelector(state => state.product.list);

    const dispatch = useDispatch();

    const [cartArray, setCartArray] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);

    const createCartArray = () => {
        setTotalPrice(0);
        const cartArray = [];
        for (const [key, value] of Object.entries(cartItems)) {
            const product = products.find(product => product.id === key);
            if (product) {
                cartArray.push({
                    ...product,
                    quantity: value,
                });
                setTotalPrice(prev => prev + product.price * value);
            }
        }
        setCartArray(cartArray);
    }

    const handleDeleteItemFromCart = (productId) => {
        dispatch(deleteItemFromCart({ productId }))
    }

    useEffect(() => {
        if (products.length > 0) {
            createCartArray();
        }
    }, [cartItems, products]);

    return cartArray.length > 0 ? (
        <div className="min-h-screen mx-6 text-text-main pb-20">

            <div className="max-w-7xl mx-auto">
                {/* Title */}
                <PageTitle heading="My Cart" text="items in your collection" linkText="Continue Shopping" path="/shop" />

                <div className="flex items-start justify-between gap-8 max-lg:flex-col mt-8">

                    <div className="w-full max-w-4xl overflow-x-auto">
                        <table className="w-full text-text-secondary table-auto border-collapse">
                            <thead>
                                <tr className="border-b border-border-light text-left text-xs font-bold uppercase tracking-wider text-text-main/60">
                                    <th className="pb-4 pl-2 font-sans">Product</th>
                                    <th className="pb-4 text-center font-sans">Quantity</th>
                                    <th className="pb-4 text-center font-sans">Price</th>
                                    <th className="pb-4 text-center max-md:hidden font-sans">Remove</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-light">
                                {
                                    cartArray.map((item, index) => (
                                        <tr key={index} className="group">
                                            <td className="py-6 pl-2">
                                                <div className="flex gap-4 items-center">
                                                    <div className="flex items-center justify-center bg-bg-alt border border-border-light size-20 rounded-lg shrink-0 overflow-hidden">
                                                        <Image src={item.images[0]} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.name} width={80} height={80} />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-serif font-bold text-text-main text-lg leading-tight mb-1">{item.name}</h3>
                                                        <p className="text-xs text-secondary font-medium uppercase tracking-wide mb-1">{item.category}</p>
                                                        <p className="text-text-main font-bold font-serif md:hidden">{currency}{item.price}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-6 text-center align-middle">
                                                <div className="inline-flex justify-center">
                                                    <Counter productId={item.id} />
                                                </div>
                                            </td>
                                            <td className="py-6 text-center align-middle font-bold text-text-main font-serif">
                                                {currency}{(item.price * item.quantity).toLocaleString()}
                                            </td>
                                            <td className="py-6 text-center align-middle max-md:hidden">
                                                <button onClick={() => handleDeleteItemFromCart(item.id)} className="text-text-secondary hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-all" title="Remove Item">
                                                    <Trash2Icon size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>

                        {/* Mobile Remove Button (visible only on small screens) */}
                        <div className="md:hidden flex flex-col gap-4 mt-4">
                            {cartArray.map(item => (
                                <div key={item.id} className="flex justify-end border-b border-border-light pb-2">
                                    <button onClick={() => handleDeleteItemFromCart(item.id)} className="flex items-center gap-2 text-xs text-red-500 font-medium">
                                        <Trash2Icon size={14} /> Remove {item.name}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <OrderSummary totalPrice={totalPrice} items={cartArray} />
                </div>
            </div>
        </div>
    ) : (
        <div className="min-h-[60vh] mx-6 flex flex-col items-center justify-center text-center">
            <div className="bg-bg-alt p-8 rounded-full mb-6">
                <p className="text-6xl">🛒</p>
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-main mb-4">Your cart is empty</h1>
            <p className="text-text-secondary mb-8 max-w-md">Looks like you haven't added any art pieces to your collection yet.</p>
            <a href="/shop" className="px-8 py-3 bg-secondary text-white rounded-full font-bold hover:bg-accent transition-all shadow-lg hover:shadow-xl">
                Start Exploring
            </a>
        </div>
    )
}