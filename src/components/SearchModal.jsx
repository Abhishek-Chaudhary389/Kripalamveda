import React, { useState } from 'react'
import { getOptimizedImageUrl } from '../services/imagekit'

const SearchModal = ({ isOpen, onClose, products = [], onSelectProduct }) => {
  const [query, setQuery] = useState('')

  if (!isOpen) return null

  const filteredProducts = query.trim()
    ? products.filter((p) => {
        const q = query.toLowerCase()
        return (
          p.name.toLowerCase().includes(q) ||
          (p.desc && p.desc.toLowerCase().includes(q)) ||
          (p.category && p.category.toLowerCase().includes(q))
        )
      })
    : []

  const handleChipClick = (term) => {
    setQuery(term)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/60 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-stone-200">
        
        {/* Search Bar Input */}
        <div className="p-4 border-b border-stone-200 flex items-center gap-3 bg-[#faf9f5]">
          <span className="text-stone-400 text-lg">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Moringa, ABC Powder, Tablets, Detox..."
            className="flex-1 bg-transparent text-sm sm:text-base text-stone-900 outline-none placeholder:text-stone-400"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-stone-400 hover:text-stone-600 text-xs font-bold px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center text-xs font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2.5 bg-stone-50 border-b border-stone-100 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
          <span className="text-stone-400 shrink-0 font-medium">Trending:</span>
          {['Moringa', 'ABC Powder', 'Tablets', 'Superfood', 'Detox'].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleChipClick(chip)}
              className="px-2.5 py-1 bg-white hover:bg-emerald-50 text-stone-700 hover:text-emerald-800 border border-stone-200 rounded-full shrink-0 transition cursor-pointer text-[11px] font-medium"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-stone-400 text-xs">
              Type anything to discover certified Ayurvedic formulations.
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-8 text-center text-xs text-stone-500">
              No products found matching "<strong>{query}</strong>".
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-2">
                Found {filteredProducts.length} Results:
              </div>
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onClose()
                    onSelectProduct(p)
                  }}
                  className="flex items-center gap-3.5 p-2.5 rounded-xl border border-stone-100 hover:border-[#0c382b] bg-white hover:bg-[#fafaf7] transition cursor-pointer group"
                >
                  <img
                    src={getOptimizedImageUrl(p.image, { width: 160 })}
                    alt={p.name}
                    className="w-14 h-14 object-contain rounded-lg bg-stone-50 p-1 border border-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-xs text-stone-900 group-hover:text-[#0c382b] line-clamp-1">
                      {p.name}
                    </h4>
                    <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                      {p.desc}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-bold text-xs text-stone-900">₹{p.price}</span>
                      {p.originalPrice && (
                        <span className="text-[10px] text-stone-400 line-through">
                          ₹{p.originalPrice}
                        </span>
                      )}
                      {p.discount && (
                        <span className="text-[10px] text-emerald-700 font-bold">
                          {p.discount}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-stone-300 group-hover:text-[#0c382b] group-hover:translate-x-1 transition-all text-sm font-bold pr-2">
                    ›
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default SearchModal

