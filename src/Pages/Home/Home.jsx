import React, { useState, useEffect, useRef } from 'react'
import hero1Img from '../../assets/HERO1.png'
import hero1MobileImg from '../../assets/HERO1_mobile.png'
import hero2Img from '../../assets/HERO2.png'
import hero2MobileImg from '../../assets/HERO2_mobile.png'
import hero3Img from '../../assets/HERO3.png'
import hero3MobileImg from '../../assets/HERO3_mobile.png'
import cardAbcHero from '../../assets/card-abc-hero.jpg'
import cardSeabuckthornHero from '../../assets/card-seabuckthorn-hero.jpg'
import Product from '../Product/Product'
import { getOptimizedImageUrl } from '../../services/imagekit'

const allSlides = [
  {
    id: 1,
    hidden: true,
    image: hero1Img,
    mobileImage: hero1MobileImg,
    alt: 'Kripalam Veda Moringa Tablet',
    position: 'left',
    mobilePos: 'object-[83%_bottom]',
    title: 'Pure Moringa™ : A powerful, all-natural supplement for Daily Vitality',
    titleColor: 'text-[#B32378]', // Exact HEX #B32378 requested
    subtitle: 'Clinically researched for complete health & daily immunity support.',
    subtitleColor: 'text-stone-800',
    buttonText: 'SHOP NOW',
    buttonColor: 'bg-[#0b422a] hover:bg-[#072d1c]',
    hasArrow: false,
    buttonShift: '',
    productId: 1,
  },
  {
    id: 2,
    image: hero2Img,
    mobileImage: hero2MobileImg,
    alt: 'Apple Beetroot Carrot Powder - Nature’s Goodness in Every Scoop',
    position: 'right',
    mobilePos: 'object-[20%_bottom]',
    title: 'Nature’s Goodness in Every Scoop - Apple Beetroot Carrot Powder',
    titleColor: 'text-[#0f4229]',
    subtitle: 'A Perfect Blend for a Healthier You',
    subtitleColor: 'text-[#0f4229]',
    buttonText: 'SHOP NOW',
    buttonColor: 'bg-[#0c2e17] hover:bg-[#061e0e]',
    hasArrow: true,
    buttonShift: '',
    productId: 2,
  },
  {
    id: 3,
    image: hero3Img,
    mobileImage: hero3MobileImg,
    alt: 'Kripalam Veda Himalayan Seabuckthorn Juice',
    position: 'right',
    mobilePos: 'object-[30%_bottom]',
    title: 'Wild Himalayan Seabuckthorn™ : Nature’s Ultimate Immunity & Vitality Elixir',
    titleColor: 'text-[#0b422a]',
    subtitle: 'Cold-pressed wild berries packed with rare Omega-7, Vitamin C & 190+ bioactive nutrients for natural glow & vitality.',
    subtitleColor: 'text-[#18181b]',
    buttonText: 'SHOP NOW',
    buttonColor: 'bg-[#0b422a] hover:bg-[#072d1c]',
    hasArrow: true,
    buttonShift: 'sm:ml-8 md:ml-12 lg:ml-16',
    productId: 6,
    whiteBackdrop: true,
  },
]

const slides = allSlides.filter((slide) => !slide.hidden)

// Exact categories matching the uploaded reference style with podium graphics
const categories = [
  {
    id: 1,
    title1: 'Ayurvedic',
    title2: 'Elixirs',
    image: cardSeabuckthornHero,
    alt: 'Kripalam Veda Himalayan Seabuckthorn Juice',
    productId: 6,
  },
  {
    id: 2,
    title1: 'Superfood',
    title2: 'Powders',
    image: cardAbcHero,
    alt: 'Apple Beetroot Carrot Nutrition Powder',
    productId: 2,
  },
  {
    id: 3,
    title1: 'Supplements',
    title2: '',
    image: cardSeabuckthornHero,
    alt: 'Herbal Vitality Supplements',
    productId: 6,
  },
  {
    id: 4,
    title1: 'Metabolic',
    title2: 'Wellness',
    image: cardAbcHero,
    alt: 'Metabolic & Detox Mix',
    productId: 2,
  },
]

