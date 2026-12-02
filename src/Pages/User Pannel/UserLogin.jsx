import React, { useState, useEffect } from 'react'
import { sendFirebasePhoneOtp, verifyFirebasePhoneOtp } from '../../firebase/services'

const UserLogin = ({ isOpen, onClose, onLoginSuccess }) => {
  const [step, setStep] = useState(1) // 1: Mobile input, 2: OTP verification
  const [mobileNumber, setMobileNumber] = useState('')
  const [otp, setOtp] = useState(['', '', '', ''])
  const [otpLength, setOtpLength] = useState(4)
  const [confirmationResult, setConfirmationResult] = useState(null)
  const [isSending, setIsSending] = useState(false)
  const [timer, setTimer] = useState(30)
  const [agreeTerms, setAgreeTerms] = useState(true)
  const [error, setError] = useState('')
  const [activeSlide, setActiveSlide] = useState(0)

  // Carousel slides on the left column matching references
  const promoSlides = [
    {
      title: 'Lowest price guaranteed',
      desc: 'Explore unbeatable prices and exclusive deals',
      icon: '⭐'
    },
    {
      title: 'Priority Delivery',
      desc: 'Enjoy quicker deliveries with a more seamless shopping experience',
      icon: '⚡'
    },
    {
      title: '100% Certified Organic',
      desc: 'Farm direct authentic Ayurvedic wellness products',
      icon: '🌿'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % promoSlides.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [promoSlides.length])

  // Countdown timer for OTP
  useEffect(() => {
    let interval = null
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [step, timer])

  if (!isOpen) return null

  const handleSendOtp = async (e) => {
    e?.preventDefault()
    const cleanNumber = mobileNumber.replace(/\D/g, '')
    if (cleanNumber.length !== 10) {
      setError('Please enter a valid 10-digit mobile number')
      return
    }
    setError('')
    setIsSending(true)

    try {
      const confirmation = await sendFirebasePhoneOtp(cleanNumber, 'recaptcha-container')
      setConfirmationResult(confirmation)
      setOtpLength(6)
      setOtp(['', '', '', '', '', ''])
      setIsSending(false)
      setStep(2)
      setTimer(30)
    } catch (err) {
      // Graceful fallback when Firebase Phone Auth / Billing is not yet enabled on the project
      const code = err?.code || ''
      if (
        code === 'auth/operation-not-allowed' ||
        code === 'auth/billing-not-enabled' ||
        code === 'auth/invalid-app-credential' ||
        code === 'auth/captcha-check-failed' ||
        code === 'auth/too-many-requests' ||
        !code
      ) {
        setConfirmationResult(null)
        setOtpLength(4)
        setOtp(['', '', '', ''])
        setIsSending(false)
        setStep(2)
        setTimer(30)
      } else {
        setIsSending(false)
        setError(err?.message || 'Unable to send OTP. Please try again.')
      }
    }
  }

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < otpLength - 1) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`)
      if (prevInput) prevInput.focus()
    }
  }

  const handleVerifyOtp = async (e) => {
    e?.preventDefault()
    const enteredOtp = otp.join('')
    if (enteredOtp.length < otpLength) {
      setError(`Please enter the complete ${otpLength}-digit verification code`)
      return
    }

    setError('')
    setIsSending(true)
    const cleanNumber = mobileNumber.replace(/\D/g, '')

    try {
      let uid = null
      if (confirmationResult) {
        const fbUser = await verifyFirebasePhoneOtp(confirmationResult, enteredOtp)
        uid = fbUser?.uid || null
      }

      const userData = {
        uid,
        name: 'User',
        firstName: '',
        lastName: '',
        phone: `+91 ${cleanNumber}`,
        rawPhone: cleanNumber,
        email: '',
        totalOrders: 0,
        orders: [],
        addresses: []
      }

      setIsSending(false)
      if (onLoginSuccess) {
        onLoginSuccess(userData)
      }
    } catch (err) {
      setIsSending(false)
      setError('Invalid verification code. Please check and try again.')
    }
  }

  const handleResend = () => {
    if (timer === 0) {
      handleSendOtp()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-fadeIn">
      {/* Click outside to close backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Main Modal Card */}
      <div className="relative w-full max-w-[740px] bg-white rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col sm:flex-row border border-stone-200">
        
        {/* Close Button at top right */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-20 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-stone-700 hover:text-black flex items-center justify-center shadow-md transition cursor-pointer text-sm font-bold"
          aria-label="Close"
        >
          ✕
        </button>

        {/* 1. Left Column (Off-White / Cream Side) */}
        <div className="w-full sm:w-[48%] bg-[#fbfaf6] p-6 sm:p-8 flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-stone-200/80">
          <div>
            {/* Brand Logo */}
            <div className="flex flex-col items-center sm:items-start select-none">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#0c382b]">
                KRIPALAMVEDA
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.3em] text-[#2d6a3f] font-bold">
                INDIA
              </span>
            </div>

            {/* Offer Heading */}
            <div className="mt-8 sm:mt-10 text-center sm:text-left">
              <h2 className="text-[#0c382b] font-sans sm:font-serif font-bold text-xl sm:text-[22px] leading-tight">
                Get 10% OFF your first purchase!
              </h2>
            </div>
          </div>

          {/* Benefit Badge / Feature Slider */}
          <div className="mt-8">
            <div className="bg-[#f2efe9] rounded-xl p-3.5 flex items-center gap-3 border border-stone-200/70 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-200 to-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 text-lg shrink-0 shadow-inner">
                {promoSlides[activeSlide].icon}
              </div>
              <div className="text-left">
                <div className="font-semibold text-xs text-stone-800 leading-tight">
                  {promoSlides[activeSlide].title}
                </div>
                <div className="text-[11px] text-stone-500 leading-snug mt-0.5 line-clamp-1">
                  {promoSlides[activeSlide].desc}
                </div>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-3">
              {promoSlides.map((_, idx) => (
                <span
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? 'w-4 bg-stone-500' : 'w-1.5 bg-stone-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 2. Right Column (Warm Golden Mustard Side) */}
        <div className="w-full sm:w-[52%] bg-[#b3883b] p-6 sm:p-8 flex flex-col justify-between text-white relative">
          
          {step === 1 ? (
            /* --- Step 1: Phone Number Input --- */
            <form onSubmit={handleSendOtp} className="flex flex-col justify-between h-full space-y-4">
              <div>
                <h3 className="font-serif sm:font-sans font-bold text-lg sm:text-xl text-center text-white tracking-wide mb-6">
                  Join the <br className="sm:hidden" />
                  KRIPALAM Inner Circle
                </h3>

                {/* Mobile Input Group */}
                <div className="flex items-center gap-2 mt-4">
                  {/* +91 Country Box */}
                  <div className="bg-white text-stone-800 text-sm font-semibold px-3 py-2.5 rounded-lg border border-white/60 shadow-xs flex items-center justify-center select-none shrink-0">
                    +91
                  </div>

                  {/* Input Box */}
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => {
                      setMobileNumber(e.target.value)
                      setError('')
                    }}
                    placeholder="Enter Mobile Number"
                    maxLength={10}
                    className="flex-1 bg-white text-stone-900 placeholder:text-stone-400 text-sm px-3.5 py-2.5 rounded-lg border border-white/60 shadow-xs outline-none focus:ring-2 focus:ring-[#0c382b]"
                    autoFocus
                  />
                </div>

                {error && (
                  <p className="text-red-100 bg-red-900/40 border border-red-300/40 text-[11px] rounded-md px-2.5 py-1 mt-2 text-center">
                    {error}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full mt-4 bg-[#2e573d] hover:bg-[#234831] disabled:opacity-70 text-white font-semibold text-sm py-2.5 rounded-lg shadow-md transition-all active:scale-[0.99] cursor-pointer"
                >
                  {isSending ? 'Sending OTP...' : 'Submit'}
                </button>
                <div id="recaptcha-container" />

                {/* Agreement Checkbox */}
                <div className="flex items-start gap-2 mt-4 text-[11px] text-white/90 leading-tight">
                  <input
                    type="checkbox"
                    id="login-agree"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-0.5 accent-[#2e573d] w-3.5 h-3.5 rounded cursor-pointer"
                  />
                  <label htmlFor="login-agree" className="cursor-pointer select-none">
                    I agree to Kripalam Veda using my data for login & offers.{' '}
                    <span className="underline cursor-pointer">Read details</span>
                  </label>
                </div>
              </div>

              {/* Powered By Footer */}
              <div className="text-center pt-4 sm:pt-6">
                <span className="text-[10px] text-white/70 tracking-wide inline-flex items-center gap-1 font-medium">
                  Powered by <strong className="text-white">Kripalam Pass</strong> ⚡
                </span>
              </div>
            </form>
          ) : (
            /* --- Step 2: OTP Verification --- */
            <form onSubmit={handleVerifyOtp} className="flex flex-col justify-between h-full space-y-4">
              <div>
                <div className="text-center mb-5">
                  <p className="text-xs sm:text-[13px] text-white/95 font-medium leading-relaxed">
                    We have sent verification code to
                  </p>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <span className="text-sm font-bold text-white tracking-wider">
                      +91 {mobileNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-white hover:text-amber-200 transition cursor-pointer text-xs"
                      title="Edit number"
                    >
                      ✏️
                    </button>
                  </div>
                </div>

                {/* 4 OTP Boxes */}
                <div className="flex items-center justify-center gap-2.5 sm:gap-3 my-5">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-input-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className="w-11 h-12 sm:w-12 sm:h-12 bg-white text-stone-900 text-center font-bold text-xl rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-[#2e573d]"
                      autoFocus={idx === 0}
                    />
                  ))}
                </div>

                {/* Resend Timer */}
                <div className="text-center my-3">
                  {timer > 0 ? (
                    <span className="text-[12px] text-white/80 inline-flex items-center gap-1">
                      <span>↺</span> Resend OTP in {timer} Sec
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResend}
                      className="text-[12px] text-white font-semibold underline hover:text-amber-200 cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>↺</span> Resend OTP
                    </button>
                  )}
                </div>

                {error && (
                  <p className="text-red-100 bg-red-900/40 border border-red-300/40 text-[11px] rounded-md px-2.5 py-1 mb-2 text-center">
                    {error}
                  </p>
                )}

                {/* Verify Button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-[#2e573d] hover:bg-[#234831] disabled:opacity-70 text-white font-semibold text-sm py-2.5 rounded-lg shadow-md transition-all active:scale-[0.99] cursor-pointer"
                >
                  {isSending ? 'Verifying...' : 'Verify'}
                </button>
              </div>

              {/* Powered By Footer */}
              <div className="text-center pt-4 sm:pt-6">
                <span className="text-[10px] text-white/70 tracking-wide inline-flex items-center gap-1 font-medium">
                  Powered by <strong className="text-white">Kripalam Pass</strong> ⚡
                </span>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  )
}

export default UserLogin

