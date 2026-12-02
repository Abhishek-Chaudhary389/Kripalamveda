import React from 'react'

const AboutModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-stone-200 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0b3829] text-white p-6 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center text-sm font-bold transition cursor-pointer"
          >
            ✕
          </button>
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4af37] font-mono font-bold block mb-1">
              VEDIC PURITY & CLINICAL SCIENCE
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl tracking-wide text-white">
              The Kripalam Veda Heritage
            </h2>
            <div className="w-12 h-[2px] bg-[#d4af37] mx-auto mt-2.5" />
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-stone-700 text-xs sm:text-sm leading-relaxed">
          <div>
            <h3 className="font-serif font-bold text-base text-[#0b3829] mb-1.5">
              1. Rooted in Ancient Vedic Wisdom
            </h3>
            <p className="text-stone-600">
              Kripalam Veda was founded with a singular sacred mission: to revive genuine, whole-plant Ayurveda without modern shortcuts, chemical isolates, or cheap synthetic fillers. Every formulation honors classical Charaka and Sushruta Samhita principles while being refined by contemporary analytical standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            <div className="bg-[#faf8f4] border border-amber-200/70 rounded-xl p-4">
              <span className="text-2xl block mb-1">🌱</span>
              <strong className="text-stone-900 block font-semibold text-xs mb-1">Farm Direct Sourcing</strong>
              <p className="text-stone-500 text-[11px] leading-snug">
                Single-origin Moringa, Curcumin, and Ashwagandha grown organically without pesticides, sourced directly from verified Indian cultivators.
              </p>
            </div>
            <div className="bg-[#faf8f4] border border-amber-200/70 rounded-xl p-4">
              <span className="text-2xl block mb-1">🔬</span>
              <strong className="text-stone-900 block font-semibold text-xs mb-1">Cold Extraction & Purity</strong>
              <p className="text-stone-500 text-[11px] leading-snug">
                Cold-processed under zero-heat conditions to preserve 90+ bioactive nutrients, enzymes, and essential phyto-compounds.
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-serif font-bold text-base text-[#0b3829] mb-1.5">
              2. Three-Tier Laboratory Testing
            </h3>
            <p className="text-stone-600">
              Each production batch undergoes rigorous 3rd-party HPLC testing for heavy metals, microbial safety, and active bio-potency. When you consume Kripalam Veda, you receive 100% pure nutrition that your body can seamlessly assimilate.
            </p>
          </div>

          <div className="border-t border-stone-200 pt-4 flex items-center justify-between flex-wrap gap-2 text-xs text-stone-500">
            <span>🛡️ Certified Organic Ingredients</span>
            <span>🌿 100% Vegan & Non-GMO</span>
            <span>🇮🇳 Made with Reverence in India</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutModal

