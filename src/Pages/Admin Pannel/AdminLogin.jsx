import React, { useState } from 'react'

const AdminLogin = ({ onLoginSuccess, onBackToStore }) => {
  const [email, setEmail] = useState('admin@kripalamveda.com')
  const [password, setPassword] = useState('admin123')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    setTimeout(() => {
      // Validate credentials
      if (email.trim() === 'admin@kripalamveda.com' && password === 'admin123') {
        setIsLoading(false)
        onLoginSuccess()
      } else {
        setIsLoading(false)
        setError('Invalid credentials! Use demo credentials: admin@kripalamveda.com / admin123')
      }
    }, 600)
  }

  return (
    <div className="min-h-screen w-full bg-[#fbf9f5] flex flex-col justify-between font-sans selection:bg-[#0b422a] selection:text-white">
      {/* Top Bar with Back to Store */}
      <header className="w-full bg-[#07241a] border-b border-[#0e4030] px-5 sm:px-10 py-3.5 flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌿</span>
          <span className="font-serif font-bold text-lg tracking-wider text-white">
            KRIPALAM<span className="text-[#d4af37]">VEDA</span>
          </span>
          <span className="text-[10px] uppercase tracking-widest bg-[#0e4432] text-emerald-300 px-2 py-0.5 rounded font-mono border border-[#1b5c45] ml-2">
            Admin Portal
          </span>
        </div>

        <button
          type="button"
          onClick={onBackToStore}
          className="text-xs text-stone-300 hover:text-white flex items-center gap-1.5 transition cursor-pointer hover:underline"
        >
          <span>←</span> Back to Store
        </button>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden">
          {/* Top Banner */}
          <div className="bg-[#0b422a] text-white p-6 sm:p-8 text-center relative">
            <div className="w-14 h-14 rounded-full bg-[#0e4d38] border-2 border-[#d4af37] mx-auto flex items-center justify-center text-2xl shadow-md">
              🔐
            </div>
            <h2 className="font-serif text-2xl font-bold mt-3 tracking-tight">
              Admin Login
            </h2>
            <p className="text-xs text-emerald-200/90 mt-1">
              Authorized Personnel Access Only
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2 animate-shake">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Admin Email ID
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@kripalamveda.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0b422a] focus:ring-1 focus:ring-[#0b422a] transition bg-stone-50/50"
                />
                <span className="absolute right-3 top-2.5 text-stone-400 text-sm">✉️</span>
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0b422a] focus:ring-1 focus:ring-[#0b422a] transition bg-stone-50/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 text-xs cursor-pointer"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Remember & Demo Hint */}
            <div className="flex items-center justify-between text-xs text-stone-500 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-[#0b422a] rounded" />
                <span>Keep me signed in</span>
              </label>
              <span className="text-[#a68246] hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 bg-[#0b422a] hover:bg-[#072d1c] active:scale-[0.99] text-white text-xs sm:text-sm font-bold tracking-widest uppercase rounded-lg shadow-md transition cursor-pointer flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                  <span>Authenticating...</span>
                </>
              ) : (
                <span>Access Dashboard →</span>
              )}
            </button>

            {/* Demo Credentials Box */}
            <div className="mt-5 p-3 rounded-lg bg-[#faf7f2] border border-amber-200/70 text-xs text-stone-600">
              <div className="flex items-center justify-between font-bold text-[#0c382b] mb-1">
                <span>🔑 Demo Admin Credentials:</span>
                <span className="text-[10px] bg-emerald-100 text-[#0b422a] px-1.5 py-0.5 rounded font-mono">Pre-filled</span>
              </div>
              <p className="font-mono text-[11px] text-stone-600">
                Email: <strong>admin@kripalamveda.com</strong><br />
                Password: <strong>admin123</strong>
              </p>
            </div>
          </form>
        </div>
      </main>

      {/* Bottom Footer Note */}
      <footer className="w-full text-center py-4 text-xs text-stone-500 border-t border-stone-200 bg-white">
        © {new Date().getFullYear()} Kripalam Veda Life Sciences • Internal Administration Panel
      </footer>
    </div>
  )
}

export default AdminLogin

