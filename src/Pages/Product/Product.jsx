import React, { useState, useRef } from 'react'
import { getOptimizedImageUrl } from '../../services/imagekit'
import catMoringa from '../../assets/cat-moringa.png'
import catAbc from '../../assets/cat-abc.png'
import prodAbc from '../../assets/prod-abc.jpg'
import prodSeabuckthorn from '../../assets/prod-seabuckthorn.jpg'

const products = [
  {
    id: 2,
    tag: 'Newly Launched',
    badge: 'New Launch',
    name: 'Apple Beetroot Carrot Powder - Daily Detox',
    desc: '100% Natural, No Added Sugar • Metabolic wellness & natural skin radiance',
    rating: 4.92,
    reviews: 38,
    price: 699,
    originalPrice: 899,
    discount: '22% OFF',
    variant: '200g Tin Can',
    image: prodAbc,
    alt: 'Kripalam Veda Apple Beetroot Carrot Powder 200g',
  },
  {
    id: 6,
    tag: 'Newly Launched',
    badge: 'New Launch',
    name: 'Himalayan Seabuckthorn Juice - Wild Berry Elixir (300ml)',
    desc: 'Rich in Antioxidants, Omega-7 & Vitamin C • Nature’s Immunity Booster',
    rating: 4.94,
    reviews: 31,
    price: 499,
    originalPrice: 649,
    discount: '23% OFF',
    variant: '300 ml Glass Bottle',
    image: prodSeabuckthorn,
    alt: 'Kripalam Veda Pure Himalayan Seabuckthorn Juice 300ml',
  },
  {
    id: 1,
    tag: 'Newly Launched',
    badge: 'New Launch',
    name: 'Moringa Tablet - 100% Organic Superfood',
    desc: 'Supports daily energy, gut health & immunity',
    rating: 4.88,
    reviews: 42,
    price: 549,
    originalPrice: 699,
    discount: '21% OFF',
    variant: 'Pack of 60 Tablets',
    image: catMoringa,
    alt: 'Kripalam Veda Moringa Tablets',
  },
  {
    id: 3,
    tag: 'Supplements',
    badge: 'Best Seller',
    name: 'Moringa Pure Extract - High Potency Tablets',
    desc: 'Rich in essential plant vitamins & minerals',
    rating: 4.85,
    reviews: 65,
    price: 999,
    originalPrice: 1299,
    discount: '23% OFF',
    variant: 'Pack of 120 Tablets',
    image: catMoringa,
    alt: 'Moringa Extract Tablets',
  },
  {
    id: 4,
    tag: 'Best Sellers',
    badge: 'Top Rated',
    name: 'ABC Superfood Blend - Cold Pressed Mix',
    desc: 'Pure nutrition for everyday liver & gut support',
    rating: 4.95,
    reviews: 84,
    price: 1199,
    originalPrice: 1499,
    discount: '20% OFF',
    variant: 'Pack of 2 (300g)',
    image: catAbc,
    alt: 'ABC Superfood Mix Pack',
  },
  {
    id: 5,
    tag: 'Supplements',
    badge: 'Value Pack',
    name: 'Daily Wellness Duo (Moringa + ABC Powder)',
    desc: 'Complete daily Ayurvedic nutritional synergy',
    rating: 4.96,
    reviews: 112,
    price: 1149,
    originalPrice: 1499,
    discount: '23% OFF',
    variant: 'Combo Value Pack',
    image: catMoringa,
    alt: 'Daily Wellness Combo Pack',
  },
]

