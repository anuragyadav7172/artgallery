'use client'
import Image from "next/image";
import { DotIcon } from "lucide-react";
import { useSelector } from "react-redux";
import Rating from "@/components/Rating/Rating";
import { useState } from "react";
import RatingModal from "@/components/RatingModal/RatingModal";

const OrderItem = ({ order }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';
    const [ratingModal, setRatingModal] = useState(null);

    const { ratings } = useSelector(state => state.rating);

    return (
        <>
            <tr className="text-sm group hover:bg-bg-alt/30 transition-colors">
                <td className="text-left pb-6 pl-4 align-top">
                    <div className="flex flex-col gap-6">
                        {order.orderItems.map((item, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <div className="w-20 aspect-square bg-bg-alt border border-border-light flex items-center justify-center rounded-lg overflow-hidden shrink-0">
                                    <Image
                                        className="h-full w-full object-cover"
                                        src={item.product.images[0]}
                                        alt="product_img"
                                        width={80}
                                        height={80}
                                    />
                                </div>
                                <div className="flex flex-col justify-center text-sm pt-1">
                                    <p className="font-serif font-bold text-text-main text-base mb-1">{item.product.name}</p>
                                    <p className="text-text-secondary mb-1">
                                        <span className="font-bold text-text-main">{currency}{item.price}</span>
                                        <span className="mx-2 text-border-light">|</span>
                                        Qty: {item.quantity}
                                    </p>
                                    <p className="text-xs text-text-secondary/60 mb-2">{new Date(order.createdAt).toDateString()}</p>

                                    <div>
                                        {ratings.find(rating => order.id === rating.orderId && item.product.id === rating.productId)
                                            ? <Rating value={ratings.find(rating => order.id === rating.orderId && item.product.id === rating.productId).rating} />
                                            : <button
                                                onClick={() => setRatingModal({ orderId: order.id, productId: item.product.id })}
                                                className={`text-xs font-semibold px-3 py-1 rounded-full border border-secondary text-secondary hover:bg-secondary hover:text-text-main transition-all ${order.status !== "DELIVERED" && 'hidden'}`}
                                            >
                                                Rate Product
                                            </button>
                                        }
                                    </div>
                                    {ratingModal && <RatingModal ratingModal={ratingModal} setRatingModal={setRatingModal} />}
                                </div>
                            </div>
                        ))}
                    </div>
                </td>

                <td className="text-center pb-6 align-top pt-4 font-bold text-text-main font-serif max-md:hidden">
                    {currency}{order.total}
                </td>

                <td className="text-left pb-6 align-top pt-4 max-md:hidden">
                    <div className="text-text-secondary text-sm leading-relaxed">
                        <p className="font-bold text-text-main mb-1">{order.address.name}</p>
                        <p>{order.address.street}, {order.address.city}</p>
                        <p>{order.address.state}, {order.address.zip}</p>
                        <p>{order.address.country}</p>
                        <p className="mt-1 text-xs">{order.address.phone}</p>
                    </div>
                </td>

                <td className="text-left pb-6 align-top pt-4 text-sm max-md:hidden">
                    <div
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${order.status === 'confirmed' || order.status === 'PROCESSING'
                            ? 'text-secondary bg-secondary/10 border border-secondary/20'
                            : order.status === 'delivered' || order.status === 'DELIVERED'
                                ? 'text-green-600 bg-green-50 border border-green-200'
                                : 'text-text-secondary bg-gray-100 border border-gray-200'
                            }`}
                    >
                        <DotIcon size={12} className={
                            order.status === 'delivered' || order.status === 'DELIVERED' ? 'text-green-500' : 'text-secondary'
                        } />
                        {order.status.split('_').join(' ').toLowerCase()}
                    </div>
                </td>
            </tr>

            {/* Mobile View Row */}
            <tr className="md:hidden border-b border-border-light/50">
                <td colSpan={4} className="pb-8 px-4">
                    <div className="bg-bg-alt p-4 rounded-lg space-y-3">
                        <div className="flex justify-between items-start border-b border-border-light pb-3">
                            <div>
                                <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Total</p>
                                <p className="font-serif font-bold text-text-main text-lg">{currency}{order.total}</p>
                            </div>
                            <div
                                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${order.status === 'confirmed' || order.status === 'PROCESSING'
                                    ? 'text-secondary bg-white border border-secondary/20'
                                    : order.status === 'delivered' || order.status === 'DELIVERED'
                                        ? 'text-green-600 bg-white border border-green-200'
                                        : 'text-text-secondary bg-white border border-gray-200'
                                    }`}
                            >
                                <DotIcon size={10} />
                                {order.status.split('_').join(' ').toLowerCase()}
                            </div>
                        </div>

                        <div>
                            <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Shipping To</p>
                            <p className="font-bold text-text-main text-sm">{order.address.name}</p>
                            <p className="text-text-secondary text-sm">{order.address.street}, {order.address.city}, {order.address.zip}</p>
                        </div>
                    </div>
                </td>
            </tr>
        </>
    )
}

export default OrderItem