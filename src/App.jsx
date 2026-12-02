import React, { useState, useEffect } from 'react'
import Nabaar from './components/Nabaar'
import Footer from './components/Footer'
import Home from './Pages/Home/Home'
import ProductDetail from './Pages/Product/ProductDetail'
import AdminLogin from './Pages/Admin Pannel/AdminLogin'
import AdminDashborad from './Pages/Admin Pannel/AdminDashborad'
import UserLogin from './Pages/User Pannel/UserLogin'
import UserDashboard from './Pages/User Pannel/UserDashboard'
import CartDrawer from './components/CartDrawer'
import CheckoutModal from './components/CheckoutModal'
import SearchModal from './components/SearchModal'
import AboutModal from './components/AboutModal'

import catMoringa from './assets/cat-moringa.png'
import catAbc from './assets/cat-abc.png'
import prodAbc from './assets/prod-abc.jpg'
import prodSeabuckthorn from './assets/prod-seabuckthorn.jpg'
import './App.css'

// Default Initial Catalog
const defaultProducts = [
  {
    id: 2,
    tag: 'Newly Launched',
    badge: 'New Launch',
    name: 'Apple Beetroot Carrot Powder - Daily Detox',
    category: 'Superfood Powders',
    desc: '100% Natural, No Added Sugar • Metabolic wellness & natural skin radiance',
    rating: 4.92,
    reviews: 38,
    price: 699,
    originalPrice: 899,
    discount: '22% OFF',
    variant: '200g Tin Can',
    stock: 88,
    status: 'In Stock',
    imageType: 'prod-abc',
    image: prodAbc,
    alt: 'Kripalam Veda Apple Beetroot Carrot Powder 200g',
  },
  {
    id: 6,
    tag: 'Newly Launched',
    badge: 'New Launch',
    name: 'Himalayan Seabuckthorn Juice - Wild Berry Elixir (300ml)',
    category: 'Ayurvedic Juices',
    desc: 'Rich in Antioxidants, Omega-7 & Vitamin C • Nature’s Immunity Booster',
    rating: 4.94,
    reviews: 31,
    price: 499,
    originalPrice: 649,
    discount: '23% OFF',
    variant: '300 ml Glass Bottle',
    stock: 85,
    status: 'In Stock',
    imageType: 'seabuckthorn',
    image: prodSeabuckthorn,
    alt: 'Kripalam Veda Pure Himalayan Seabuckthorn Juice 300ml',
  },
  {
    id: 1,
    tag: 'Newly Launched',
    badge: 'New Launch',
    name: 'Moringa Tablet - 100% Organic Superfood',
    category: 'Ayurvedic Tablets',
    desc: 'Supports daily energy, gut health & immunity',
    rating: 4.88,
    reviews: 42,
    price: 549,
    originalPrice: 699,
    discount: '21% OFF',
    variant: 'Pack of 60 Tablets',
    stock: 140,
    status: 'In Stock',
    image: catMoringa,
    alt: 'Kripalam Veda Moringa Tablets',
  },
  {
    id: 3,
    tag: 'Supplements',
    badge: 'Best Seller',
    name: 'Moringa Pure Extract - High Potency Tablets',
    category: 'Ayurvedic Tablets',
    desc: 'Rich in essential plant vitamins & minerals',
    rating: 4.85,
    reviews: 65,
    price: 999,
    originalPrice: 1299,
    discount: '23% OFF',
    variant: 'Pack of 120 Tablets',
    stock: 62,
    status: 'In Stock',
    image: catMoringa,
    alt: 'Moringa Extract Tablets',
  },
  {
    id: 4,
    tag: 'Best Sellers',
    badge: 'Top Rated',
    name: 'ABC Superfood Blend - Cold Pressed Mix',
    category: 'Superfood Powders',
    desc: 'Pure nutrition for everyday liver & gut support',
    rating: 4.95,
    reviews: 84,
    price: 1199,
    originalPrice: 1499,
    discount: '20% OFF',
    variant: 'Pack of 2 (300g)',
    stock: 35,
    status: 'In Stock',
    imageType: 'abc',
    image: catAbc,
    alt: 'ABC Superfood Mix Pack',
  },
  {
    id: 5,
    tag: 'Supplements',
    badge: 'Value Pack',
    name: 'Daily Wellness Duo (Moringa + ABC Powder)',
    category: 'Best Seller Combos',
    desc: 'Complete daily Ayurvedic nutritional synergy',
    rating: 4.96,
    reviews: 112,
    price: 1149,
    originalPrice: 1499,
    discount: '23% OFF',
    variant: 'Combo Value Pack',
    stock: 45,
    status: 'In Stock',
    image: catMoringa,
    alt: 'Daily Wellness Combo Pack',
  },
]

