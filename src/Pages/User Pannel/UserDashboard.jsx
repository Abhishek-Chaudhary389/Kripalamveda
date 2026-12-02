import React, { useState, useEffect } from 'react'

const UserDashboard = ({ user, onLogout, onBackToStore, onUpdateProfile, initialTab = 'overview' }) => {
  const [activeTab, setActiveTab] = useState(initialTab) // 'overview' | 'orders' | 'address' | 'profile'
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [showAddressModal, setShowAddressModal] = useState(false)

  // User state
  const [userData, setUserData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '+919653068784',
    email: user?.email || 'abhishekchaudharysahil@gmail.com',
    orders: user?.orders || [],
    addresses: user?.addresses || []
  })

  // Keep user orders, profile & addresses synced with live Firestore updates
  useEffect(() => {
    setUserData((prev) => ({
      ...prev,
      firstName: user?.firstName ?? prev.firstName,
      lastName: user?.lastName ?? prev.lastName,
      phone: user?.phone || prev.phone,
      email: user?.email || prev.email,
      orders: user?.orders || [],
      addresses: user?.addresses || prev.addresses,
    }))
  }, [user])

  // Address form state
  const [addressForm, setAddressForm] = useState({
    name: '',
    phone: '',
    pincode: '',
    flat: '',
    area: '',
    city: '',
    state: '',
    type: 'Home'
  })

  const displayName = userData.firstName
    ? `${userData.firstName} ${userData.lastName}`.trim()
    : 'User'

  const userInitial = userData.firstName
    ? userData.firstName.charAt(0).toUpperCase()
    : 'U'

  const handleSaveProfile = (e) => {
    e?.preventDefault()
    setIsEditingProfile(false)
    onUpdateProfile?.({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
    })
  }

  const handleAddAddress = (e) => {
    e.preventDefault()
    if (!addressForm.flat || !addressForm.city || !addressForm.pincode) return
    const newAddr = {
      id: Date.now(),
      ...addressForm
    }
    const updatedAddresses = [...userData.addresses, newAddr]
    setUserData((prev) => ({
      ...prev,
      addresses: updatedAddresses
    }))
    onUpdateProfile?.({ addresses: updatedAddresses })
    setShowAddressModal(false)
    setAddressForm({
      name: '',
      phone: '',
      pincode: '',
      flat: '',
      area: '',
      city: '',
      state: '',
      type: 'Home'
    })
  }

  return (
    <div className="min-h-screen bg-[#eceff1] py-6 sm:py-10 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Top Bar with Brand & Back to Store */}
      <div className="max-w-6xl mx-auto mb-6 flex items-center justify-between">
        <div 
          onClick={onBackToStore}
          className="flex items-center gap-2 text-stone-600 hover:text-[#0c382b] transition cursor-pointer font-medium text-sm group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">‹</span>
          <span>Back to Store</span>
        </div>

        <div className="flex flex-col items-end select-none">
          <span className="font-serif font-bold text-sm tracking-wider text-[#0c382b]">
            KRIPALAMVEDA
          </span>
          <span className="text-[7.5px] uppercase tracking-widest text-[#2d6a3f] font-semibold">
            INDIA
          </span>
        </div>
      </div>

      {/* Main Two-Panel Layout */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-5 items-start">
        
        {/* ================= LEFT SIDEBAR PANEL ================= */}
        <div className="w-full md:w-80 bg-white rounded-xl shadow-xs border border-stone-200/90 overflow-hidden shrink-0">
          
          {/* User Header Info Card */}
          <div className="p-5 border-b border-stone-100">
            <div className="flex items-center justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className="font-bold text-base text-stone-900 flex items-center gap-1 hover:text-blue-700 transition cursor-pointer"
                >
                  <span>Hey, {displayName}</span>
                  <span className="text-stone-400 font-normal">›</span>
                </button>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Logged with {userData.phone}
                </p>
              </div>

              {/* Blue Avatar Badge */}
              <div 
                onClick={() => setActiveTab('profile')}
                className="w-10 h-10 rounded-full bg-[#0052cc] text-white font-bold text-sm flex items-center justify-center shadow-xs cursor-pointer select-none"
              >
                {userInitial}
              </div>
            </div>

            {/* Total Orders Box */}
            <div className="mt-4 border border-stone-200/80 rounded-lg py-2.5 px-3 text-center bg-stone-50/50">
              <div className="font-bold text-base text-stone-800 leading-tight">
                {userData.orders.length}
              </div>
              <div className="text-[11px] text-stone-500 mt-0.5">
                Total Orders
              </div>
            </div>
          </div>

          {/* Section: Account */}
          <div className="pt-3 pb-2">
            <div className="px-5 py-2 font-bold text-xs uppercase tracking-wider text-stone-800">
              Account
            </div>

            <nav className="space-y-0.5">
              {/* 1. Overview */}
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`w-full px-5 py-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                  activeTab === 'overview'
                    ? 'bg-stone-100/90 text-stone-900 font-semibold'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="text-base text-stone-600 mt-0.5">⌂</span>
                  <div>
                    <div className="text-xs font-semibold leading-tight text-stone-900">
                      Overview
                    </div>
                    <div className="text-[11px] text-stone-500 mt-0.5 font-normal">
                      All details at one place, easy to access
                    </div>
                  </div>
                </div>
                <span className="text-stone-400 text-sm font-light">›</span>
              </button>

              {/* 2. My Orders */}
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`w-full px-5 py-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                  activeTab === 'orders'
                    ? 'bg-stone-100/90 text-stone-900 font-semibold'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="text-base text-stone-600 mt-0.5">🛍️</span>
                  <div>
                    <div className="text-xs font-semibold leading-tight text-stone-900">
                      My Orders
                    </div>
                    <div className="text-[11px] text-stone-500 mt-0.5 font-normal">
                      Track your recent purchases
                    </div>
                  </div>
                </div>
                <span className="text-stone-400 text-sm font-light">›</span>
              </button>

              {/* 3. My Address */}
              <button
                type="button"
                onClick={() => setActiveTab('address')}
                className={`w-full px-5 py-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                  activeTab === 'address'
                    ? 'bg-stone-100/90 text-stone-900 font-semibold'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="text-base text-stone-600 mt-0.5">📍</span>
                  <div>
                    <div className="text-xs font-semibold leading-tight text-stone-900">
                      My Address
                    </div>
                    <div className="text-[11px] text-stone-500 mt-0.5 font-normal">
                      Manage shipping addresses
                    </div>
                  </div>
                </div>
                <span className="text-stone-400 text-sm font-light">›</span>
              </button>
            </nav>
          </div>

          {/* Logout Button */}
          <div className="p-5 border-t border-stone-100">
            <button
              type="button"
              onClick={onLogout}
              className="text-red-600 hover:text-red-700 font-semibold text-xs flex items-center gap-2 cursor-pointer transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span>Logout</span>
            </button>
          </div>

        </div>

        {/* ================= RIGHT CONTENT PANEL ================= */}
        <div className="flex-1 w-full bg-white rounded-xl shadow-xs border border-stone-200/90 p-6 sm:p-8 min-h-[460px]">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-lg font-bold text-stone-900 mb-6">
                Overview
              </h2>

              {/* My Orders Section */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-stone-900">
                    My Orders
                  </h3>
                  {userData.orders.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="text-[11px] font-semibold text-[#0052cc] hover:underline cursor-pointer"
                    >
                      View All ({userData.orders.length}) ›
                    </button>
                  )}
                </div>

                {userData.orders.length === 0 ? (
                  <div className="border border-stone-200/80 rounded-xl p-4 flex items-center gap-4 bg-white hover:border-stone-300 transition">
                    <div className="w-16 h-16 rounded-lg bg-stone-100 flex items-center justify-center shrink-0 border border-stone-200/50">
                      <span className="text-2xl">📦</span>
                    </div>

                    <div className="text-xs">
                      <div className="font-semibold text-stone-900 text-sm">
                        No Past Orders Yet
                      </div>
                      <div className="text-stone-500 mt-1">
                        Start your first order to see it here.{' '}
                        <button
                          type="button"
                          onClick={onBackToStore}
                          className="text-[#0052cc] hover:underline font-semibold cursor-pointer"
                        >
                          Shop Now
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {userData.orders.slice(0, 2).map((ord, idx) => (
                      <div key={ord.id || idx} className="border border-stone-200/90 rounded-xl p-4 bg-stone-50/40 text-xs">
                        <div className="flex items-center justify-between font-bold text-stone-900">
                          <span className="font-mono">Order #{ord.id}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800">
                            {ord.status}
                          </span>
                        </div>
                        <p className="text-stone-600 mt-1 line-clamp-1">{ord.items}</p>
                        <div className="flex items-center justify-between text-stone-500 mt-1.5 text-[11px]">
                          <span>{ord.date}</span>
                          <strong className="text-stone-900">₹{(ord.amount || ord.total || 0).toLocaleString('en-IN')}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Saved Addresses Section */}
              <div>
                <h3 className="text-xs font-bold text-stone-900 mb-2">
                  Saved Addresses
                </h3>

                {userData.addresses.length === 0 ? (
                  <div className="border border-stone-200/80 rounded-xl p-4 flex items-center gap-4 bg-white hover:border-stone-300 transition">
                    {/* 3D Location Pin Illustration */}
                    <div className="w-16 h-16 rounded-lg bg-stone-100 flex items-center justify-center shrink-0 border border-stone-200/50">
                      <span className="text-2xl">📍</span>
                    </div>

                    <div className="text-xs">
                      <div className="font-semibold text-stone-900 text-sm">
                        No Address Saved Yet
                      </div>
                      <div className="text-stone-500 mt-1">
                        Tap to add and shop faster{' '}
                        <button
                          type="button"
                          onClick={() => setShowAddressModal(true)}
                          className="text-[#0052cc] hover:underline font-semibold cursor-pointer"
                        >
                          Add New Address Now
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {userData.addresses.map((addr) => (
                      <div key={addr.id} className="border border-stone-200 rounded-lg p-3 text-xs">
                        <span className="bg-stone-100 px-2 py-0.5 rounded text-[10px] font-bold text-stone-700">
                          {addr.type}
                        </span>
                        <p className="font-semibold text-stone-900 mt-1">{addr.name || displayName}</p>
                        <p className="text-stone-600 mt-0.5">{addr.flat}, {addr.area}</p>
                        <p className="text-stone-600">{addr.city}, {addr.state} - {addr.pincode}</p>
                        <p className="text-stone-500 mt-1">Phone: {addr.phone || userData.phone}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: MY ORDERS */}
          {activeTab === 'orders' && (
            <div>
              <h2 className="text-lg font-bold text-stone-900 mb-8">
                My Orders
              </h2>

              {userData.orders.length === 0 ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <h3 className="font-bold text-base sm:text-lg text-stone-900">
                    No Past Orders Yet
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 mb-5">
                    Start your first order to see it here.
                  </p>
                  <button
                    type="button"
                    onClick={onBackToStore}
                    className="bg-[#0052cc] hover:bg-[#0747a6] text-white font-semibold text-xs px-6 py-2.5 rounded-lg shadow-sm transition active:scale-[0.99] cursor-pointer"
                  >
                    Explore Products
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {userData.orders.map((ord, idx) => (
                    <div key={ord.id || idx} className="border border-stone-200 rounded-xl p-4 text-xs bg-stone-50/40 space-y-1.5">
                      <div className="flex justify-between items-center font-bold text-stone-900">
                        <span className="font-mono text-sm">Order #{ord.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800">
                          ● {ord.status}
                        </span>
                      </div>
                      <p className="text-stone-700 font-medium">{ord.items}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-stone-500 pt-1">
                        <span>{ord.date} • {ord.payment || 'Online'}</span>
                        <strong className="text-stone-900 text-sm">Total: ₹{(ord.amount || ord.total || 0).toLocaleString('en-IN')}</strong>
                      </div>
                      {ord.trackingNumber && (
                        <div className="mt-2 pt-2 border-t border-stone-200/80 text-[11px] text-[#0c382b] font-semibold flex items-center gap-2">
                          <span>🚚 {ord.trackingCourier || 'Courier'}:</span>
                          <span className="font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">{ord.trackingNumber}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: MY ADDRESS */}
          {activeTab === 'address' && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-bold text-stone-900">
                  My Address
                </h2>
                {userData.addresses.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAddressModal(true)}
                    className="text-xs text-[#0052cc] hover:underline font-semibold cursor-pointer"
                  >
                    + Add Another Address
                  </button>
                )}
              </div>

              {userData.addresses.length === 0 ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <h3 className="font-bold text-base sm:text-lg text-stone-900">
                    No Address Saved Yet
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 mb-5">
                    Click to add a new delivery address
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowAddressModal(true)}
                    className="bg-[#0052cc] hover:bg-[#0747a6] text-white font-semibold text-xs px-6 py-2.5 rounded-lg shadow-sm transition active:scale-[0.99] cursor-pointer"
                  >
                    Add New Address
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {userData.addresses.map((addr) => (
                    <div key={addr.id} className="border border-stone-200 rounded-xl p-4 text-xs relative bg-stone-50/50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="bg-blue-100 text-[#0052cc] px-2 py-0.5 rounded font-bold text-[10px]">
                          {addr.type}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const updatedAddresses = userData.addresses.filter((a) => a.id !== addr.id)
                            setUserData((prev) => ({
                              ...prev,
                              addresses: updatedAddresses
                            }))
                            onUpdateProfile?.({ addresses: updatedAddresses })
                          }}
                          className="text-stone-400 hover:text-red-600 text-xs cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                      <div className="font-bold text-stone-900 text-sm">{addr.name || displayName}</div>
                      <div className="text-stone-600 mt-1">{addr.flat}, {addr.area}</div>
                      <div className="text-stone-600">{addr.city}, {addr.state} - {addr.pincode}</div>
                      <div className="text-stone-500 mt-2 font-medium">📞 {addr.phone || userData.phone}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PROFILE */}
          {activeTab === 'profile' && (
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-6">
                <h2 className="text-lg font-bold text-stone-900">
                  Profile
                </h2>
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="text-xs font-semibold text-[#0052cc] hover:underline cursor-pointer"
                >
                  {isEditingProfile ? 'Cancel' : 'Edit'}
                </button>
              </div>

              {isEditingProfile ? (
                /* Edit Form */
                <form onSubmit={handleSaveProfile} className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={userData.firstName}
                      onChange={(e) => setUserData({ ...userData, firstName: e.target.value })}
                      placeholder="Enter First Name"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg outline-none focus:border-[#0052cc]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={userData.lastName}
                      onChange={(e) => setUserData({ ...userData, lastName: e.target.value })}
                      placeholder="Enter Last Name"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg outline-none focus:border-[#0052cc]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Email ID
                    </label>
                    <input
                      type="email"
                      value={userData.email}
                      onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                      placeholder="Enter Email Address"
                      className="w-full text-xs px-3 py-2 border border-stone-300 rounded-lg outline-none focus:border-[#0052cc]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Phone Number (Read only)
                    </label>
                    <input
                      type="text"
                      value={userData.phone}
                      disabled
                      className="w-full text-xs px-3 py-2 border border-stone-200 bg-stone-100 rounded-lg text-stone-500 cursor-not-allowed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#0052cc] hover:bg-[#0747a6] text-white font-semibold text-xs px-5 py-2 rounded-lg cursor-pointer transition shadow-xs"
                  >
                    Save Changes
                  </button>
                </form>
              ) : (
                /* View Profile Details List (matching Image 6) */
                <div className="space-y-6">
                  {/* First Name */}
                  <div className="flex items-start gap-4">
                    <span className="text-stone-600 text-lg mt-0.5">🪪</span>
                    <div>
                      <div className="text-[11px] text-stone-500">First Name</div>
                      <div className="text-xs font-semibold text-stone-900 mt-0.5">
                        {userData.firstName || 'Not provided'}
                      </div>
                    </div>
                  </div>

                  {/* Last Name */}
                  <div className="flex items-start gap-4">
                    <span className="text-stone-600 text-lg mt-0.5">🪪</span>
                    <div>
                      <div className="text-[11px] text-stone-500">Last Name</div>
                      <div className="text-xs font-semibold text-stone-900 mt-0.5">
                        {userData.lastName || 'Not provided'}
                      </div>
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="flex items-start gap-4">
                    <span className="text-stone-600 text-lg mt-0.5">📞</span>
                    <div>
                      <div className="text-[11px] text-stone-500">Phone Number</div>
                      <div className="text-xs font-semibold text-stone-900 mt-0.5">
                        {userData.phone}
                      </div>
                    </div>
                  </div>

                  {/* Email ID */}
                  <div className="flex items-start gap-4">
                    <span className="text-stone-600 text-lg mt-0.5">✉️</span>
                    <div>
                      <div className="text-[11px] text-stone-500">Email ID</div>
                      <div className="text-xs font-semibold text-stone-900 mt-0.5">
                        {userData.email}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* ================= ADD ADDRESS MODAL ================= */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="fixed inset-0" onClick={() => setShowAddressModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl p-6 z-10 border border-stone-200">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="font-bold text-sm text-stone-900">Add New Address</h3>
              <button
                type="button"
                onClick={() => setShowAddressModal(false)}
                className="text-stone-500 hover:text-stone-800 text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddAddress} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block text-stone-600 mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Abhishek Chaudhary"
                  value={addressForm.name}
                  onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0052cc]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Contact Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit number"
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                    className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0052cc]"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Pincode</label>
                  <input
                    type="text"
                    required
                    placeholder="6-digit Pincode"
                    value={addressForm.pincode}
                    onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
                    className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0052cc]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-medium">Flat / House No. / Building</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flat 402, Green Valley Apartments"
                  value={addressForm.flat}
                  onChange={(e) => setAddressForm({ ...addressForm, flat: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0052cc]"
                />
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-medium">Area / Colony / Street</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vasant Kunj Sector C"
                  value={addressForm.area}
                  onChange={(e) => setAddressForm({ ...addressForm, area: e.target.value })}
                  className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0052cc]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">City</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. New Delhi"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0052cc]"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">State</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Delhi"
                    value={addressForm.state}
                    onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                    className="w-full border border-stone-300 rounded-lg p-2.5 outline-none focus:border-[#0052cc]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddressModal(false)}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-stone-600 font-medium hover:bg-stone-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0052cc] hover:bg-[#0747a6] text-white font-semibold rounded-lg shadow-sm cursor-pointer"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default UserDashboard

