import { PlusIcon, SquarePenIcon, XIcon } from 'lucide-react';
import React, { useState } from 'react'
import AddressModal from '@/components/AddressModal/AddressModal';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const OrderSummary = ({ totalPrice, items }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';

    const router = useRouter();

    const addressList = useSelector(state => state.address.list);

    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [couponCodeInput, setCouponCodeInput] = useState('');
    const [coupon, setCoupon] = useState('');

    const handleCouponCode = async (event) => {
        event.preventDefault();

    }

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        router.push('/orders')
    }

    return (
        <div className='w-full max-w-lg lg:max-w-[340px] bg-white border border-border-light text-text-secondary text-sm rounded-xl p-7 shadow-sm'>
            <h2 className='text-xl font-bold font-serif text-text-main mb-6'>Payment Summary</h2>

            <p className='text-text-main/60 text-xs mb-3 font-semibold uppercase tracking-wider'>Payment Method</p>
            <div className='flex gap-2 items-center mb-2'>
                <input type="radio" id="COD" onChange={() => setPaymentMethod('COD')} checked={paymentMethod === 'COD'} className='accent-secondary w-4 h-4' />
                <label htmlFor="COD" className='cursor-pointer text-text-main font-medium'>Cash on Delivery</label>
            </div>
            <div className='flex gap-2 items-center'>
                <input type="radio" id="STRIPE" name='payment' onChange={() => setPaymentMethod('STRIPE')} checked={paymentMethod === 'STRIPE'} className='accent-secondary w-4 h-4' />
                <label htmlFor="STRIPE" className='cursor-pointer text-text-main font-medium'>Stripe Payment</label>
            </div>

            <div className='my-6 py-6 border-y border-border-light'>
                <p className='text-text-main/60 text-xs mb-3 font-semibold uppercase tracking-wider'>Shipping Address</p>
                {
                    selectedAddress ? (
                        <div className='flex gap-2 items-start justify-between bg-bg-alt p-3 rounded-lg border border-border-light'>
                            <p className="text-text-main">{selectedAddress.name}, {selectedAddress.city}, {selectedAddress.state}, {selectedAddress.zip}</p>
                            <SquarePenIcon onClick={() => setSelectedAddress(null)} className='cursor-pointer text-secondary hover:text-accent shrink-0' size={18} />
                        </div>
                    ) : (
                        <div>
                            {
                                addressList.length > 0 && (
                                    <select className='border border-border-light focus:border-secondary p-2.5 w-full mb-3 outline-none rounded-lg bg-white text-text-main' onChange={(e) => setSelectedAddress(addressList[e.target.value])} >
                                        <option value="">Select Address</option>
                                        {
                                            addressList.map((address, index) => (
                                                <option key={index} value={index}>{address.name}, {address.city}, {address.state}, {address.zip}</option>
                                            ))
                                        }
                                    </select>
                                )
                            }
                            <button className='flex items-center gap-1 text-secondary hover:text-accent font-medium transition-colors' onClick={() => setShowAddressModal(true)} >
                                <PlusIcon size={18} /> Add New Address
                            </button>
                        </div>
                    )
                }
            </div>

            <div className='pb-6 border-b border-border-light'>
                <div className='flex justify-between mb-2'>
                    <div className='flex flex-col gap-2 text-text-secondary'>
                        <p>Subtotal:</p>
                        <p>Shipping:</p>
                        {coupon && <p className="text-secondary font-medium">Coupon:</p>}
                    </div>
                    <div className='flex flex-col gap-2 font-medium text-right text-text-main'>
                        <p>{currency}{totalPrice.toLocaleString()}</p>
                        <p className="text-green-600">Free</p>
                        {coupon && <p className="text-secondary">{`-${currency}${(coupon.discount / 100 * totalPrice).toFixed(2)}`}</p>}
                    </div>
                </div>
                {
                    !coupon ? (
                        <form onSubmit={e => toast.promise(handleCouponCode(e), { loading: 'Checking Coupon...' })} className='flex gap-2 mt-4'>
                            <input onChange={(e) => setCouponCodeInput(e.target.value)} value={couponCodeInput} type="text" placeholder='Coupon Code' className='border border-border-light focus:border-secondary p-2 rounded-lg w-full outline-none text-text-main placeholder-text-main/40' />
                            <button className='bg-text-main text-white px-4 rounded-lg hover:bg-black transition-colors'>Apply</button>
                        </form>
                    ) : (
                        <div className='w-full flex items-center justify-between bg-bg-alt p-2 rounded-lg text-sm mt-3 border border-border-light'>
                            <div>
                                <p className='font-bold text-secondary'>{coupon.code.toUpperCase()}</p>
                                <p className="text-xs text-text-secondary">{coupon.description}</p>
                            </div>
                            <XIcon size={18} onClick={() => setCoupon('')} className='text-text-secondary hover:text-red-500 transition cursor-pointer' />
                        </div>
                    )
                }
            </div>

            <div className='flex justify-between py-6 items-end'>
                <p className="text-text-main font-bold text-lg font-serif">Total:</p>
                <p className='font-bold text-2xl font-serif text-secondary'>{currency}{coupon ? (totalPrice - (coupon.discount / 100 * totalPrice)).toFixed(2) : totalPrice.toLocaleString()}</p>
            </div>

            <button onClick={e => toast.promise(handlePlaceOrder(e), { loading: 'placing Order...' })} className='w-full bg-secondary text-text-main py-3.5 rounded-full font-bold hover:bg-accent active:scale-95 transition-all shadow-lg hover:shadow-xl'>
                Place Order
            </button>

            {showAddressModal && <AddressModal setShowAddressModal={setShowAddressModal} />}

        </div>
    )
}

export default OrderSummary