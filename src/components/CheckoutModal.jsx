import React, { useState } from 'react'

const CheckoutModal = ({
  isOpen,
  onClose,
  cartItems,
  cartSummary,
  user,
  onOrderSuccess,
  onViewOrders
}) => {
  const [step, setStep] = useState('checkout') // 'checkout' | 'success'
  const [createdOrder, setCreatedOrder] = useState(null)

  // Form details
  const [address, setAddress] = useState({
    name: user?.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : 'Abhishek Chaudhary',
    phone: user?.rawPhone || '9653068784',
    flat: 'Flat 402, Green Valley Apartments',
    area: 'Vasant Kunj Sector C',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110070',
  })

  const [paymentMethod, setPaymentMethod] = useState('UPI') // 'UPI' | 'COD' | 'Card'
  const [upiApp, setUpiApp] = useState('GPay')

  if (!isOpen) return null

  const handlePlaceOrder = (e) => {
    e.preventDefault()

    const orderId = `KV-${Math.floor(10000 + Math.random() * 90000)}`
    const now = new Date()
    const dateStr = now.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })

    const newOrder = {
      id: orderId,
      customer: address.name,
      phone: `+91 ${address.phone}`,
      deliveryAddress: `${address.flat}, ${address.area}, ${address.city}, ${address.state} - ${address.pincode}`,
      items: cartItems.map((item) => `${item.name} (${item.variant || 'Standard'}) x ${item.quantity}`).join(', '),
      itemsList: cartItems,
      amount: cartSummary?.finalTotal || 549,
      subtotal: cartSummary?.subtotal || 549,
      discount: cartSummary?.discountAmount || 0,
      payment: paymentMethod === 'UPI' ? `UPI (${upiApp})` : paymentMethod === 'COD' ? 'Cash on Delivery' : 'Debit/Credit Card',
      status: 'Processing',
      date: dateStr
    }

    setCreatedOrder(newOrder)
    setStep('success')

    if (onOrderSuccess) {
      onOrderSuccess(newOrder)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={step === 'checkout' ? onClose : undefined} />

      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-stone-200 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-[#fbfaf6]">
          <div className="flex items-center gap-2 select-none">
            <span className="font-serif font-bold text-lg text-[#0c382b]">
              KRIPALAMVEDA
            </span>
            <span className="text-stone-300">|</span>
            <span className="text-xs font-semibold text-stone-600">
              {step === 'checkout' ? 'Secure Checkout' : 'Order Placed!'}
            </span>
          </div>

          {step === 'checkout' && (
            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center text-xs font-bold cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto">
          {step === 'checkout' ? (
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              
              {/* 1. Shipping Address */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-5 h-5 rounded-full bg-[#0c382b] text-white flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <h3 className="font-bold text-sm text-stone-900">
                    Delivery Address
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-stone-600 mb-1 font-medium">Full Name</label>
                    <input
                      type="text"
                      required
                      value={address.name}
                      onChange={(e) => setAddress({ ...address, name: e.target.value })}
                      className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0c382b]"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 mb-1 font-medium">Mobile Number</label>
                    <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden">
                      <span className="bg-stone-100 text-stone-600 px-2.5 py-2.5 text-xs font-medium border-r border-stone-300">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={address.phone}
                        onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                        className="w-full p-2.5 outline-none focus:border-[#0c382b]"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-stone-600 mb-1 font-medium">House / Flat / Building</label>
                    <input
                      type="text"
                      required
                      value={address.flat}
                      onChange={(e) => setAddress({ ...address, flat: e.target.value })}
                      className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0c382b]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-stone-600 mb-1 font-medium">Area / Colony / Street</label>
                    <input
                      type="text"
                      required
                      value={address.area}
                      onChange={(e) => setAddress({ ...address, area: e.target.value })}
                      className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0c382b]"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 mb-1 font-medium">City</label>
                    <input
                      type="text"
                      required
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0c382b]"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 mb-1 font-medium">Pincode</label>
                    <input
                      type="text"
                      required
                      value={address.pincode}
                      onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                      className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0c382b]"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Payment Method */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-5 h-5 rounded-full bg-[#0c382b] text-white flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  <h3 className="font-bold text-sm text-stone-900">
                    Payment Options
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {/* UPI */}
                  <label className={`block border rounded-xl p-3 cursor-pointer transition ${paymentMethod === 'UPI' ? 'border-[#0c382b] bg-emerald-50/40 shadow-xs' : 'border-stone-200 hover:border-stone-300'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'UPI'}
                          onChange={() => setPaymentMethod('UPI')}
                          className="accent-[#0c382b]"
                        />
                        <span className="text-xs font-bold text-stone-900">⚡ UPI (Instant 0% Convenience Fee)</span>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">Fastest</span>
                    </div>

                    {paymentMethod === 'UPI' && (
                      <div className="mt-3 pl-6 flex items-center gap-2">
                        {['GPay', 'PhonePe', 'Paytm', 'Any UPI'].map((app) => (
                          <button
                            key={app}
                            type="button"
                            onClick={() => setUpiApp(app)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${upiApp === app ? 'bg-[#0c382b] text-white border-[#0c382b]' : 'bg-white text-stone-700 border-stone-300'}`}
                          >
                            {app}
                          </button>
                        ))}
                      </div>
                    )}
                  </label>

                  {/* Cash On Delivery */}
                  <label className={`block border rounded-xl p-3 cursor-pointer transition ${paymentMethod === 'COD' ? 'border-[#0c382b] bg-emerald-50/40 shadow-xs' : 'border-stone-200 hover:border-stone-300'}`}>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'COD'}
                        onChange={() => setPaymentMethod('COD')}
                        className="accent-[#0c382b]"
                      />
                      <span className="text-xs font-bold text-stone-900">💵 Cash On Delivery (Pay upon delivery)</span>
                    </div>
                  </label>

                  {/* Card */}
                  <label className={`block border rounded-xl p-3 cursor-pointer transition ${paymentMethod === 'Card' ? 'border-[#0c382b] bg-emerald-50/40 shadow-xs' : 'border-stone-200 hover:border-stone-300'}`}>
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'Card'}
                        onChange={() => setPaymentMethod('Card')}
                        className="accent-[#0c382b]"
                      />
                      <span className="text-xs font-bold text-stone-900">💳 Credit / Debit Card (Visa, RuPay, MasterCard)</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* 3. Order Bill Summary */}
              <div className="bg-[#f8f6f0] rounded-xl p-4 border border-stone-200/80 text-xs space-y-2">
                <div className="flex justify-between text-stone-600">
                  <span>Items Total ({cartItems.length} items)</span>
                  <span className="font-semibold text-stone-900">₹{cartSummary?.subtotal || 549}</span>
                </div>
                {cartSummary?.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Coupon Discount</span>
                    <span>-₹{cartSummary.discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Delivery Charges</span>
                  <span className="text-emerald-700 font-bold uppercase text-[11px]">
                    {cartSummary?.shippingFee === 0 ? 'FREE' : `₹${cartSummary?.shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-200">
                  <span>Grand Total</span>
                  <span className="text-[#0c382b] text-base">₹{cartSummary?.finalTotal || 549}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#0c382b] hover:bg-[#124d3a] text-[#f3d993] hover:text-white py-3.5 rounded-xl font-bold text-sm shadow-xl transition active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Place Order (₹{cartSummary?.finalTotal || 549})</span>
                <span>✓</span>
              </button>
            </form>
          ) : (
            /* Order Success View */
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl shadow-inner">
                ✓
              </div>

              <h2 className="font-serif font-bold text-2xl text-[#0c382b]">
                Order Confirmed!
              </h2>

              <p className="text-xs text-stone-600 max-w-sm mx-auto">
                Thank you for choosing Kripalam Veda. Your authentic Ayurvedic formulation has been reserved and is being packed.
              </p>

              <div className="bg-[#f8f6f0] border border-stone-200/90 rounded-xl p-4 max-w-md mx-auto text-xs text-left space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500">Order ID:</span>
                  <strong className="font-mono text-stone-900">{createdOrder?.id}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Total Paid:</span>
                  <strong className="text-[#0c382b]">₹{createdOrder?.amount}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Payment:</span>
                  <span>{createdOrder?.payment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Estimated Delivery:</span>
                  <span className="text-emerald-800 font-semibold">3-4 Business Days</span>
                </div>
                <div className="pt-2 border-t border-stone-200 text-[11px] text-stone-500">
                  Deliver to: {createdOrder?.deliveryAddress}
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    if (onViewOrders) onViewOrders()
                  }}
                  className="bg-[#0052cc] hover:bg-[#0747a6] text-white font-semibold text-xs px-5 py-2.5 rounded-lg shadow-sm cursor-pointer transition"
                >
                  View in My Orders
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-[#0c382b] hover:bg-[#124d3a] text-[#f3d993] font-semibold text-xs px-5 py-2.5 rounded-lg shadow-sm cursor-pointer transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default CheckoutModal

