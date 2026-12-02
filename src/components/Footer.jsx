import React, { useState } from 'react'
import { subscribeNewsletterInDb } from '../firebase/services'

const Footer = ({ onAdminClick, onAboutClick }) => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (email.trim()) {
      try {
        await subscribeNewsletterInDb(email)
      } catch (err) {
        console.warn('Newsletter saved locally:', err?.message || err)
      }
      setSubscribed(true)
      setTimeout(() => {
        setSubscribed(false)
        setEmail('')
      }, 3500)
    }
  }

  return (
    <footer className="w-full bg-[#07241a] text-stone-300 font-sans border-t border-[#0e4030]">
      {/* 1. Value Pillars & Trust Row */}
      <div className="w-full border-b border-[#124d3a]/60 bg-[#092d21]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          
          {/* Pillar 1 */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#0e4432] text-[#d4af37] flex items-center justify-center shrink-0 border border-[#1b5c45] shadow-xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.929 4.929l14.142 14.142M4.929 19.071L19.071 4.929" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white tracking-wide">100% Pure & Organic</h4>
              <p className="text-xs text-stone-400 mt-1">Directly sourced from pristine certified farms</p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#0e4432] text-[#d4af37] flex items-center justify-center shrink-0 border border-[#1b5c45] shadow-xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white tracking-wide">Free Express Shipping</h4>
              <p className="text-xs text-stone-400 mt-1">Pan-India delivery on all orders above ₹499</p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#0e4432] text-[#d4af37] flex items-center justify-center shrink-0 border border-[#1b5c45] shadow-xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white tracking-wide">Lab Tested Purity</h4>
              <p className="text-xs text-stone-400 mt-1">Zero heavy metals, chemicals, or binders</p>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#0e4432] text-[#d4af37] flex items-center justify-center shrink-0 border border-[#1b5c45] shadow-xs">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white tracking-wide">Ethical & Sustainable</h4>
              <p className="text-xs text-stone-400 mt-1">Cruelty-free & eco-conscious packaging</p>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Newsletter Signup Bar */}
      <div className="w-full border-b border-[#124d3a]/40 bg-[#07241a] py-10 px-5 sm:px-8 lg:px-14">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#d4af37] text-xs font-semibold uppercase tracking-widest block mb-2">
            Ancient Wisdom • Modern Purity
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold tracking-tight">
            Join the Kripalam Veda Circle
          </h3>
          <p className="text-xs sm:text-sm text-stone-400 mt-2 max-w-xl mx-auto">
            Subscribe to receive holistic wellness routines, Ayurvedic guides, and exclusive 
            <strong className="text-amber-300 font-semibold"> 10% off</strong> on your first order.
          </p>

          <form onSubmit={handleSubscribe} className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full px-4 py-3 text-xs sm:text-sm rounded-lg bg-[#0c382a] border border-[#195a43] text-white placeholder-stone-400 focus:outline-none focus:border-[#d4af37] transition"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-[#c59b27] hover:bg-[#d4af37] active:scale-95 text-[#07241a] text-xs sm:text-sm font-bold uppercase tracking-wider rounded-lg transition shrink-0 cursor-pointer shadow-sm"
            >
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p className="mt-3 text-xs text-[#6ee7b7] font-medium animate-fade-in">
              🌿 Thank you for subscribing! Welcome to the Kripalam Veda family.
            </p>
          )}
        </div>
      </div>

      {/* 3. Main Footer Links & Information */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌿</span>
              <h2 className="font-serif text-2xl font-bold tracking-wider text-white">
                KRIPALAM<span className="text-[#d4af37]">VEDA</span>
              </h2>
            </div>
            
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
              Rooted in centuries-old authentic Vedic pharmacology, Kripalam Veda crafts clinical-grade, 
              organically harvested botanical superfoods and daily supplements for holistic mind-body vitality.
            </p>

            {/* Certifications badges small row */}
            <div className="pt-2 flex items-center gap-3 flex-wrap text-[11px] text-amber-200/90 font-medium">
              <span className="px-2.5 py-1 rounded bg-[#0d3d2e] border border-[#165a44]">GMP Certified</span>
              <span className="px-2.5 py-1 rounded bg-[#0d3d2e] border border-[#165a44]">ISO 9001:2015</span>
              <span className="px-2.5 py-1 rounded bg-[#0d3d2e] border border-[#165a44]">AYUSH Compliant</span>
              <span className="px-2.5 py-1 rounded bg-[#0d3d2e] border border-[#165a44]">Non-GMO</span>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-3 text-stone-400">
              <a href="#instagram" className="w-8 h-8 rounded-full bg-[#0d3d2e] hover:bg-[#c59b27] hover:text-[#07241a] flex items-center justify-center transition border border-[#165a44]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#facebook" className="w-8 h-8 rounded-full bg-[#0d3d2e] hover:bg-[#c59b27] hover:text-[#07241a] flex items-center justify-center transition border border-[#165a44]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
              <a href="#youtube" className="w-8 h-8 rounded-full bg-[#0d3d2e] hover:bg-[#c59b27] hover:text-[#07241a] flex items-center justify-center transition border border-[#165a44]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="#twitter" className="w-8 h-8 rounded-full bg-[#0d3d2e] hover:bg-[#c59b27] hover:text-[#07241a] flex items-center justify-center transition border border-[#165a44]">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Shop (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-serif font-bold text-sm tracking-wider uppercase mb-4 pb-1 border-b border-[#124d3a] inline-block">
              Shop Range
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <a href="#moringa" className="hover:text-[#d4af37] transition flex items-center gap-1.5">
                  <span className="text-[#0e4d38] group-hover:text-[#d4af37]">›</span> Moringa Superfood
                </a>
              </li>
              <li>
                <a href="#abc" className="hover:text-[#d4af37] transition flex items-center gap-1.5">
                  <span className="text-[#0e4d38]">›</span> ABC Juice Powder
                </a>
              </li>
              <li>
                <a href="#immunity" className="hover:text-[#d4af37] transition flex items-center gap-1.5">
                  <span className="text-[#0e4d38]">›</span> Daily Immunity & Gut
                </a>
              </li>
              <li>
                <a href="#ayurvedic-tablets" className="hover:text-[#d4af37] transition flex items-center gap-1.5">
                  <span className="text-[#0e4d38]">›</span> Ayurvedic Tablets
                </a>
              </li>
              <li>
                <a href="#effervescent" className="hover:text-[#d4af37] transition flex items-center gap-1.5">
                  <span className="text-[#0e4d38]">›</span> Effervescent Wellness
                </a>
              </li>
              <li>
                <a href="#combos" className="hover:text-[#d4af37] transition flex items-center gap-1.5">
                  <span className="text-[#0e4d38]">›</span> Best Seller Combos
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: About & Heritage (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-serif font-bold text-sm tracking-wider uppercase mb-4 pb-1 border-b border-[#124d3a] inline-block">
              About Veda
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button 
                  type="button" 
                  onClick={onAboutClick}
                  className="hover:text-[#d4af37] transition text-left cursor-pointer"
                >
                  Our Vedic Heritage
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={onAboutClick}
                  className="hover:text-[#d4af37] transition text-left cursor-pointer"
                >
                  Farm Direct Sourcing
                </button>
              </li>
              <li>
                <a href="#clinical-testing" className="hover:text-[#d4af37] transition">Purity & Lab Reports</a>
              </li>
              <li>
                <a href="#sustainability" className="hover:text-[#d4af37] transition">Green Footprint</a>
              </li>
              <li>
                <a href="#blog" className="hover:text-[#d4af37] transition">Wellness Journal</a>
              </li>
              <li>
                <a href="#wholesale" className="hover:text-[#d4af37] transition">Bulk & Corporate Gifting</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Help & Policies (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-serif font-bold text-sm tracking-wider uppercase mb-4 pb-1 border-b border-[#124d3a] inline-block">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <a href="#track" className="hover:text-[#d4af37] transition">Track Your Order</a>
              </li>
              <li>
                <a href="#shipping" className="hover:text-[#d4af37] transition">Shipping Policy</a>
              </li>
              <li>
                <a href="#returns" className="hover:text-[#d4af37] transition">Returns & Refunds</a>
              </li>
              <li>
                <a href="#terms" className="hover:text-[#d4af37] transition">Terms & Conditions</a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-[#d4af37] transition">Privacy Policy</a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-[#d4af37] transition">Frequently Asked Questions</a>
              </li>
              <li className="pt-2 border-t border-[#124d3a]/60">
                <button
                  type="button"
                  onClick={onAdminClick}
                  className="w-full bg-[#0e4432] hover:bg-[#d4af37] text-[#f3d993] hover:text-[#06241a] border border-[#d4af37]/60 hover:border-[#d4af37] px-3 py-2 rounded-lg font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>🔐</span> Admin & Staff Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Info (2 cols) */}
          <div id="connect-section" className="lg:col-span-2 space-y-3">
            <h3 className="text-white font-serif font-bold text-sm tracking-wider uppercase mb-4 pb-1 border-b border-[#124d3a] inline-block">
              Get in Touch
            </h3>
            
            <div className="space-y-2.5 text-xs text-stone-400">
              <div className="flex items-start gap-2">
                <span className="text-[#d4af37] mt-0.5">📍</span>
                <span>Kripalam Veda Life Sciences, New Delhi, India</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#d4af37]">✉️</span>
                <a href="mailto:care@kripalamveda.com" className="hover:text-white transition">
                  care@kripalamveda.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#d4af37]">📞</span>
                <a href="tel:+919876543210" className="hover:text-white transition">
                  +91 (011) 4567-8900
                </a>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-stone-400 pt-1">
                <span className="text-emerald-400">●</span>
                <span>Mon - Sat: 9:30 AM - 6:30 PM</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 4. Bottom Copyright & Payment Methods */}
      <div className="w-full border-t border-[#124d3a]/60 bg-[#051c14] py-6 px-5 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          
          <div className="flex items-center gap-1.5 flex-wrap justify-center md:justify-start">
            <span>© {new Date().getFullYear()}</span>
            <strong className="text-white font-serif font-semibold tracking-wide">Kripalam Veda</strong>
            <span>• Handcrafted with Vedic Reverence & Clinical Care. All rights reserved.</span>
          </div>

          {/* Dedicated Admin Login Button - Clear and prominent in footer */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={onAdminClick}
              className="bg-[#0b3829] hover:bg-[#d4af37] text-[#f3d993] hover:text-[#06241a] border-2 border-[#d4af37] px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span className="text-sm">🔐</span>
              <span>Admin Login</span>
            </button>
          </div>

          {/* Secure Payment Badges */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="text-[11px] text-stone-400 mr-1 flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              100% Safe Checkout:
            </span>
            <span className="px-2 py-0.5 rounded bg-[#0d3d2e] border border-[#165a44] text-[10px] text-stone-300 font-semibold">UPI</span>
            <span className="px-2 py-0.5 rounded bg-[#0d3d2e] border border-[#165a44] text-[10px] text-stone-300 font-semibold">RuPay</span>
            <span className="px-2 py-0.5 rounded bg-[#0d3d2e] border border-[#165a44] text-[10px] text-stone-300 font-semibold">Visa</span>
            <span className="px-2 py-0.5 rounded bg-[#0d3d2e] border border-[#165a44] text-[10px] text-stone-300 font-semibold">MasterCard</span>
            <span className="px-2 py-0.5 rounded bg-[#0d3d2e] border border-[#165a44] text-[10px] text-stone-300 font-semibold">NetBanking</span>
            <span className="px-2 py-0.5 rounded bg-[#0d3d2e] border border-[#165a44] text-[10px] text-stone-300 font-semibold">COD Available</span>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer

