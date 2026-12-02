import React, { useState } from 'react'
import { getOptimizedImageUrl } from '../services/imagekit'

const CartDrawer = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onExploreMore
}) => {
  if (!isOpen) return null

  // Calculate pricing
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const freeShippingThreshold = 499
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100)
  const shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 50
  const finalTotal = subtotal + shippingFee

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-2xs transition-opacity animate-fadeIn"
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-slideLeft">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🛍️</span>
              <h2 className="font-serif font-bold text-lg text-[#0c382b]">
                Your Shopping Cart
              </h2>
              <span className="bg-[#0c382b]/10 text-[#0c382b] text-xs font-bold px-2 py-0.5 rounded-full">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-black flex items-center justify-center transition cursor-pointer text-sm font-bold"
            >
              ✕
            </button>
          </div>

          {/* Free Shipping Milestone Progress Bar */}
          <div className="mt-4 bg-[#f8f6f0] p-3 rounded-xl border border-stone-200/70">
            <div className="flex items-center justify-between text-xs mb-1.5">
              {remainingForFreeShipping > 0 ? (
                <span className="text-stone-700 font-medium">
                  🚚 Add <strong className="text-[#0c382b] font-bold">₹{remainingForFreeShipping}</strong> more for <strong>FREE Delivery</strong>
                </span>
              ) : (
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <span>🎉</span> You've unlocked FREE Express Delivery!
                </span>
              )}
              <span className="text-[11px] font-bold text-stone-500">
                ₹{subtotal}/₹{freeShippingThreshold}
              </span>
            </div>
            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-600 to-[#0c382b] transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="py-16 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-stone-100 flex items-center justify-center text-3xl mb-4">
                🛒
              </div>
              <h3 className="font-serif font-bold text-lg text-stone-800">
                Your cart is empty
              </h3>
              <p className="text-xs text-stone-500 mt-1 max-w-xs">
                Explore our pure Ayurvedic formulations and organic superfoods to start living healthily.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  if (onExploreMore) onExploreMore()
                }}
                className="mt-5 bg-[#0c382b] hover:bg-[#124d3a] text-[#f3d993] text-xs font-bold px-6 py-2.5 rounded-full transition shadow-md cursor-pointer"
              >
                Shop Bestsellers
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id + (item.variant || '')}
                className="flex items-start gap-3.5 p-3 rounded-xl border border-stone-200/80 bg-white hover:border-stone-300 transition"
              >
                {/* Product Image */}
                <img
                  src={getOptimizedImageUrl(item.image, { width: 160 })}
                  alt={item.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-lg bg-stone-50 p-1 border border-stone-100 shrink-0"
                />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h4 className="font-medium text-xs sm:text-sm text-stone-900 line-clamp-2 leading-snug">
                      {item.name}
                    </h4>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id, item.variant)}
                      className="text-stone-400 hover:text-red-600 text-sm p-0.5 cursor-pointer"
                      title="Remove"
                    >
                      🗑️
                    </button>
                  </div>

                  {item.variant && (
                    <span className="inline-block text-[11px] text-stone-500 mt-0.5">
                      {item.variant}
                    </span>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-stone-300 rounded-lg bg-stone-50 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, item.variant, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-200 font-bold text-xs cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-stone-800">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, item.variant, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-200 font-bold text-xs cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <div className="font-bold text-xs sm:text-sm text-stone-900">
                        ₹{item.price * item.quantity}
                      </div>
                      {item.originalPrice && (
                        <div className="text-[10px] text-stone-400 line-through">
                          ₹{item.originalPrice * item.quantity}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Summary / Checkout (Only if items exist) */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-stone-200 bg-[#fdfbf8] space-y-3.5">
            {/* Bill Details */}
            <div className="space-y-1.5 text-xs text-stone-600 border-t border-stone-200/80 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span>
                  {shippingFee === 0 ? (
                    <span className="text-emerald-700 font-bold uppercase text-[11px]">FREE</span>
                  ) : (
                    `₹${shippingFee}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-200">
                <span>Total Amount</span>
                <span className="text-[#0c382b] text-base">₹{finalTotal}</span>
              </div>
            </div>

            {/* Proceed to Checkout Button */}
            <button
              type="button"
              onClick={() => {
                onClose()
                if (onProceedToCheckout) {
                  onProceedToCheckout({
                    subtotal,
                    discountAmount: 0,
                    shippingFee,
                    finalTotal,
                    appliedCoupon: null
                  })
                }
              }}
              className="w-full bg-[#0c382b] hover:bg-[#124d3a] text-[#f3d993] hover:text-white py-3 rounded-xl font-bold text-sm shadow-lg transition active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <span>›</span>
            </button>

            <div className="text-center text-[11px] text-stone-400">
              🔒 100% Secure Checkout with Instant Payment & COD
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default CartDrawer

