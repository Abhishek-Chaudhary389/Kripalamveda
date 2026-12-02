import React, { useState, useEffect } from 'react'

const Nabaar = ({ 
  onHomeClick, 
  onProductsClick,
  onAboutClick,
  onConnectClick,
  onTrackOrderClick,
  isProductPage, 
  onUserAccountClick, 
  isUserLoggedIn, 
  userInitial,
  onCartClick,
  onSearchClick,
  cartCount = 0
}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 42) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`w-full z-50 transition-all ${isProductPage ? 'sticky top-0 bg-white shadow-xs' : 'relative'}`}>
      {/* 1. Top Green Announcement Patti - Smooth Running Marquee (Right to Left) */}
      <div className="w-full bg-[#0c382b] text-white text-xs sm:text-[13px] py-2.5 overflow-hidden relative z-50 select-none border-b border-[#144d3b]">
        <div className="animate-ticker flex items-center whitespace-nowrap font-medium tracking-wide">
          {/* Loop 1 */}
          <div className="flex items-center">
            <span>🌿 100% Pure Certified Ayurvedic Formulations</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>🚚 Free Shipping on Orders Above ₹499</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>🎁 Flat 10% Off on First Order: Use Code <strong className="text-[#e2b97f]">VEDA10</strong></span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>🛡️ Zero Preservatives & Non-GMO Certified</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>✨ 2 Free Minis on Purchase Above ₹999</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>🌱 Handpicked Directly from Organic Farms</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
          </div>

          {/* Loop 2 (Seamless loop) */}
          <div className="flex items-center">
            <span>🌿 100% Pure Certified Ayurvedic Formulations</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>🚚 Free Shipping on Orders Above ₹499</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>🎁 Flat 10% Off on First Order: Use Code <strong className="text-[#e2b97f]">VEDA10</strong></span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>🛡️ Zero Preservatives & Non-GMO Certified</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>✨ 2 Free Minis on Purchase Above ₹999</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
            <span>🌱 Handpicked Directly from Organic Farms</span>
            <span className="mx-4 sm:mx-6 text-[#64b587] text-[8px]">•</span>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar */}
      <nav 
        className={`w-full px-4 sm:px-8 lg:px-14 py-2 sm:py-3 flex items-center justify-between transition-all duration-300 ${
          isProductPage
            ? 'sticky top-0 z-50 bg-white shadow-sm border-b border-stone-200'
            : isScrolled 
              ? 'fixed top-0 left-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200' 
              : 'absolute top-full left-0 z-40 bg-transparent border-b border-transparent'
        }`}
      >
        {/* Left: Mobile (Hamburger + Search); Desktop (Hamburger + COLLECTIONS) */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button 
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1 text-[#0c382b] hover:opacity-80 transition cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="1" y1="2" x2="21" y2="2"></line>
              <line x1="1" y1="9" x2="21" y2="9"></line>
              <line x1="1" y1="16" x2="21" y2="16"></line>
            </svg>
          </button>

          {/* Search Icon visible on Mobile next to Hamburger (matching reference) */}
          <button 
            type="button" 
            onClick={onSearchClick}
            aria-label="Search" 
            className="sm:hidden p-1 text-[#0c382b] hover:opacity-75 transition cursor-pointer"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7.5"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>

          {/* Desktop COLLECTIONS button */}
          <span 
            onClick={() => setMenuOpen(!menuOpen)}
            className="hidden sm:inline-block text-[#0c382b] text-xs font-bold tracking-[0.2em] uppercase hover:underline underline-offset-4 cursor-pointer"
          >
            COLLECTIONS
          </span>
        </div>

        {/* Center: Brand Name & Logo */}
        <div 
          onClick={onHomeClick}
          className="flex flex-col items-center justify-center cursor-pointer select-none"
        >
          <div className="font-serif text-lg sm:text-2xl font-bold tracking-[0.08em] sm:tracking-wider text-[#0c382b] leading-tight">
            KRIPALAMVEDA
          </div>
          <span className="text-[7.5px] sm:text-[9px] uppercase tracking-[0.28em] text-[#2d6a3f] font-semibold -mt-0.5">
            INDIA
          </span>
        </div>

        {/* Right: Actions (Account + Cart with Badge '1') */}
        <div className="flex items-center gap-2.5 sm:gap-4 text-[#0c382b]">
          {/* Desktop Search Icon */}
          <button 
            type="button" 
            onClick={onSearchClick}
            aria-label="Search" 
            className="hidden sm:block p-1 hover:opacity-75 transition cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7.5"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>

          {/* Account Icon */}
          <button 
            type="button" 
            onClick={onUserAccountClick}
            aria-label="Account" 
            className="p-1 hover:opacity-75 transition cursor-pointer flex items-center justify-center relative"
            title={isUserLoggedIn ? "My Account" : "User Login"}
          >
            {isUserLoggedIn ? (
              <span className="w-6 h-6 rounded-full bg-[#0052cc] text-white font-bold text-[11px] flex items-center justify-center shadow-xs">
                {userInitial || 'U'}
              </span>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4.5"></circle>
                <path d="M5 20c0-3.87 3.13-7 7-7s7 3.13 7 7"></path>
              </svg>
            )}
          </button>

          {/* Shopping Cart Bag with Dynamic Badge */}
          <button 
            type="button" 
            onClick={onCartClick}
            aria-label="Cart" 
            className="p-1 hover:opacity-75 transition cursor-pointer relative"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8z"></path>
              <path d="M9 8V6a3 3 0 0 1 6 0v2"></path>
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#0c382b] text-white rounded-full text-[9px] font-bold flex items-center justify-center shadow-xs animate-scaleIn">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Slide-out Mobile Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity" 
            onClick={() => setMenuOpen(false)} 
          />
          <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto z-10">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                <span className="font-serif font-bold text-lg text-[#0c382b]">Collections</span>
                <button 
                  onClick={() => setMenuOpen(false)} 
                  className="text-stone-500 hover:text-black text-xl p-1 cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <ul className="mt-4 space-y-3.5 text-sm font-medium text-stone-800">
                <li>
                  <button 
                    onClick={() => { onHomeClick?.(); setMenuOpen(false); }} 
                    className="w-full text-left py-1.5 hover:text-[#0b422a] cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { onProductsClick?.(); setMenuOpen(false); }} 
                    className="w-full text-left py-1.5 hover:text-[#0b422a] cursor-pointer"
                  >
                    Product
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { onAboutClick?.(); setMenuOpen(false); }} 
                    className="w-full text-left py-1.5 hover:text-[#0b422a] cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { onConnectClick?.(); setMenuOpen(false); }} 
                    className="w-full text-left py-1.5 hover:text-[#0b422a] cursor-pointer"
                  >
                    Connect
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setMenuOpen(false); onTrackOrderClick ? onTrackOrderClick() : onUserAccountClick?.(); }} 
                    className="w-full text-left py-1.5 hover:text-[#0b422a] cursor-pointer"
                  >
                    Track Order
                  </button>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-stone-200 text-xs text-stone-500">
              © {new Date().getFullYear()} Kripalam Veda India
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Nabaar
