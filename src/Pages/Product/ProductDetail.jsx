import React, { useState, useEffect } from 'react'
import hero1Img from '../../assets/HERO1.png'
import hero2Img from '../../assets/HERO2.png'
import hero3Img from '../../assets/HERO3.png'
import cardMoringa from '../../assets/card-moringa.jpg'
import cardAbc from '../../assets/card-abc.jpg'
import catMoringa from '../../assets/cat-moringa.png'
import catAbc from '../../assets/cat-abc.png'
import prodAbc from '../../assets/prod-abc.jpg'
import prodSeabuckthorn from '../../assets/prod-seabuckthorn.jpg'

const ProductDetail = ({ product, onBack, onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState(1) // 1: standard, 2: double
  const [quantity, setQuantity] = useState(1)
  const [readMore, setReadMore] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const [activeImgIndex, setActiveImgIndex] = useState(0)

  // Default fallback if product details are missing
  const p = product || {
    id: 1,
    name: 'Kripalam Veda Moringa Tablet - 100% Organic Superfood',
    desc: 'Supports daily energy, gut health & immunity',
    rating: 4.88,
    reviews: 42,
    price: 549,
    originalPrice: 699,
    discount: '21% OFF',
    variant: 'Pack of 60 Tablets',
    image: catMoringa,
  }

  // Determine gallery images based on product type
  const isMoringa = p.name?.toLowerCase().includes('moringa') || p.id === 1 || p.id === 3
  const isSeabuckthorn = p.name?.toLowerCase().includes('seabuckthorn') || p.id === 6
  const galleryImages = isMoringa
    ? [p.image || catMoringa, cardMoringa, hero1Img, catMoringa, cardMoringa]
    : isSeabuckthorn
    ? [p.image || prodSeabuckthorn, hero3Img, prodSeabuckthorn]
    : [p.image || prodAbc, cardAbc, hero2Img, catAbc]

  // Reset active image when product changes
  useEffect(() => {
    setActiveImgIndex(0)
  }, [p])

  // Calculate pricing based on selected variant
  const currentPrice = selectedVariant === 1 ? p.price : Math.round(p.price * 1.8)
  const originalPrice = selectedVariant === 1 ? p.originalPrice : Math.round(p.originalPrice * 2)
  const discountPercent = Math.round(((originalPrice - currentPrice) / originalPrice) * 100)

  // Milestone total (price * quantity)
  const cartTotal = currentPrice * quantity

  const handleAddToCart = () => {
    setAddedToCart(true)
    if (onAddToCart) {
      onAddToCart({
        id: p.id,
        name: p.name,
        price: currentPrice,
        originalPrice: originalPrice,
        image: galleryImages[0] || p.image,
        variant: selectedVariant === 1 ? p.variant : 'Pack of 2 (Value Pack)',
        quantity: quantity
      })
    }
    setTimeout(() => setAddedToCart(false), 2200)
  }

  const prevImage = () => {
    setActiveImgIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const nextImage = () => {
    setActiveImgIndex((prev) => (prev + 1) % galleryImages.length)
  }

  return (
    <div className="w-full bg-white text-gray-900 pb-20 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
        {/* 1. Breadcrumb navigation */}
        <nav className="flex items-center gap-1.5 text-xs text-stone-500 mb-6 sm:mb-8 flex-wrap">
          <button 
            type="button" 
            onClick={onBack}
            className="hover:text-[#0b422a] hover:underline cursor-pointer"
          >
            Home
          </button>
          <span>&gt;</span>
          <button 
            type="button" 
            onClick={onBack}
            className="hover:text-[#0b422a] hover:underline cursor-pointer"
          >
            Supplements
          </button>
          <span>&gt;</span>
          <span className="text-stone-800 font-medium truncate max-w-xs sm:max-w-md">
            {p.name}
          </span>
        </nav>

        {/* 2. Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Left Column: Product Image Gallery with Thumbnails (1, 2, 3...) - STICKY ON SCROLL */}
          <div className="lg:col-span-6 flex flex-col items-center lg:sticky lg:top-28 self-start">
            {/* Main Image Box */}
            <div className="w-full aspect-square max-w-[500px] border border-amber-200/60 rounded-2xl p-6 sm:p-10 flex items-center justify-center relative bg-gradient-to-b from-[#fdfbf7] to-white shadow-xs group overflow-hidden">
              {/* Prev Arrow */}
              <button 
                type="button" 
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-stone-700 shadow-sm flex items-center justify-center transition cursor-pointer z-10 hover:scale-105 active:scale-95"
              >
                &lt;
              </button>

              {/* Next Arrow */}
              <button 
                type="button" 
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-stone-700 shadow-sm flex items-center justify-center transition cursor-pointer z-10 hover:scale-105 active:scale-95"
              >
                &gt;
              </button>

              {/* Active Product Photo */}
              <img
                src={galleryImages[activeImgIndex]}
                alt={`${p.name} view ${activeImgIndex + 1}`}
                className="w-full h-full object-contain select-none transition-all duration-300 group-hover:scale-105"
              />

              {/* Zoom Icon Bottom-Right */}
              <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white/90 border border-stone-200 flex items-center justify-center text-stone-600 shadow-xs cursor-pointer hover:bg-white">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </div>
            </div>

            {/* Horizontal Thumbnails Strip (1, 2, 3... photos row) */}
            <div className="w-full max-w-[500px] mt-4 flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1 px-0.5">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImgIndex(idx)}
                  className={`flex-shrink-0 w-16 h-16 sm:w-18 sm:h-18 rounded-lg overflow-hidden border p-1 bg-white cursor-pointer transition-all duration-200 relative ${
                    activeImgIndex === idx
                      ? 'border-2 border-[#b8860b] shadow-sm scale-102 ring-2 ring-[#b8860b]/20'
                      : 'border-stone-200 hover:border-stone-400 opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`Select photo ${idx + 1}`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-contain select-none"
                  />
                  {/* Subtle index badge */}
                  <span className="absolute bottom-0.5 right-1 text-[9px] font-bold text-stone-400">
                    {idx + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Product Information & Purchase Form */}
          <div className="lg:col-span-6 flex flex-col text-left">
            {/* Star Rating */}
            <div className="flex items-center gap-2 text-sm text-[#c59b27]">
              <span>★★★★★</span>
              <span className="font-bold text-gray-800 text-xs sm:text-sm">
                {p.rating}
              </span>
              <span className="text-stone-400 text-xs">
                ({p.reviews} reviews)
              </span>
            </div>

            {/* Product Title */}
            <h1 className="font-serif text-2xl sm:text-3xl md:text-[32px] font-bold text-gray-900 mt-2.5 leading-snug tracking-tight">
              {p.name}
            </h1>

            {/* Subtitle Highlight */}
            <p className="mt-2 text-sm sm:text-base font-semibold text-gray-800">
              Pure Ayurvedic Formulation with Bioavailable Botanicals for Maximum Absorption
            </p>

            {/* Short Description */}
            <p className="mt-2.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
              Ancient Ayurvedic wisdom meets modern clinical science. Our potent cold-processed herbal formulation delivers maximum nutrition, supporting sustained daily stamina, cellular health, and complete gut & metabolic balance.
              {readMore && (
                <span className="block mt-2 text-stone-600">
                  Harvested sustainably from certified organic farms, third-party tested for 100% heavy metal and microbial purity. Completely free from binders, synthetic dyes, and artificial preservatives.
                </span>
              )}
              <button
                type="button"
                onClick={() => setReadMore(!readMore)}
                className="font-bold text-[#b87333] hover:underline ml-1 cursor-pointer"
              >
                {readMore ? 'Read Less' : 'Read More'}
              </button>
            </p>

            {/* Price & Badge Row */}
            <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between flex-wrap gap-4">
              <div>
                <span className="block text-[11px] text-stone-500 uppercase tracking-wider">
                  MRP (incl. of all taxes)
                </span>
                <div className="flex items-center gap-2.5 mt-0.5">
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                    ₹{currentPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm sm:text-base text-stone-400 line-through">
                    ₹{originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-bold bg-[#fdf3e7] text-[#c05621] px-2 py-0.5 rounded">
                    {discountPercent}% OFF
                  </span>
                </div>
              </div>

              {/* Vegan & Natural Badge */}
              <div className="flex flex-col items-end">
                <span className="text-[11px] text-stone-500 font-medium">Vegan & Natural</span>
                <span className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 bg-[#d8f3e5] text-[#0b422a] text-xs font-bold rounded-full">
                  <span>💊</span>
                  <span>{selectedVariant === 1 ? '60 capsules / pack' : '120 capsules / pack'}</span>
                </span>
              </div>
            </div>

            {/* Key Benefits Checklist (2 Columns with Green Checkmarks) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6 text-xs sm:text-[13px] text-stone-700 bg-stone-50/60 p-4 rounded-xl border border-stone-100">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0b422a] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Supports Daily Energy & Stamina</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0b422a] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Enhances Natural Immunity</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0b422a] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Aids Post-Workout Recovery</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0b422a] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Enhanced Botanical Absorption</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0b422a] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Promotes Gut & Liver Health</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0b422a] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>100% Natural & Vegetarian</span>
              </div>
            </div>

            {/* Pick Your Size */}
            <div className="mt-8 pt-6 border-t border-stone-200/80">
              <div className="flex items-center gap-3">
                <h3 className="font-serif font-bold text-lg text-gray-900">
                  Pick Your Size
                </h3>
                <span className="h-px flex-1 bg-stone-200"></span>
              </div>
              <p className="text-xs text-stone-500 mt-1">
                Select your favorite variant for your wellness goal.
              </p>

              {/* Variant 1 */}
              <div
                onClick={() => setSelectedVariant(1)}
                className={`mt-4 p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  selectedVariant === 1
                    ? 'border-[#0b422a] bg-[#0b422a]/5 shadow-xs'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedVariant === 1 ? 'border-[#0b422a]' : 'border-stone-400'}`}>
                    {selectedVariant === 1 && <div className="w-2 h-2 rounded-full bg-[#0b422a]" />}
                  </div>
                  <div>
                    <span className="font-bold text-xs sm:text-sm text-gray-900 block">
                      Standard Size (Pack of 60)
                    </span>
                    <span className="text-[10px] font-semibold bg-[#fef5e7] text-[#9c6a1e] px-2 py-0.5 rounded-xs mt-0.5 inline-block">
                      30 days supply
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-stone-400 line-through text-xs mr-2">
                    ₹{p.originalPrice}
                  </span>
                  <span className="font-bold text-sm sm:text-base text-gray-900">
                    ₹{p.price}
                  </span>
                </div>
              </div>

              {/* Variant 2 (Best Deal) */}
              <div
                onClick={() => setSelectedVariant(2)}
                className={`mt-3 p-3.5 rounded-xl border flex items-center justify-between cursor-pointer relative transition-all ${
                  selectedVariant === 2
                    ? 'border-[#0b422a] bg-[#0b422a]/5 shadow-xs'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <span className="absolute -top-2.5 right-4 bg-[#e53e3e] text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-2xs">
                  BEST DEAL
                </span>

                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedVariant === 2 ? 'border-[#0b422a]' : 'border-stone-400'}`}>
                    {selectedVariant === 2 && <div className="w-2 h-2 rounded-full bg-[#0b422a]" />}
                  </div>
                  <div>
                    <span className="font-bold text-xs sm:text-sm text-gray-900 block">
                      Value Pack (Pack of 120)
                    </span>
                    <span className="text-[10px] font-semibold bg-[#fef5e7] text-[#9c6a1e] px-2 py-0.5 rounded-xs mt-0.5 inline-block">
                      60 days supply
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-stone-400 line-through text-xs mr-2">
                    ₹{Math.round(p.originalPrice * 2)}
                  </span>
                  <span className="font-bold text-sm sm:text-base text-gray-900">
                    ₹{Math.round(p.price * 1.8)}
                  </span>
                </div>
              </div>

              {/* Quantity + Add to Cart Row */}
              <div className="mt-5 flex items-center gap-3">
                <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-stone-50">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-11 flex items-center justify-center font-bold text-stone-600 hover:bg-stone-200 transition cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-11 flex items-center justify-center font-bold text-stone-600 hover:bg-stone-200 transition cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#0b422a] hover:bg-[#072d1c] active:scale-[0.99] text-white font-bold text-xs sm:text-sm tracking-wider uppercase py-3.5 px-6 rounded-lg shadow-sm hover:shadow transition cursor-pointer text-center"
                >
                  {addedToCart ? '✓ Added To Cart!' : 'Add To Cart'}
                </button>
              </div>

              {/* Buy Now Button */}
              <button
                type="button"
                className="w-full mt-2.5 bg-white hover:bg-stone-50 active:scale-[0.99] text-gray-900 font-bold text-xs sm:text-sm tracking-wider uppercase py-3 px-6 rounded-lg border border-stone-800 transition cursor-pointer text-center"
              >
                Buy Now
              </button>

              {/* 3. Milestone Offer Progress Bar */}
              <div className="mt-6 p-4 rounded-xl bg-[#faf7f2] border border-amber-200/50">
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] sm:text-xs">
                  <div>
                    <span className="font-bold text-gray-900 block">Buy above ₹499</span>
                    <span className="text-stone-500 text-[10px]">Free Shipping</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">Buy above ₹999</span>
                    <span className="text-stone-500 text-[10px]">2 Free Minis</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">Buy above ₹1499</span>
                    <span className="text-stone-500 text-[10px]">Extra 10% OFF</span>
                  </div>
                </div>

                <div className="relative mt-3 pt-2">
                  <div className="w-full h-1 bg-stone-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#0b422a] transition-all duration-500"
                      style={{ width: `${Math.min(100, (cartTotal / 1499) * 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between -mt-2">
                    <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] ${cartTotal >= 499 ? 'bg-[#0b422a] text-white' : 'bg-stone-300'}`}>✓</div>
                    <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] ${cartTotal >= 999 ? 'bg-[#0b422a] text-white' : 'bg-stone-300'}`}>✓</div>
                    <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] ${cartTotal >= 1499 ? 'bg-[#0b422a] text-white' : 'bg-stone-300'}`}>✓</div>
                  </div>
                </div>
              </div>

              {/* 4. Shipping & Trust Highlights */}
              <div className="mt-6 pt-5 border-t border-stone-200/80 space-y-4">
                <div className="flex items-center gap-3 text-xs text-stone-700 bg-stone-50 p-3.5 rounded-xl border border-stone-200/60">
                  <span className="text-xl">🚚</span>
                  <p className="leading-snug">
                    <strong className="text-gray-900 font-bold">Free shipping above ₹499</strong> | Express Delivery across the country.
                    <span className="block text-stone-500 text-[11px] mt-0.5">Trusted by 50 lakh+ customers worldwide.</span>
                  </p>
                </div>

                {/* Additional Benefit Checks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border border-[#0b422a] text-[#0b422a] flex items-center justify-center text-[10px] font-bold">✓</span>
                    <span>Revives Cellular Vitality</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border border-[#0b422a] text-[#0b422a] flex items-center justify-center text-[10px] font-bold">✓</span>
                    <span>Supports Natural, Radiant Health</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border border-[#0b422a] text-[#0b422a] flex items-center justify-center text-[10px] font-bold">✓</span>
                    <span>Rich in Active Bioflavonoids</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border border-[#0b422a] text-[#0b422a] flex items-center justify-center text-[10px] font-bold">✓</span>
                    <span>Naturally High in Phytonutrients</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default ProductDetail