const Home = ({ onSelectProduct, products, onAddToCart }) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const categoryScrollRef = useRef(null)

  // Auto-slide hero every 5.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const scrollCategory = (direction) => {
    if (categoryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320
      categoryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <main className="w-full bg-[#fbf9f5]">
      {/* 1. Hero Carousel Section with Smooth Fade (Appear & Disappear) Transition */}
      <section className="relative w-full overflow-hidden bg-[#faf7f2]">
        <div className="grid grid-cols-1 w-full relative overflow-hidden bg-[#faf8f5]">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`col-start-1 row-start-1 w-full h-full relative overflow-hidden transition-opacity duration-1000 ease-in-out ${currentSlide === idx
                ? 'opacity-100 z-10 pointer-events-auto'
                : 'opacity-0 z-0 pointer-events-none'
                }`}
            >
              {/* --- 1. MOBILE VIEW ONLY (< 640px) --- */}
              <div className="sm:hidden w-full aspect-[682/1024] relative overflow-hidden bg-[#faf8f5]">
                {/* 100% Full-bleed width image with optimized vertical mobile scaling */}
                <img
                  src={getOptimizedImageUrl(slide.mobileImage || slide.image, { width: 900 })}
                  alt={slide.alt}
                  className="w-full h-full select-none block object-cover object-top"
                />

                {/* Soft natural mobile glow behind text */}
                <div className="absolute top-0 left-0 right-0 h-[50%] bg-gradient-to-b from-[#faf8f5]/85 via-[#faf8f5]/55 to-transparent pointer-events-none z-10" />

                {/* Mobile Text & Pills */}
                <div className="absolute inset-0 flex flex-col justify-between pt-[66px] pb-3.5 px-4 pointer-events-none z-20">
                  <div className="w-full text-center flex flex-col items-center pointer-events-auto">
                    {slide.id === 2 ? (
                      /* --- EXACT BESPOKE DESIGN FOR SLIDE 2 (ABC POWDER) MOBILE MATCHING SLIDE 3 QUALITY --- */
                      <div className="relative z-10 w-full flex flex-col items-center">
                        {/* Soft white mobile backdrop glow */}
                        <div
                          className="absolute -inset-3 rounded-3xl pointer-events-none -z-10"
                          style={{
                            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.85) 60%, transparent 100%)',
                            filter: 'blur(6px)'
                          }}
                        />

                        <svg className="w-6 h-6 text-[#226325] mx-auto mb-0.5 drop-shadow-xs" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
                        </svg>

                        <h1 className="font-serif text-[20px] font-bold text-[#0f4229] leading-tight tracking-tight">
                          Nature’s Goodness
                        </h1>

                        <div className="mt-1">
                          <div className="inline-block px-5 py-0.5 rounded-full bg-gradient-to-r from-[#ff8c00] via-[#f97316] to-[#ea580c] shadow-[0_3px_12px_rgba(234,88,12,0.35)]">
                            <span className="font-serif font-bold text-white text-[16px] tracking-tight">
                              in Every Scoop
                            </span>
                          </div>
                        </div>

                        <div className="w-full flex items-center justify-center gap-2 my-1.5 max-w-[280px]">
                          <div className="h-[1px] flex-1 bg-[#0f4229]/45" />
                          <span className="text-[10px] font-bold text-[#0f4229] whitespace-nowrap">
                            Apple • Beetroot • Carrot Powder
                          </span>
                          <div className="h-[1px] flex-1 bg-[#0f4229]/45" />
                        </div>

                        {/* 3 icons with vertical dividers */}
                        <div className="flex items-center justify-center gap-3 my-0.5">
                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full border-[1.5px] border-[#166534] bg-white/85 flex items-center justify-center shadow-2xs">
                              <svg className="w-3.5 h-3.5 text-[#166534]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <line x1="12" y1="8" x2="12" y2="14" /><line x1="9" y1="11" x2="15" y2="11" />
                              </svg>
                            </div>
                            <span className="text-[8.5px] font-bold text-[#0f4229] mt-0.5 leading-tight">Stronger<br />Immunity</span>
                          </div>

                          <div className="h-7 w-[1px] bg-[#0f4229]/25" />

                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full border-[1.5px] border-[#166534] bg-white/85 flex items-center justify-center shadow-2xs">
                              <svg className="w-3.5 h-3.5 text-[#166534]" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                              </svg>
                            </div>
                            <span className="text-[8.5px] font-bold text-[#0f4229] mt-0.5 leading-tight">More<br />Energy</span>
                          </div>

                          <div className="h-7 w-[1px] bg-[#0f4229]/25" />

                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full border-[1.5px] border-[#166534] bg-white/85 flex items-center justify-center shadow-2xs">
                              <svg className="w-3.5 h-3.5 text-[#166534]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 7.65l.78.77L12 20.66l7.65-7.66.78-.77a5.4 5.4 0 0 0 0-7.65z" />
                                <polyline points="7 12 9 12 10.5 9 13.5 15 15 12 17 12" />
                              </svg>
                            </div>
                            <span className="text-[8.5px] font-bold text-[#0f4229] mt-0.5 leading-tight">Better<br />Wellness</span>
                          </div>
                        </div>

                        <p className="text-[10px] font-bold text-[#0f4229] mt-1">
                          A Perfect Blend for a Healthier You
                        </p>

                        <div className="mt-2">
                          <button
                            type="button"
                            onClick={() => {
                              const fullProd = products?.find((p) => p.id === slide.productId)
                              onSelectProduct && onSelectProduct(fullProd || { id: slide.productId || 1, name: slide.title, image: slide.image })
                            }}
                            className="bg-[#0c2e17] hover:bg-[#061e0e] active:scale-[0.98] text-white text-[10px] font-bold tracking-[0.2em] uppercase px-6 py-1.5 rounded-full border border-[#20572b] shadow-md cursor-pointer transition inline-flex items-center gap-1.5"
                          >
                            <span>SHOP NOW</span>
                            <span>&gt;</span>
                          </button>
                        </div>
                      </div>
                    ) : slide.id === 3 ? (
                      /* --- EXACT BESPOKE DESIGN FOR SLIDE 3 (SEABUCKTHORN) MOBILE MATCHING MOCKUP --- */
                      <div className="relative z-10 w-full flex flex-col items-center">
                        {/* Soft white mobile backdrop glow */}
                        <div
                          className="absolute -inset-3 rounded-3xl pointer-events-none -z-10"
                          style={{
                            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.85) 60%, transparent 100%)',
                            filter: 'blur(6px)'
                          }}
                        />

                        <div className="flex items-center justify-center gap-1.5">
                          <span className="font-serif text-[18px] xs:text-[20px] font-bold text-[#0f4229] leading-tight">
                            Wild Himalayan
                          </span>
                          <svg className="w-5 h-5 text-[#2f7a22]" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
                          </svg>
                        </div>

                        <div className="mt-1">
                          <div className="inline-block px-5 py-0.5 rounded-full bg-gradient-to-r from-[#ff8c00] via-[#f97316] to-[#ea580c] shadow-sm">
                            <span className="font-serif font-bold text-white text-[15px] xs:text-[17px]">
                              Seabuckthorn™ :
                            </span>
                          </div>
                        </div>

                        <h2 className="font-serif text-[16px] xs:text-[17px] font-bold text-[#0f4229] leading-tight mt-1">
                          Nature’s Ultimate Immunity & Vitality Elixir
                        </h2>

                        {/* Leaf divider */}
                        <div className="flex items-center justify-center gap-2.5 my-1.5 max-w-[220px] mx-auto">
                          <div className="h-[1px] flex-1 bg-[#a35e29]/40" />
                          <svg className="w-3.5 h-3.5 text-[#386923]" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
                          </svg>
                          <div className="h-[1px] flex-1 bg-[#a35e29]/40" />
                        </div>

                        {/* 3 icons with vertical dividers */}
                        <div className="flex items-center justify-center gap-3 my-1">
                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full border border-[#166534] bg-white/75 flex items-center justify-center">
                              <svg className="w-3.5 h-3.5 text-[#166534]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <line x1="12" y1="8" x2="12" y2="14" /><line x1="9" y1="11" x2="15" y2="11" />
                              </svg>
                            </div>
                            <span className="text-[8.5px] font-bold text-[#0f4229] mt-0.5 leading-tight">Immunity</span>
                          </div>

                          <div className="h-6 w-[1px] bg-[#0f4229]/25" />

                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full border border-[#166534] bg-white/75 flex items-center justify-center">
                              <svg className="w-3.5 h-3.5 text-[#166534]" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                              </svg>
                            </div>
                            <span className="text-[8.5px] font-bold text-[#0f4229] mt-0.5 leading-tight">Energy</span>
                          </div>

                          <div className="h-6 w-[1px] bg-[#0f4229]/25" />

                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full border border-[#166534] bg-white/75 flex items-center justify-center">
                              <svg className="w-3.5 h-3.5 text-[#166534]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 7.65l.78.77L12 20.66l7.65-7.66.78-.77a5.4 5.4 0 0 0 0-7.65z" />
                              </svg>
                            </div>
                            <span className="text-[8.5px] font-bold text-[#0f4229] mt-0.5 leading-tight">Wellness</span>
                          </div>
                        </div>

                        <p className="text-[9.5px] xs:text-[10px] font-semibold text-stone-800 italic mt-0.5 max-w-[280px]">
                          Cold-pressed wild berries packed with rare Omega-7, Vitamin C & 190+ bioactive nutrients.
                        </p>

                        <div className="mt-2">
                          <button
                            type="button"
                            onClick={() => {
                              const fullProd = products?.find((p) => p.id === slide.productId)
                              onSelectProduct && onSelectProduct(fullProd || { id: slide.productId || 1, name: slide.title, image: slide.image })
                            }}
                            className="bg-[#0c2e17] hover:bg-[#061e0e] active:scale-[0.98] text-white text-[10px] font-bold tracking-[0.2em] uppercase px-6 py-2 rounded-full border border-[#20572b] shadow-sm cursor-pointer transition inline-flex items-center gap-1"
                          >
                            <span>SHOP NOW</span>
                            <span>&gt;</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h1 className={`font-serif text-[18px] xs:text-[20px] font-bold ${slide.titleColor} leading-[1.25] tracking-tight max-w-[320px]`}>
                          {slide.title}
                        </h1>
                        <p className={`mt-1.5 text-[11.5px] xs:text-xs font-semibold ${slide.subtitleColor} leading-snug max-w-[280px]`}>
                          {slide.subtitle}
                        </p>
                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() => {
                              const fullProd = products?.find((p) => p.id === slide.productId)
                              onSelectProduct && onSelectProduct(fullProd || { id: slide.productId || 1, name: slide.title, image: slide.image })
                            }}
                            className="bg-[#0b422a] hover:bg-[#072d1c] active:scale-[0.98] text-white text-[10.5px] font-bold tracking-[0.2em] uppercase px-6 py-2 shadow-sm cursor-pointer transition"
                          >
                            {slide.buttonText}
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Numbered Carousel Pills (1, 2, 3) */}
                  <div className="w-full flex justify-end pr-1 pointer-events-auto">
                    <div className="flex items-center gap-1.5 z-20">
                      {slides.map((_, pIdx) => (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setCurrentSlide(pIdx)
                          }}
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-all cursor-pointer ${currentSlide === pIdx
                            ? 'bg-white text-stone-900 shadow-md ring-2 ring-white scale-105'
                            : 'bg-black/35 backdrop-blur-xs text-white border border-white/70 hover:bg-black/55'
                            }`}
                          aria-label={`Go to slide ${pIdx + 1}`}
                        >
                          {pIdx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* --- 2. DESKTOP VIEW ONLY (>= 640px): 100% Full Uncropped Original Banner --- */}
              <div className="hidden sm:block w-full relative">
                <img
                  src={getOptimizedImageUrl(slide.image, { width: 1600 })}
                  alt={slide.alt}
                  className="w-full h-auto select-none block object-contain object-bottom"
                />

                {/* Radiant Sunlit White Glow for Slide 2 and Slide 3 matching exact reference images */}
                {(slide.id === 2 || slide.id === 3) && (
                  <div
                    className="absolute pointer-events-none z-0"
                    style={{
                      top: '0%',
                      right: '0%',
                      width: '56%',
                      height: '100%',
                      background: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.92) 36%, rgba(255,255,255,0.50) 65%, rgba(255,255,255,0) 85%)',
                      filter: 'blur(8px)'
                    }}
                  />
                )}

                <div className="absolute inset-0 flex items-center pointer-events-none">
                  <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-16 sm:pt-20 md:pt-24 flex justify-between pointer-events-auto">
                    {slide.position === 'right' && (
                      <div className="hidden lg:block lg:w-[46%] xl:w-[48%] pointer-events-none" />
                    )}

                    <div
                      className={`w-full relative z-10 ${slide.position === 'right'
                        ? 'lg:w-[54%] xl:w-[52%] lg:pl-6 xl:pl-8 text-center'
                        : 'max-w-[85%] xs:max-w-[70%] sm:max-w-md md:max-w-lg lg:max-w-xl text-left'
                        }`}
                    >
                      {slide.id === 2 ? (
                        /* --- EXACT BESPOKE DESIGN FOR SLIDE 2 (ABC POWDER) MATCHING CLIENT MOCKUP --- */
                        <div className="w-full flex flex-col items-center text-center relative">
                          {/* Soft white backdrop glow right behind the text */}
                          <div
                            className="absolute -inset-6 sm:-inset-10 rounded-full pointer-events-none -z-10"
                            style={{
                              background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 45%, rgba(255,255,255,0.4) 70%, transparent 100%)',
                              filter: 'blur(10px)'
                            }}
                          />
                          {/* Top Green Leaves Motif */}
                          <div className="mb-1 sm:mb-2">
                            <svg className="w-10 h-10 sm:w-12 sm:h-12 text-[#226325] mx-auto drop-shadow-xs" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
                            </svg>
                          </div>

                          {/* Line 1: Nature’s Goodness */}
                          <h1 className="font-serif text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] font-bold text-[#0f4229] leading-[1.08] tracking-tight">
                            Nature’s Goodness
                          </h1>

                          {/* Line 2: Orange Gradient Pill Badge - in Every Scoop */}
                          <div className="mt-2 sm:mt-3">
                            <div className="inline-block px-8 sm:px-11 py-1 sm:py-2 rounded-full bg-gradient-to-r from-[#ff8c00] via-[#f97316] to-[#ea580c] shadow-[0_4px_16px_rgba(234,88,12,0.38)]">
                              <span className="font-serif font-bold text-white text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] tracking-tight">
                                in Every Scoop
                              </span>
                            </div>
                          </div>

                          {/* Flanking lines: Apple • Beetroot • Carrot Powder */}
                          <div className="w-full flex items-center justify-center gap-3 my-3.5 sm:my-4 max-w-[340px] sm:max-w-[420px]">
                            <div className="h-[1.5px] flex-1 bg-[#0f4229]/45" />
                            <span className="text-xs sm:text-sm md:text-[15px] font-bold text-[#0f4229] tracking-wide whitespace-nowrap">
                              Apple • Beetroot • Carrot Powder
                            </span>
                            <div className="h-[1.5px] flex-1 bg-[#0f4229]/45" />
                          </div>

                          {/* Three Circular Feature Icons Row */}
                          <div className="flex items-start justify-center gap-5 sm:gap-8 my-1.5 sm:my-2.5">
                            {/* Icon 1: Stronger Immunity */}
                            <div className="flex flex-col items-center text-center">
                              <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full border-2 border-[#166534] bg-white/75 backdrop-blur-xs flex items-center justify-center shadow-xs">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#166534]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                  <line x1="12" y1="8" x2="12" y2="14" />
                                  <line x1="9" y1="11" x2="15" y2="11" />
                                </svg>
                              </div>
                              <span className="block text-[11px] sm:text-xs font-bold text-[#0f4229] leading-tight mt-1.5">
                                Stronger<br />Immunity
                              </span>
                            </div>

                            {/* Icon 2: More Energy */}
                            <div className="flex flex-col items-center text-center">
                              <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full border-2 border-[#166534] bg-white/75 backdrop-blur-xs flex items-center justify-center shadow-xs">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#166534]" viewBox="0 0 24 24" fill="currentColor">
                                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                              </div>
                              <span className="block text-[11px] sm:text-xs font-bold text-[#0f4229] leading-tight mt-1.5">
                                More<br />Energy
                              </span>
                            </div>

                            {/* Icon 3: Better Wellness */}
                            <div className="flex flex-col items-center text-center">
                              <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full border-2 border-[#166534] bg-white/75 backdrop-blur-xs flex items-center justify-center shadow-xs">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#166534]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 7.65l.78.77L12 20.66l7.65-7.66.78-.77a5.4 5.4 0 0 0 0-7.65z" />
                                  <polyline points="7 12 9 12 10.5 9 13.5 15 15 12 17 12" />
                                </svg>
                              </div>
                              <span className="block text-[11px] sm:text-xs font-bold text-[#0f4229] leading-tight mt-1.5">
                                Better<br />Wellness
                              </span>
                            </div>
                          </div>

                          {/* Tagline: A Perfect Blend for a Healthier You */}
                          <p className="text-xs sm:text-sm md:text-[15px] font-bold text-[#0f4229] mt-2 sm:mt-3">
                            A Perfect Blend for a Healthier You
                          </p>

                          {/* Pill CTA Button */}
                          <div className="mt-4 sm:mt-5">
                            <button
                              type="button"
                              onClick={() => {
                                const fullProd = products?.find((p) => p.id === slide.productId)
                                onSelectProduct && onSelectProduct(fullProd || { id: slide.productId || 1, name: slide.title, image: slide.image })
                              }}
                              className="bg-[#0c2e17] hover:bg-[#061e0e] active:scale-[0.98] text-white text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.2em] uppercase px-8 sm:px-11 py-2.5 sm:py-3 rounded-full border-2 border-[#225c2d] transition-all duration-200 shadow-md hover:shadow-xl cursor-pointer inline-flex items-center gap-2"
                            >
                              <span>SHOP NOW</span>
                              <svg className="w-3.5 h-3.5 -mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ) : slide.id === 3 ? (
                        /* --- EXACT BESPOKE DESIGN FOR SLIDE 3 (SEABUCKTHORN) MATCHING CLIENT MOCKUP --- */
                        <div className="w-full flex flex-col items-center text-center relative">
                          {/* Soft white backdrop glow right behind the text */}
                          <div
                            className="absolute -inset-6 sm:-inset-10 rounded-full pointer-events-none -z-10"
                            style={{
                              background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 45%, rgba(255,255,255,0.4) 70%, transparent 100%)',
                              filter: 'blur(10px)'
                            }}
                          />

                          {/* Top: Wild Himalayan with green leaf motif */}
                          <div className="flex items-center justify-center gap-2 sm:gap-2.5">
                            <span className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0f4229] tracking-tight">
                              Wild Himalayan
                            </span>
                            <svg className="w-8 h-8 sm:w-10 sm:h-10 text-[#2f7a22] drop-shadow-xs" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
                            </svg>
                          </div>

                          {/* Orange Gradient Pill Badge - Seabuckthorn™ : */}
                          <div className="mt-1 sm:mt-1.5">
                            <div className="inline-block px-7 sm:px-10 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-[#ff8c00] via-[#f97316] to-[#ea580c] shadow-[0_4px_16px_rgba(234,88,12,0.38)]">
                              <span className="font-serif font-bold text-white text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] tracking-tight">
                                Seabuckthorn™ :
                              </span>
                            </div>
                          </div>

                          {/* Centered Heading: Nature’s Ultimate Immunity & Vitality Elixir */}
                          <h2 className="font-serif text-2xl sm:text-3xl md:text-[36px] lg:text-[40px] font-bold text-[#0f4229] leading-[1.12] tracking-tight mt-1.5 sm:mt-2">
                            <span className="block">Nature’s Ultimate</span>
                            <span className="block mt-0.5">Immunity & Vitality</span>
                            <span className="block mt-0.5">Elixir</span>
                          </h2>

                          {/* Leaf Divider Line */}
                          <div className="w-full flex items-center justify-center gap-3 my-2.5 sm:my-3 max-w-[260px] sm:max-w-[320px]">
                            <div className="h-[1.5px] flex-1 bg-[#8c5a2b]/40" />
                            <svg className="w-4 h-4 text-[#2f7a22]" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
                            </svg>
                            <div className="h-[1.5px] flex-1 bg-[#8c5a2b]/40" />
                          </div>

                          {/* Three Circular Feature Icons with Vertical Dividers */}
                          <div className="flex items-center justify-center gap-4 sm:gap-6 my-2 sm:my-3">
                            {/* Feature 1: Stronger Immunity */}
                            <div className="flex flex-col items-center text-center">
                              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#166534] bg-white/80 backdrop-blur-xs flex items-center justify-center shadow-xs">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#166534]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                  <line x1="12" y1="8" x2="12" y2="16" />
                                  <line x1="8" y1="12" x2="16" y2="12" />
                                </svg>
                              </div>
                              <span className="block text-[11px] sm:text-xs font-bold text-[#0f4229] leading-tight mt-1.5">
                                Stronger<br />Immunity
                              </span>
                            </div>

                            {/* Vertical Divider */}
                            <div className="h-10 sm:h-12 w-[1.5px] bg-[#0f4229]/25" />

                            {/* Feature 2: More Energy */}
                            <div className="flex flex-col items-center text-center">
                              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#166534] bg-white/80 backdrop-blur-xs flex items-center justify-center shadow-xs">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#166534]" viewBox="0 0 24 24" fill="currentColor">
                                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                              </div>
                              <span className="block text-[11px] sm:text-xs font-bold text-[#0f4229] leading-tight mt-1.5">
                                More<br />Energy
                              </span>
                            </div>

                            {/* Vertical Divider */}
                            <div className="h-10 sm:h-12 w-[1.5px] bg-[#0f4229]/25" />

                            {/* Feature 3: Better Wellness */}
                            <div className="flex flex-col items-center text-center">
                              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#166534] bg-white/80 backdrop-blur-xs flex items-center justify-center shadow-xs">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#166534]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 7.65l.78.77L12 20.66l7.65-7.66.78-.77a5.4 5.4 0 0 0 0-7.65z" />
                                  <polyline points="7 12 9 12 10.5 9 13.5 15 15 12 17 12" />
                                </svg>
                              </div>
                              <span className="block text-[11px] sm:text-xs font-bold text-[#0f4229] leading-tight mt-1.5">
                                Better<br />Wellness
                              </span>
                            </div>
                          </div>

                          {/* Subtitle / Product description */}
                          <p className="text-xs sm:text-sm md:text-[14.5px] text-stone-800 font-medium leading-snug max-w-[460px] text-center mt-1 sm:mt-1.5">
                            Cold-pressed wild berries packed with rare Omega-7, Vitamin C & 190+ bioactive nutrients for natural glow & vitality.
                          </p>

                          {/* Pill CTA Button */}
                          <div className="mt-3.5 sm:mt-4.5">
                            <button
                              type="button"
                              onClick={() => {
                                const fullProd = products?.find((p) => p.id === slide.productId)
                                onSelectProduct && onSelectProduct(fullProd || { id: slide.productId || 1, name: slide.title, image: slide.image })
                              }}
                              className="bg-[#0c2e17] hover:bg-[#061e0e] active:scale-[0.98] text-white text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.2em] uppercase px-8 sm:px-11 py-2.5 sm:py-3 rounded-full border-2 border-[#225c2d] transition-all duration-200 shadow-md hover:shadow-xl cursor-pointer inline-flex items-center gap-2"
                            >
                              <span>SHOP NOW</span>
                              <svg className="w-3.5 h-3.5 -mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className={slide.whiteBackdrop ? 'bg-white/80 md:bg-transparent backdrop-blur-xs md:backdrop-blur-none p-4 sm:p-6 md:p-0 rounded-2xl' : ''}>
                          <h1
                            className={`font-serif text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold ${slide.titleColor} leading-[1.18] tracking-tight`}
                          >
                            {slide.title}
                          </h1>

                          <p
                            className={`mt-2.5 sm:mt-3 md:mt-4 text-xs sm:text-base md:text-lg ${slide.subtitleColor} font-medium`}
                          >
                            {slide.subtitle}
                          </p>

                          <div className="mt-4 sm:mt-6 md:mt-7">
                            <button
                              type="button"
                              onClick={() => {
                                const fullProd = products?.find((p) => p.id === slide.productId)
                                onSelectProduct && onSelectProduct(fullProd || { id: slide.productId || 1, name: slide.title, image: slide.image })
                              }}
                              className={`${slide.buttonColor} ${slide.buttonShift} active:scale-[0.98] text-white text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.2em] uppercase px-6 sm:px-8 py-2.5 sm:py-3 transition-all duration-200 shadow-sm hover:shadow cursor-pointer inline-flex items-center gap-2`}
                            >
                              <span>{slide.buttonText}</span>
                              {slide.hasArrow && (
                                <svg
                                  className="w-3.5 h-3.5 -mr-1"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Desktop Navigation Arrows (hidden on mobile) */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="hidden sm:flex absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/70 hover:bg-white text-[#0b422a] shadow-md backdrop-blur-sm items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer z-30"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Slide"
          className="hidden sm:flex absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/70 hover:bg-white text-[#0b422a] shadow-md backdrop-blur-sm items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer z-30"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Desktop Carousel Dots (hidden on mobile since mobile has 1, 2, 3 buttons) */}
        <div className="hidden sm:flex absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 items-center gap-2 z-30 bg-black/15 backdrop-blur-xs px-2.5 py-1.5 rounded-full">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${currentSlide === idx
                ? 'w-6 h-2 bg-[#0b422a]'
                : 'w-2 h-2 bg-white/80 hover:bg-white'
                }`}
            />
          ))}
        </div>
      </section>

      {/* Golden Running News Ticker Bar (Right to Left) */}
      <div className="w-full bg-[#a68246] text-white py-2.5 sm:py-3 overflow-hidden select-none border-y border-[#917036]/30 shadow-2xs">
        <div className="animate-ticker flex items-center whitespace-nowrap text-xs sm:text-sm font-medium tracking-wide">
          {/* First loop */}
          <div className="flex items-center">
            <span>🌿 100% Certified Organic Ingredients</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>⭐ 2,50,000+ 4.9 Star Ratings</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>🌱 Directly Sourced From Certified Farms</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>✨ 100% Pure Chemical-Free Formulations</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>🔬 Clinically Researched Ayurvedic Wellness</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>💚 5 Million+ Happy Customers Worldwide</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>🛡️ Zero Preservatives & Non-GMO Verified</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>📦 Fast & Free Shipping Across India</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
          </div>

          {/* Seamless duplicate loop */}
          <div className="flex items-center">
            <span>🌿 100% Certified Organic Ingredients</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>⭐ 2,50,000+ 4.9 Star Ratings</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>🌱 Directly Sourced From Certified Farms</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>✨ 100% Pure Chemical-Free Formulations</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>🔬 Clinically Researched Ayurvedic Wellness</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>💚 5 Million+ Happy Customers Worldwide</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>🛡️ Zero Preservatives & Non-GMO Verified</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
            <span>📦 Fast & Free Shipping Across India</span>
            <span className="mx-4 sm:mx-6 text-white/70">•</span>
          </div>
        </div>
      </div>

      {/* 2. Shop by Category Section - Exactly matching the uploaded cards design with full podium graphics */}
      <section className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-14 relative bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#7d6744] uppercase">
              Something for Everyone
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#9b7a42] mt-2 tracking-tight">
              Shop by Category
            </h2>
          </div>

          {/* Carousel Wrapper */}
          <div className="relative group/carousel">
            {/* Scroll Left Button */}
            <button
              type="button"
              onClick={() => scrollCategory('left')}
              aria-label="Scroll left"
              className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-gray-800 shadow-lg border border-stone-200/80 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer z-20 hover:bg-[#0b422a] hover:text-white"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Scroll Right Button */}
            <button
              type="button"
              onClick={() => scrollCategory('right')}
              aria-label="Scroll right"
              className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-gray-800 shadow-lg border border-stone-200/80 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer z-20 hover:bg-[#0b422a] hover:text-white"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            {/* Cards Horizontal Track */}
            <div
              ref={categoryScrollRef}
              className="flex items-stretch gap-5 sm:gap-7 overflow-x-auto no-scrollbar scroll-smooth px-2 py-4"
            >
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => {
                    const fullProd = products?.find((p) => p.id === cat.productId)
                    onSelectProduct && onSelectProduct(fullProd || { id: cat.productId || 2, name: cat.alt, image: cat.image })
                  }}
                  className="flex-shrink-0 w-[240px] sm:w-[265px] md:w-[285px] h-[390px] sm:h-[430px] md:h-[450px] rounded-[24px] sm:rounded-[28px] overflow-hidden relative p-5 sm:p-6 flex flex-col justify-between border border-[#e2d6c3] shadow-xs hover:shadow-xl transition-all duration-500 group cursor-pointer hover:-translate-y-2 select-none"
                >
                  {/* Full Card Background Podium Image */}
                  <img
                    src={getOptimizedImageUrl(cat.image, { width: 700 })}
                    alt={cat.alt}
                    className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Top-Left Content: Title, Line, and Circle Arrow Button */}
                  <div className="z-10 text-left relative">
                    <h3 className="font-serif font-bold text-xl sm:text-[23px] text-[#0b3e2a] leading-[1.15] tracking-tight">
                      <span>{cat.title1}</span>
                      {cat.title2 && <span className="block">{cat.title2}</span>}
                    </h3>

                    {/* Small Accent Underline */}
                    <div className="w-6 h-[2px] bg-[#0b3e2a] mt-2 mb-3" />

                    {/* Circular Dark Green Arrow Button */}
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0b3e2a] text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#07241b] shadow-sm">
                      <svg
                        className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop by Product Section */}
      <Product
        products={products}
        onSelectProduct={onSelectProduct}
        onAddToCart={onAddToCart}
      />

      {/* 4. Ayurvedic Purity Features */}
      <section className="w-full py-16 bg-white border-t border-amber-100/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.2em] text-[#0b422a] uppercase">Ayurvedic Purity</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              Pure Ingredients, Powered by Nature
            </h2>
            <p className="text-gray-600 mt-3 text-sm sm:text-base">
              Experience authentic Ayurvedic wellness backed by modern science.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <div className="bg-[#faf7f2] p-6 rounded-lg shadow-2xs border border-gray-100 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#0b422a]/10 text-[#0b422a] flex items-center justify-center font-bold text-lg mb-4">
                🌿
              </div>
              <h3 className="font-serif font-bold text-lg text-gray-900">100% Organic</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2">Hand-picked natural herbs directly from certified farms.</p>
            </div>

            <div className="bg-[#faf7f2] p-6 rounded-lg shadow-2xs border border-gray-100 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#0b422a]/10 text-[#0b422a] flex items-center justify-center font-bold text-lg mb-4">
                🔬
              </div>
              <h3 className="font-serif font-bold text-lg text-gray-900">Clinically Tested</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2">Scientifically formulated for maximum bioavailability.</p>
            </div>

            <div className="bg-[#faf7f2] p-6 rounded-lg shadow-2xs border border-gray-100 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#0b422a]/10 text-[#0b422a] flex items-center justify-center font-bold text-lg mb-4">
                ✨
              </div>
              <h3 className="font-serif font-bold text-lg text-gray-900">Zero Additives</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2">No artificial colors, preservatives, or synthetic fillers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Real Customer Transformation Reviews */}
      <section className="w-full py-16 sm:py-20 bg-[#faf8f5] border-t border-stone-200/80">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-[#a68246] uppercase">
              Real Experiences
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0c382b] mt-2">
              Loved by 2,50,000+ Wellness Enthusiasts
            </h2>
            <div className="flex items-center justify-center gap-1 mt-3">
              <span className="text-amber-400 text-lg">★★★★★</span>
              <span className="text-xs font-bold text-stone-700 ml-1.5">4.9 / 5 Overall Rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-xs border border-stone-200/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-amber-400 text-sm">★★★★★</span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Verified Buyer
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-stone-900 mb-2">
                  "Noticeable energy difference in 2 weeks"
                </h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  I started taking Kripalam Moringa tablets every morning with lukewarm water. The lethargy after lunch is completely gone, and my digestion feels remarkably lighter.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                <div>
                  <strong className="text-stone-900 block font-semibold">Dr. Shalini Mehta</strong>
                  <span className="text-stone-400 text-[11px]">New Delhi • Bought Moringa Tablet</span>
                </div>
                <span className="text-emerald-600 text-base">✓</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xs border border-stone-200/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-amber-400 text-sm">★★★★★</span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Verified Buyer
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-stone-900 mb-2">
                  "ABC Powder tastes real, no artificial sweet taste"
                </h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  Most market ABC powders have maltodextrin. Kripalam Veda is 100% pure beetroot, carrot and apple. My skin glow has visibly improved in 30 days.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                <div>
                  <strong className="text-stone-900 block font-semibold">Rajesh Narang</strong>
                  <span className="text-stone-400 text-[11px]">Bengaluru • Bought ABC Powder</span>
                </div>
                <span className="text-emerald-600 text-base">✓</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xs border border-stone-200/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-amber-400 text-sm">★★★★★</span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Verified Buyer
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-stone-900 mb-2">
                  "Vedic authenticity backed by clinical purity"
                </h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                  As an Ayurvedic practitioner, finding formulations without heavy metal contamination is rare. Kripalam Veda provides genuine lab transparency.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                <div>
                  <strong className="text-stone-900 block font-semibold">Vaidya Anand Joshi</strong>
                  <span className="text-stone-400 text-[11px]">Pune • Holistic Consultant</span>
                </div>
                <span className="text-emerald-600 text-base">✓</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