// Default Initial Orders
const defaultOrders = [
  { id: 'ORD-9821', customer: 'Rohit Verma', items: 'Moringa Tablet (Pack of 60) x 2', amount: 1098, payment: 'UPI (GPay)', status: 'Delivered', date: '25 Nov 2026, 11:20 AM' },
  { id: 'ORD-9820', customer: 'Pooja Iyer', items: 'Apple Beetroot Carrot Powder x 1', amount: 649, payment: 'Card (Visa)', status: 'In Transit', date: '25 Nov 2026, 09:45 AM' },
  { id: 'ORD-9819', customer: 'Vikram Singh', items: 'Lakadong Turmeric Curcumin x 1', amount: 1599, payment: 'Cash on Delivery', status: 'Processing', date: '24 Nov 2026, 07:15 PM' },
]

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [currentView, setCurrentView] = useState('store') // 'store' | 'admin_login' | 'admin_dashboard' | 'user_dashboard'
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  
  // Persistent Products
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('kv_products')
      if (saved) {
        const parsed = JSON.parse(saved)
        const hasId6 = parsed.some((p) => p.id === 6)
        const hasId2 = parsed.some((p) => p.id === 2)
        const sbDefault = defaultProducts.find((p) => p.id === 6)
        const abcDefault = defaultProducts.find((p) => p.id === 2)
        let allList = hasId6 ? parsed : [...parsed, sbDefault]
        if (!hasId2) allList = [abcDefault, ...allList]
        // Place ABC Powder (id: 2) and Seabuckthorn Juice (id: 6) first
        const prioritized = [
          ...allList.filter((p) => p.id === 2 || p.id === 6),
          ...allList.filter((p) => p.id !== 2 && p.id !== 6),
        ]
        // Map images to bundles
        return prioritized.map((p) => ({
          ...p,
          variant: p.id === 2 && p.variant === '150 Grams Jar' ? '200g Tin Can' : p.variant,
          image:
            p.customImage ||
            (p.id === 6 || p.imageType === 'seabuckthorn' || p.imageType === 'hero3'
              ? prodSeabuckthorn
              : p.id === 2 || p.imageType === 'prod-abc'
              ? prodAbc
              : p.imageType === 'abc' || p.id === 4
              ? catAbc
              : catMoringa),
        }))
      }
    } catch {}
    return defaultProducts
  })

  // Persistent Orders
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('kv_orders')
      if (saved) return JSON.parse(saved)
    } catch {}
    return defaultOrders
  })

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('kv_products', JSON.stringify(products))
    } catch {}
  }, [products])

  useEffect(() => {
    try {
      localStorage.setItem('kv_orders', JSON.stringify(orders))
    } catch {}
  }, [orders])

  // Cart State
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('kv_cart')
      if (saved) return JSON.parse(saved)
    } catch {}
    return []
  })

  useEffect(() => {
    try {
      localStorage.setItem('kv_cart', JSON.stringify(cartItems))
    } catch {}
  }, [cartItems])

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [checkoutSummary, setCheckoutSummary] = useState(null)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isAboutOpen, setIsAboutOpen] = useState(false)

  // User State
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false)
  const [isUserLoginModalOpen, setIsUserLoginModalOpen] = useState(false)
  const [userDashboardTab, setUserDashboardTab] = useState('overview')
  const [currentUser, setCurrentUser] = useState({
    firstName: '',
    lastName: '',
    phone: '+919653068784',
    rawPhone: '9653068784',
    email: 'abhishekchaudharysahil@gmail.com',
    orders: [],
    addresses: []
  })

  // Cart operations
  const handleAddToCart = (productToAdd) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === productToAdd.id && item.variant === productToAdd.variant
      )
      if (existingIndex > -1) {
        const updated = [...prev]
        updated[existingIndex].quantity += productToAdd.quantity || 1
        return updated
      } else {
        return [
          ...prev,
          {
            ...productToAdd,
            quantity: productToAdd.quantity || 1,
            image: productToAdd.image || catMoringa
          }
        ]
      }
    })
    setIsCartOpen(true)
  }

  const handleUpdateQuantity = (id, variant, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id, variant)
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === id && item.variant === variant
            ? { ...item, quantity: newQty }
            : item
        )
      )
    }
  }

  const handleRemoveCartItem = (id, variant) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.variant === variant))
    )
  }

  const handleProceedToCheckout = (summary) => {
    setCheckoutSummary(summary)
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  const handleOrderSuccess = (newOrder) => {
    // Add to global orders
    setOrders((prev) => [newOrder, ...prev])

    // If user is logged in, also add to user's orders
    if (isUserLoggedIn) {
      setCurrentUser((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders]
      }))
    }

    // Clear cart
    setCartItems([])
  }

  // Admin product creation & deletion
  const handleAddProduct = (newProduct) => {
    const productWithImg = {
      ...newProduct,
      image: newProduct.customImage || (newProduct.imageType === 'abc' ? catAbc : catMoringa)
    }
    setProducts((prev) => [productWithImg, ...prev])
  }

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId))
  }

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    )

    // Update inside current user orders if present
    setCurrentUser((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    }))
  }

  // Navigation handlers
  const handleSelectProduct = (product) => {
    setSelectedProduct(product)
    setCurrentView('store')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackToHome = () => {
    setSelectedProduct(null)
    setCurrentView('store')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleProductsClick = () => {
    setSelectedProduct(null)
    setCurrentView('store')
    setTimeout(() => {
      document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  const handleConnectClick = () => {
    setSelectedProduct(null)
    setCurrentView('store')
    setTimeout(() => {
      document.getElementById('connect-section')?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  const handleTrackOrderClick = () => {
    setUserDashboardTab('orders')
    if (isUserLoggedIn) {
      setCurrentView('user_dashboard')
    } else {
      setIsUserLoginModalOpen(true)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setCurrentView('admin_dashboard')
    } else {
      setCurrentView('admin_login')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true)
    setCurrentView('admin_dashboard')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false)
    setCurrentView('store')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUserAccountClick = () => {
    setUserDashboardTab('overview')
    if (isUserLoggedIn) {
      setCurrentView('user_dashboard')
    } else {
      setIsUserLoginModalOpen(true)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUserLoginSuccess = (userData) => {
    setIsUserLoggedIn(true)
    setCurrentUser((prev) => ({
      ...prev,
      ...userData,
      orders: orders.filter((o) => o.customer.toLowerCase().includes('abhishek') || o.phone?.includes(userData.rawPhone))
    }))
    setIsUserLoginModalOpen(false)
    setCurrentView('user_dashboard')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUserLogout = () => {
    setIsUserLoggedIn(false)
    setCurrentView('store')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)

  // 1. Admin Dashboard View
  if (currentView === 'admin_dashboard') {
    return (
      <AdminDashborad 
        onLogout={handleAdminLogout} 
        onBackToStore={handleBackToHome}
        products={products}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
      />
    )
  }

  // 2. Admin Login View
  if (currentView === 'admin_login') {
    return (
      <AdminLogin 
        onLoginSuccess={handleAdminLoginSuccess} 
        onBackToStore={handleBackToHome} 
      />
    )
  }

  // 3. User Dashboard View
  if (currentView === 'user_dashboard') {
    return (
      <UserDashboard
        user={currentUser}
        onLogout={handleUserLogout}
        onBackToStore={handleBackToHome}
        initialTab={userDashboardTab}
      />
    )
  }

  // 4. Consumer Storefront View
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans flex flex-col justify-between">
      <div>
        <Nabaar 
          onHomeClick={handleBackToHome} 
          onProductsClick={handleProductsClick}
          onAboutClick={() => setIsAboutOpen(true)}
          onConnectClick={handleConnectClick}
          onTrackOrderClick={handleTrackOrderClick}
          isProductPage={!!selectedProduct}
          onUserAccountClick={handleUserAccountClick}
          isUserLoggedIn={isUserLoggedIn}
          userInitial={currentUser.firstName ? currentUser.firstName.charAt(0).toUpperCase() : 'U'}
          onCartClick={() => setIsCartOpen(true)}
          onSearchClick={() => setIsSearchOpen(true)}
          cartCount={totalCartCount}
        />
        {selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onBack={handleBackToHome}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <Home 
            onSelectProduct={handleSelectProduct}
            products={products}
            onAddToCart={handleAddToCart}
          />
        )}
      </div>

      <Footer 
        onAdminClick={handleOpenAdmin}
        onAboutClick={() => setIsAboutOpen(true)}
      />

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
        onExploreMore={handleBackToHome}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        cartSummary={checkoutSummary}
        user={currentUser}
        onOrderSuccess={handleOrderSuccess}
        onViewOrders={() => {
          setIsCheckoutOpen(false)
          setCurrentView('user_dashboard')
        }}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={handleSelectProduct}
      />

      {/* About Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      {/* User Login Popup Modal */}
      <UserLogin 
        isOpen={isUserLoginModalOpen}
        onClose={() => setIsUserLoginModalOpen(false)}
        onLoginSuccess={handleUserLoginSuccess}
      />
    </div>
  )
}

export default App
