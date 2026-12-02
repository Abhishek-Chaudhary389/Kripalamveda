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
import { getOptimizedImageUrl } from './services/imagekit'
import {
  subscribeToProducts,
  addProductToDb,
  updateProductInDb,
  deleteProductFromDb,
  subscribeToOrders,
  createOrderInDb,
  updateOrderInDb,
  getOrCreateUserProfile,
  updateUserProfileInDb,
  firebaseLogout,
  subscribeAuthState,
} from './firebase/services'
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

function resolveProductImage(p) {
  if (!p) return catMoringa
  const remoteImg = p.customImage || (typeof p.image === 'string' && p.image.startsWith('http') ? p.image : null)
  if (remoteImg) return getOptimizedImageUrl(remoteImg, { width: 800 })
  if (p.id === 6 || p.imageType === 'seabuckthorn' || p.imageType === 'hero3') return prodSeabuckthorn
  if (p.id === 2 || p.imageType === 'prod-abc') return prodAbc
  if (p.imageType === 'abc' || p.id === 4) return catAbc
  return catMoringa
}

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [currentView, setCurrentView] = useState('store') // 'store' | 'admin_login' | 'admin_dashboard' | 'user_dashboard'
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [firebaseUser, setFirebaseUser] = useState(null)

  // Persistent Products (real-time Firebase + localStorage cache fallback)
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
        const prioritized = [
          ...allList.filter((p) => p.id === 2 || p.id === 6),
          ...allList.filter((p) => p.id !== 2 && p.id !== 6),
        ]
        return prioritized.map((p) => ({
          ...p,
          variant: p.id === 2 && p.variant === '150 Grams Jar' ? '200g Tin Can' : p.variant,
          image: p.customImage || resolveProductImage(p),
        }))
      }
    } catch {}
    return defaultProducts
  })

  // Persistent Orders (real-time Firebase + localStorage cache fallback)
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('kv_orders')
      if (saved) return JSON.parse(saved)
    } catch {}
    return defaultOrders
  })

  // Real-time Firebase Subscriptions (Products, Orders, Auth)
  useEffect(() => {
    const unsubProducts = subscribeToProducts(
      defaultProducts,
      resolveProductImage,
      (liveProducts) => setProducts(liveProducts),
      (err) => console.warn('Firestore products listener fallback:', err?.message || err)
    )

    const unsubOrders = subscribeToOrders(
      defaultOrders,
      (liveOrders) => setOrders(liveOrders),
      (err) => console.warn('Firestore orders listener fallback:', err?.message || err)
    )

    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL
    const unsubAuth = subscribeAuthState((user) => {
      setFirebaseUser(user)
      if (adminEmail && user?.email === adminEmail) {
        setIsAdminLoggedIn(true)
      }
    })

    return () => {
      unsubProducts?.()
      unsubOrders?.()
      unsubAuth?.()
    }
  }, [])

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

  const handleOrderSuccess = async (newOrder) => {
    const orderWithMeta = {
      ...newOrder,
      uid: firebaseUser?.uid || null,
    }

    // Optimistic update + persist to Firebase Firestore
    setOrders((prev) => [orderWithMeta, ...prev])

    if (isUserLoggedIn) {
      setCurrentUser((prev) => ({
        ...prev,
        orders: [orderWithMeta, ...prev.orders]
      }))
    }

    setCartItems([])

    try {
      await createOrderInDb(orderWithMeta)
    } catch (err) {
      console.warn('Order saved locally (Firestore sync pending):', err?.message || err)
    }
  }

  // Admin product creation, editing & deletion
  const handleAddProduct = async (newProduct) => {
    const productWithImg = {
      ...newProduct,
      image: newProduct.customImage || resolveProductImage(newProduct)
    }
    setProducts((prev) => [productWithImg, ...prev])
    try {
      await addProductToDb(newProduct)
    } catch (err) {
      console.warn('Product saved locally (Firestore sync pending):', err?.message || err)
    }
  }

  const handleUpdateProduct = async (updatedProduct) => {
    const productWithImg = {
      ...updatedProduct,
      image: updatedProduct.customImage || resolveProductImage(updatedProduct)
    }
    setProducts((prev) =>
      prev.map((p) => (String(p.id) === String(updatedProduct.id) ? productWithImg : p))
    )
    setSelectedProduct((prev) =>
      prev && String(prev.id) === String(updatedProduct.id) ? productWithImg : prev
    )
    try {
      await updateProductInDb(updatedProduct)
    } catch (err) {
      console.warn('Product update saved locally (Firestore sync pending):', err?.message || err)
    }
  }

  const handleDeleteProduct = async (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId))
    try {
      await deleteProductFromDb(productId)
    } catch (err) {
      console.warn('Product deleted locally (Firestore sync pending):', err?.message || err)
    }
  }

  const handleUpdateOrderStatus = async (orderId, newStatus, extraUpdates = {}) => {
    const updates = { status: newStatus, ...extraUpdates }
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, ...updates } : ord))
    )

    setCurrentUser((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => (ord.id === orderId ? { ...ord, ...updates } : ord))
    }))

    try {
      await updateOrderInDb(orderId, updates)
    } catch (err) {
      console.warn('Order update saved locally (Firestore sync pending):', err?.message || err)
    }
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

  const handleAdminLogout = async () => {
    setIsAdminLoggedIn(false)
    setCurrentView('store')
    try {
      await firebaseLogout()
    } catch {}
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

  const handleUserLoginSuccess = async (userData) => {
    setIsUserLoggedIn(true)
    const matchedOrders = orders.filter(
      (o) =>
        (userData.rawPhone && o.phone?.replace(/\D/g, '').includes(userData.rawPhone)) ||
        (userData.firstName && o.customer?.toLowerCase().includes(userData.firstName.toLowerCase()))
    )

    setCurrentUser((prev) => ({
      ...prev,
      ...userData,
      orders: matchedOrders,
    }))
    setIsUserLoginModalOpen(false)
    setCurrentView('user_dashboard')
    window.scrollTo({ top: 0, behavior: 'smooth' })

    try {
      const dbProfile = await getOrCreateUserProfile(userData.rawPhone, userData)
      if (dbProfile) {
        setCurrentUser((prev) => ({
          ...prev,
          ...dbProfile,
          orders: matchedOrders,
        }))
      }
    } catch (err) {
      console.warn('Firestore user profile sync skipped:', err?.message || err)
    }
  }

  const handleUpdateUserProfile = async (updatedFields) => {
    setCurrentUser((prev) => ({
      ...prev,
      ...updatedFields,
    }))
    try {
      if (currentUser.rawPhone) {
        await updateUserProfileInDb(currentUser.rawPhone, updatedFields)
      }
    } catch (err) {
      console.warn('Firestore profile update saved locally:', err?.message || err)
    }
  }

  const handleUserLogout = async () => {
    setIsUserLoggedIn(false)
    setCurrentView('store')
    try {
      await firebaseLogout()
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)

  const liveUserOrders = orders.filter(
    (o) =>
      (currentUser.rawPhone && o.phone?.replace(/\D/g, '').includes(currentUser.rawPhone)) ||
      (currentUser.firstName && o.customer?.toLowerCase().includes(currentUser.firstName.toLowerCase())) ||
      (firebaseUser?.uid && o.uid === firebaseUser.uid)
  )

  // 1. Admin Dashboard View
  if (currentView === 'admin_dashboard') {
    return (
      <AdminDashborad 
        onLogout={handleAdminLogout} 
        onBackToStore={handleBackToHome}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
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
        user={{ ...currentUser, orders: liveUserOrders }}
        onLogout={handleUserLogout}
        onBackToStore={handleBackToHome}
        onUpdateProfile={handleUpdateUserProfile}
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
