'use client'
import PageTitle from "@/components/PageTitle/PageTitle"
import { useEffect, useState } from "react";
import OrderItem from "@/components/OrderItem/OrderItem";
import { orderDummyData } from "@/assets/assets";

export default function Orders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        setOrders(orderDummyData)
    }, []);

    return (
        <div className="min-h-[70vh] mx-6 pb-20">
            {orders.length > 0 ? (
                (
                    <div className="my-10 max-w-7xl mx-auto">
                        <PageTitle heading="My Orders" text={`Showing total ${orders.length} orders`} linkText={'Continue Shopping'} path="/shop" />

                        <div className="overflow-x-auto">
                            <table className="w-full max-w-7xl text-text-secondary table-auto border-separate border-spacing-y-8">
                                <thead>
                                    <tr className="max-sm:text-sm text-text-main/60 font-bold uppercase tracking-wider text-xs max-md:hidden">
                                        <th className="text-left pb-4 pl-4 font-sans">Product Details</th>
                                        <th className="text-center pb-4 font-sans">Total Price</th>
                                        <th className="text-left pb-4 font-sans">Shipping Address</th>
                                        <th className="text-left pb-4 font-sans">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="space-y-6">
                                    {orders.map((order) => (
                                        <OrderItem order={order} key={order.id} />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )
            ) : (
                <div className="min-h-[60vh] mx-6 flex flex-col items-center justify-center text-center">
                    <div className="bg-bg-alt p-8 rounded-full mb-6">
                        <p className="text-6xl">📦</p>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-main mb-4">No orders found</h1>
                    <p className="text-text-secondary mb-8 max-w-md">You haven't placed any orders yet.</p>
                    <a href="/shop" className="px-8 py-3 bg-secondary text-white rounded-full font-bold hover:bg-accent transition-all shadow-lg hover:shadow-xl">
                        Start Shopping
                    </a>
                </div>
            )}
        </div>
    )
}