const Product = ({ products: externalProducts, onSelectProduct, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState('Newly Launched')
  const scrollRef = useRef(null)

  const activeProducts = externalProducts && externalProducts.length > 0 ? externalProducts : products

  const tabs = ['Newly Launched', 'Supplements', 'Best Sellers']

  const filteredProducts = activeProducts.filter((p) => {
    if (activeTab === 'Newly Launched') return true
    return p.tag === activeTab || p.category?.toLowerCase().includes(activeTab.toLowerCase())
  })

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -310 : 310
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section id="products-section" className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-14 bg-white border-t border-stone-100 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#7d6744] uppercase">
            Discover Your Favorite
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#9b7a42] mt-2 tracking-tight">
            Shop by Product
          </h2>

          {/* Filter Tabs */}
          <div className="flex items-center justify-center gap-6 sm:gap-10 mt-6 sm:mt-8 border-b border-stone-200/60 pb-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`text-sm sm:text-base cursor-pointer transition-all duration-200 pb-1 relative ${
                  activeTab === tab
                    ? 'font-bold text-gray-900'
                    : 'text-stone-400 hover:text-stone-700 font-medium'
                }`}
              >
                <span>{tab}</span>
                {activeTab === tab && (
                  <span className="absolute bottom-[-13px] left-0 w-full h-[2.5px] bg-[#0b422a] rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative group/product-carousel">
          {/* Scroll Left Button */}
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-gray-800 shadow-lg border border-stone-200 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer z-20 hover:bg-[#0b422a] hover:text-white"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Scroll Right Button */}
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-gray-800 shadow-lg border border-stone-200 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer z-20 hover:bg-[#0b422a] hover:text-white"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Product Cards Track */}
          <div
            ref={scrollRef}
            className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth px-1 py-4"
          >
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProduct && onSelectProduct(p)}
                className="flex-shrink-0 w-[240px] sm:w-[260px] md:w-[275px] bg-white rounded-xl border border-stone-200/80 p-3 sm:p-4 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-all duration-300 group cursor-pointer hover:-translate-y-1"
              >
                <div>
                  {/* Badge & Favorite */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-[#a6864d] text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-xs">
                      {p.badge}
                    </span>
                  </div>

                  {/* Product Image Container */}
                  <div className="w-full aspect-[4/5] sm:aspect-square flex items-center justify-center p-1.5 rounded-xl bg-gradient-to-b from-[#faf8f4] to-[#f4efe6] border border-stone-100 my-1 overflow-hidden">
                    <img
                      src={getOptimizedImageUrl(p.image, { width: 520 })}
                      alt={p.alt}
                      className="w-full h-full object-contain rounded-lg select-none transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Star Rating & Reviews */}
                  <div className="flex items-center gap-1.5 mt-3 text-xs">
                    <span className="text-[#c59b27] tracking-tighter">★★★★★</span>
                    <span className="font-semibold text-gray-800 text-[11px] sm:text-xs">
                      {p.rating}
                    </span>
                    <span className="text-stone-400 text-[11px]">
                      ({p.reviews})
                    </span>
                  </div>

                  {/* Product Title */}
                  <h3 className="font-serif font-bold text-gray-900 text-sm sm:text-base mt-2 line-clamp-2 leading-snug group-hover:text-[#0b422a] transition-colors">
                    {p.name}
                  </h3>

                  {/* Benefit Subtitle */}
                  <p className="text-stone-500 text-xs mt-1 line-clamp-1">
                    {p.desc}
                  </p>
                </div>

                {/* Price & Variant Section */}
                <div className="mt-4 pt-3 border-t border-stone-100 flex flex-col gap-2.5">
                  {/* Price Row */}
                  <div className="flex items-center gap-2">
                    <span className="text-base sm:text-lg font-bold text-gray-900">
                      ₹ {p.price}
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      ₹ {p.originalPrice}
                    </span>
                    <span className="text-[10px] font-bold bg-[#fdf3e7] text-[#c05621] px-1.5 py-0.5 rounded">
                      {p.discount}
                    </span>
                  </div>

                  {/* Variant Dropdown Box */}
                  <div className="w-full py-1.5 px-2.5 bg-stone-50 border border-stone-200 rounded text-xs text-stone-700 flex items-center justify-between font-medium group-hover:border-[#0b422a]/40 transition">
                    <span>{p.variant || 'Pack of 60 Tablets'}</span>
                    <span className="text-stone-400 text-[10px]">▼</span>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (onAddToCart) {
                        onAddToCart({
                          id: p.id,
                          name: p.name,
                          price: p.price,
                          originalPrice: p.originalPrice,
                          image: p.image || catMoringa,
                          variant: p.variant || 'Standard Pack',
                          quantity: 1
                        })
                      }
                    }}
                    className="w-full mt-1.5 py-2 px-3 bg-[#0c382b] hover:bg-[#124d3a] text-white rounded-lg text-xs font-bold tracking-wide uppercase shadow-xs transition active:scale-[0.99] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>🛒</span>
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Link (as in reference) */}
        <div className="mt-8 sm:mt-11 flex justify-center">
          <a
            href="#all-products"
            className="text-base sm:text-lg font-medium text-gray-900 underline underline-offset-4 decoration-1 hover:decoration-2 hover:text-[#0b422a] transition cursor-pointer tracking-wide"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  )
}

export default Product

