import React, { useState } from 'react'
import catMoringa from '../../assets/cat-moringa.png'
import catAbc from '../../assets/cat-abc.png'
import prodAbc from '../../assets/prod-abc.jpg'
import prodSeabuckthorn from '../../assets/prod-seabuckthorn.jpg'
import { uploadImageToImageKit, getOptimizedImageUrl, isImageKitUrl } from '../../services/imagekit'

const AdminDashborad = ({ 
  onLogout, 
  onBackToStore, 
  products = [], 
  onAddProduct, 
  onUpdateProduct,
  onDeleteProduct,
  orders = [], 
  onUpdateOrderStatus 
}) => {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchOrder, setSearchOrder] = useState('')
  const [orderFilter, setOrderFilter] = useState('all')

  // Selected Order for Details View Modal
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null)
  const [trackingCourier, setTrackingCourier] = useState('Delhivery')
  const [trackingNumber, setTrackingNumber] = useState('')

  // New / Edit product studio state
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingProductId, setEditingProductId] = useState(null)
  const [previewMode, setPreviewMode] = useState('detail') // 'detail' | 'card'
  const [previewSelectedVariant, setPreviewSelectedVariant] = useState(1)

  const [newProdName, setNewProdName] = useState('Apple Beetroot Carrot Powder - Daily Detox')
  const [newProdCategory, setNewProdCategory] = useState('Superfood Powders')
  const [newProdBadge, setNewProdBadge] = useState('New Launch')
  const [newProdPrice, setNewProdPrice] = useState('699')
  const [newProdOriginalPrice, setNewProdOriginalPrice] = useState('899')
  const [newProdStock, setNewProdStock] = useState('100')
  const [newProdSubtitle, setNewProdSubtitle] = useState('Pure Ayurvedic Formulation with Bioavailable Botanicals for Maximum Absorption')
  const [newProdDesc, setNewProdDesc] = useState('Ancient Ayurvedic wisdom meets modern clinical science. Our potent cold-processed herbal formulation delivers maximum nutrition, supporting sustained daily stamina, cellular health, and complete gut & metabolic balance.')
  const [newProdVariant, setNewProdVariant] = useState('Standard Size (Pack of 60)')
  const [newProdSupply, setNewProdSupply] = useState('30 days supply')
  const [newProdVariant2, setNewProdVariant2] = useState('Value Pack (Pack of 120)')
  const [newProdVariant2Supply, setNewProdVariant2Supply] = useState('60 days supply')
  const [newProdVariant2Price, setNewProdVariant2Price] = useState('1258')
  const [newProdImageType, setNewProdImageType] = useState('abc') // 'moringa' | 'abc' | 'prod-abc' | 'seabuckthorn' | 'custom'
  const [customImageUrl, setCustomImageUrl] = useState('')
  const [isUploadingImage, setIsUploadingImage] = useState(false)
  const [imageUploadError, setImageUploadError] = useState('')
  const [uploadedImageKitInfo, setUploadedImageKitInfo] = useState(null)

  // Computed discount
  const priceNum = Number(newProdPrice) || 0
  const origPriceNum = Number(newProdOriginalPrice) || (priceNum ? Math.round(priceNum * 1.25) : 0)
  const discountPercent = origPriceNum > priceNum ? Math.round(((origPriceNum - priceNum) / origPriceNum) * 100) : 0

  // Preview Image
  const previewImage =
    newProdImageType === 'custom' && customImageUrl
      ? customImageUrl
      : newProdImageType === 'seabuckthorn'
      ? prodSeabuckthorn
      : newProdImageType === 'prod-abc'
      ? prodAbc
      : newProdImageType === 'moringa'
      ? catMoringa
      : catAbc

  const handleImageFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageUploadError('')
    setIsUploadingImage(true)
    try {
      const result = await uploadImageToImageKit(file, '/kripalam-veda/products')
      setNewProdImageType('custom')
      setCustomImageUrl(result.url)
      setUploadedImageKitInfo(result)
    } catch (err) {
      setImageUploadError(err?.message || 'ImageKit upload failed.')
    } finally {
      setIsUploadingImage(false)
      e.target.value = ''
    }
  }

  const openAddProductModal = () => {
    setEditingProductId(null)
    setNewProdName('Apple Beetroot Carrot Powder - Daily Detox')
    setNewProdCategory('Superfood Powders')
    setNewProdBadge('New Launch')
    setNewProdPrice('699')
    setNewProdOriginalPrice('899')
    setNewProdStock('100')
    setNewProdSubtitle('Pure Ayurvedic Formulation with Bioavailable Botanicals for Maximum Absorption')
    setNewProdDesc('Ancient Ayurvedic wisdom meets modern clinical science. Our potent cold-processed herbal formulation delivers maximum nutrition, supporting sustained daily stamina, cellular health, and complete gut & metabolic balance.')
    setNewProdVariant('Standard Size (Pack of 60)')
    setNewProdSupply('30 days supply')
    setNewProdVariant2('Value Pack (Pack of 120)')
    setNewProdVariant2Supply('60 days supply')
    setNewProdVariant2Price('1258')
    setNewProdImageType('abc')
    setCustomImageUrl('')
    setUploadedImageKitInfo(null)
    setImageUploadError('')
    setShowAddModal(true)
  }

  const openEditProductModal = (product) => {
    if (!product) return
    setEditingProductId(product.id)
    setNewProdName(product.name || '')
    setNewProdCategory(product.category || 'Superfood Powders')
    setNewProdBadge(product.badge || 'New Launch')
    setNewProdPrice(String(product.price ?? ''))
    setNewProdOriginalPrice(String(product.originalPrice ?? ''))
    setNewProdStock(String(product.stock ?? 50))
    setNewProdSubtitle(product.subtitle || 'Pure Ayurvedic Formulation with Bioavailable Botanicals for Maximum Absorption')
    setNewProdDesc(product.desc || '')
    setNewProdVariant(product.variant || 'Standard Size (Pack of 60)')
    setNewProdSupply(product.supply || '30 days supply')
    setNewProdVariant2(product.variant2 || 'Value Pack (Pack of 120)')
    setNewProdVariant2Supply(product.variant2Supply || '60 days supply')
    setNewProdVariant2Price(String(product.variant2Price || Math.round((Number(product.price) || 0) * 1.8)))

    const remoteUrl = product.customImage || (typeof product.image === 'string' && product.image.startsWith('http') ? product.image : '')
    if (remoteUrl) {
      setNewProdImageType('custom')
      setCustomImageUrl(remoteUrl)
    } else if (product.imageType === 'seabuckthorn' || product.imageType === 'hero3' || product.id === 6) {
      setNewProdImageType('seabuckthorn')
      setCustomImageUrl('')
    } else if (product.imageType === 'prod-abc' || product.id === 2) {
      setNewProdImageType('prod-abc')
      setCustomImageUrl('')
    } else if (product.imageType === 'abc' || product.id === 4) {
      setNewProdImageType('abc')
      setCustomImageUrl('')
    } else {
      setNewProdImageType('moringa')
      setCustomImageUrl('')
    }

    setUploadedImageKitInfo(product.imageKitFileId ? { fileId: product.imageKitFileId, url: remoteUrl } : null)
    setImageUploadError('')
    setShowAddModal(true)
  }

  const handleCreateProduct = (e) => {
    e?.preventDefault()
    if (!newProdName || !newProdPrice) return

    const resolvedCustomImg = newProdImageType === 'custom' && customImageUrl ? customImageUrl.trim() : null
    const existingProduct = editingProductId !== null
      ? products.find((item) => String(item.id) === String(editingProductId))
      : null

    const productPayload = {
      ...(existingProduct || {}),
      id: editingProductId !== null ? editingProductId : Date.now(),
      name: newProdName,
      category: newProdCategory,
      tag: newProdBadge === 'Best Seller' ? 'Best Sellers' : newProdBadge === 'Value Pack' ? 'Supplements' : 'Newly Launched',
      badge: newProdBadge,
      price: priceNum,
      originalPrice: origPriceNum,
      discount: `${discountPercent}% OFF`,
      stock: Number(newProdStock) || 0,
      status: (Number(newProdStock) || 0) === 0 ? 'Out of Stock' : (Number(newProdStock) || 0) < 20 ? 'Low Stock' : 'In Stock',
      subtitle: newProdSubtitle,
      desc: newProdDesc,
      variant: newProdVariant,
      supply: newProdSupply,
      variant2: newProdVariant2,
      variant2Supply: newProdVariant2Supply,
      variant2Price: Number(newProdVariant2Price) || Math.round(priceNum * 1.8),
      rating: existingProduct?.rating ?? 4.92,
      reviews: existingProduct?.reviews ?? 38,
      alt: newProdName,
      imageType: newProdImageType,
      customImage: resolvedCustomImg,
      imageKitFileId: resolvedCustomImg ? (uploadedImageKitInfo?.fileId || existingProduct?.imageKitFileId || null) : null
    }

    if (editingProductId !== null && onUpdateProduct) {
      onUpdateProduct(productPayload)
    } else if (onAddProduct) {
      onAddProduct(productPayload)
    }

    setEditingProductId(null)
    setUploadedImageKitInfo(null)
    setImageUploadError('')
    setShowAddModal(false)
  }

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = o.customer.toLowerCase().includes(searchOrder.toLowerCase()) || o.id.toLowerCase().includes(searchOrder.toLowerCase())
    const matchesFilter = orderFilter === 'all' || o.status.toLowerCase() === orderFilter.toLowerCase()
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-800 font-sans flex flex-col md:flex-row">
      {/* 1. Sidebar */}
      <aside className="w-full md:w-64 bg-[#07241a] text-stone-300 flex flex-col justify-between shrink-0 border-r border-[#0e4030]">
        <div>
          {/* Logo */}
          <div className="p-5 border-b border-[#0e4432] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌿</span>
              <div>
                <h1 className="font-serif font-bold text-base tracking-wider text-white">
                  KRIPALAM<span className="text-[#d4af37]">VEDA</span>
                </h1>
                <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-mono block">
                  Admin Dashboard
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition text-left cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#0b422a] text-white shadow-xs'
                  : 'hover:bg-[#0c382a] hover:text-white'
              }`}
            >
              <span className="text-base">📊</span>
              <span>Dashboard Overview</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg transition text-left cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#0b422a] text-white shadow-xs'
                  : 'hover:bg-[#0c382a] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-base">🛒</span>
                <span>Orders & Shipments</span>
              </div>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-1.5 py-0.5 rounded-full font-mono">
                {orders.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg transition text-left cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#0b422a] text-white shadow-xs'
                  : 'hover:bg-[#0c382a] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-base">📦</span>
                <span>Product Inventory</span>
              </div>
              <span className="bg-[#d4af37]/20 text-amber-300 text-[10px] px-1.5 py-0.5 rounded-full font-mono">
                {products.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('customers')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition text-left cursor-pointer ${
                activeTab === 'customers'
                  ? 'bg-[#0b422a] text-white shadow-xs'
                  : 'hover:bg-[#0c382a] hover:text-white'
              }`}
            >
              <span className="text-base">👥</span>
              <span>Customers & CRM</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition text-left cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#0b422a] text-white shadow-xs'
                  : 'hover:bg-[#0c382a] hover:text-white'
              }`}
            >
              <span className="text-base">⚙️</span>
              <span>Store Settings</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-[#0e4432] space-y-2">
          <div className="flex items-center gap-2.5 px-2 py-1.5 bg-[#0a3123] rounded-lg">
            <div className="w-8 h-8 rounded-full bg-[#145a42] text-amber-300 flex items-center justify-center font-bold text-xs border border-[#1d7355]">
              AD
            </div>
            <div className="overflow-hidden">
              <span className="text-xs font-bold text-white block truncate">Admin (Dr. Aditi)</span>
              <span className="text-[10px] text-emerald-300 block">Super Administrator</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={onBackToStore}
              className="w-full py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-[11px] font-bold rounded-lg transition cursor-pointer text-center"
            >
              ← Store
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="w-full py-2 bg-red-900/60 hover:bg-red-800 text-red-200 text-[11px] font-bold rounded-lg transition cursor-pointer text-center border border-red-800/80"
            >
              Logout ⎋
            </button>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between flex-wrap gap-4 sticky top-0 z-20">
          <div>
            <h2 className="text-xl font-serif font-bold text-gray-900 capitalize">
              {activeTab === 'overview' && 'Dashboard Overview'}
              {activeTab === 'orders' && 'Orders & Shipments'}
              {activeTab === 'products' && 'Product Inventory Management'}
              {activeTab === 'customers' && 'Customer Management'}
              {activeTab === 'settings' && 'Store Configuration'}
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Live Store Analytics & Fulfillment System • Kripalam Veda Life Sciences
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToStore}
              className="px-3.5 py-1.5 bg-emerald-50 text-[#0b422a] border border-[#0b422a]/30 hover:bg-emerald-100 text-xs font-bold rounded-lg transition cursor-pointer flex items-center gap-1.5"
            >
              <span>🌐</span> View Live Website
            </button>

            <button
              type="button"
              onClick={openAddProductModal}
              className="px-4 py-1.5 bg-[#0b422a] hover:bg-[#072d1c] text-white text-xs font-bold rounded-lg shadow-sm transition cursor-pointer flex items-center gap-1.5"
            >
              <span>+</span> Add Product
            </button>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="p-5 sm:p-8 space-y-6 flex-1">
          {/* Key Metric Stat Cards (Live from Firestore) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1 */}
            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs">
              <div className="flex items-center justify-between text-stone-500 text-xs">
                <span>Total Store Revenue</span>
                <span className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm">💰</span>
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">
                  ₹{orders.reduce((sum, o) => sum + (Number(o.amount) || 0), 0).toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                  Live
                </span>
              </div>
              <span className="text-[11px] text-stone-400 mt-1 block">Synced via Firebase Firestore</span>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs">
              <div className="flex items-center justify-between text-stone-500 text-xs">
                <span>Total Orders Placed</span>
                <span className="p-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm">🛒</span>
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">{orders.length}</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                  {orders.filter((o) => o.status === 'Delivered').length} Delivered
                </span>
              </div>
              <span className="text-[11px] text-stone-400 mt-1 block">
                {orders.filter((o) => o.status === 'Processing').length} pending processing
              </span>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs">
              <div className="flex items-center justify-between text-stone-500 text-xs">
                <span>Active Catalog SKUs</span>
                <span className="p-1.5 bg-purple-50 text-purple-700 rounded-lg text-sm">📦</span>
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">{products.length}</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                  In Stock
                </span>
              </div>
              <span className="text-[11px] text-stone-400 mt-1 block">Live storefront inventory</span>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-2xs">
              <div className="flex items-center justify-between text-stone-500 text-xs">
                <span>Inventory Alerts</span>
                <span className="p-1.5 bg-amber-50 text-amber-700 rounded-lg text-sm">⚠️</span>
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-amber-600">
                  {products.filter((p) => (p.stock || 0) < 20).length} Products
                </span>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                  Low Stock
                </span>
              </div>
              <span className="text-[11px] text-stone-400 mt-1 block">Threshold below 20 units</span>
            </div>
          </div>

          {/* Tab 1: Overview & Orders Table */}
          {(activeTab === 'overview' || activeTab === 'orders') && (
            <div className="bg-white rounded-xl border border-stone-200 shadow-2xs overflow-hidden">
              {/* Header with Search and Filter */}
              <div className="p-5 border-b border-stone-100 flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h3 className="font-serif font-bold text-base text-gray-900">
                    Recent Customer Orders
                  </h3>
                  <p className="text-xs text-stone-500">Live fulfillment status and payment details</p>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                  {/* Search */}
                  <input
                    type="text"
                    placeholder="Search by customer or Order ID..."
                    value={searchOrder}
                    onChange={(e) => setSearchOrder(e.target.value)}
                    className="px-3 py-1.5 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-[#0b422a] w-56 bg-stone-50"
                  />

                  {/* Status Filter */}
                  <select
                    value={orderFilter}
                    onChange={(e) => setOrderFilter(e.target.value)}
                    className="px-3 py-1.5 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-[#0b422a] bg-stone-50"
                  >
                    <option value="all">All Statuses</option>
                    <option value="delivered">Delivered</option>
                    <option value="in transit">In Transit</option>
                    <option value="processing">Processing</option>
                    <option value="dispatched">Dispatched</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-600">
                  <thead className="bg-stone-50 text-stone-500 font-bold uppercase text-[10px] tracking-wider border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3">Order ID</th>
                      <th className="px-5 py-3">Customer</th>
                      <th className="px-5 py-3">Items Ordered</th>
                      <th className="px-5 py-3">Amount</th>
                      <th className="px-5 py-3">Payment</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">Date</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-stone-50/80 transition">
                        <td className="px-5 py-3.5 font-mono font-bold text-gray-900">
                          {order.id}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-gray-800">
                          {order.customer}
                        </td>
                        <td className="px-5 py-3.5 text-stone-500 max-w-xs truncate">
                          {order.items}
                        </td>
                        <td className="px-5 py-3.5 font-bold text-gray-900">
                          ₹{order.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-600 font-mono text-[10px]">
                            {order.payment}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <select
                            value={order.status}
                            onChange={(e) => onUpdateOrderStatus && onUpdateOrderStatus(order.id, e.target.value)}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold border-0 cursor-pointer outline-none ${
                              order.status === 'Delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : order.status === 'In Transit'
                                ? 'bg-blue-100 text-blue-800'
                                : order.status === 'Dispatched'
                                ? 'bg-purple-100 text-purple-800'
                                : order.status === 'Cancelled'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            <option value="Processing">● Processing</option>
                            <option value="Dispatched">● Dispatched</option>
                            <option value="In Transit">● In Transit</option>
                            <option value="Delivered">● Delivered</option>
                            <option value="Cancelled">● Cancelled</option>
                          </select>
                        </td>
                        <td className="px-5 py-3.5 text-stone-400 text-[11px] whitespace-nowrap">
                          {order.date}
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setTrackingCourier(order.trackingCourier || 'Delhivery')
                              setTrackingNumber(order.trackingNumber || '')
                              setSelectedOrderDetails(order)
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b422a] hover:bg-[#072d1c] text-[#f3d993] hover:text-white rounded-lg text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-95"
                            title="View Full Order Details, Items & Address"
                          >
                            <span>👁️</span>
                            <span>View Order</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 2: Products Inventory Table */}
          {(activeTab === 'overview' || activeTab === 'products') && (
            <div className="bg-white rounded-xl border border-stone-200 shadow-2xs overflow-hidden">
              <div className="p-5 border-b border-stone-100 flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-base text-gray-900">
                    Product Stock & Catalog
                  </h3>
                  <p className="text-xs text-stone-500">Manage pricing, inventory batches, and product availability</p>
                </div>
                <button
                  type="button"
                  onClick={openAddProductModal}
                  className="px-3.5 py-1.5 bg-[#0b422a] hover:bg-[#072d1c] text-white text-xs font-bold rounded-lg cursor-pointer transition"
                >
                  + Add New SKU
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-600">
                  <thead className="bg-stone-50 text-stone-500 font-bold uppercase text-[10px] tracking-wider border-b border-stone-200">
                    <tr>
                      <th className="px-5 py-3">Product Name</th>
                      <th className="px-5 py-3">Category</th>
                      <th className="px-5 py-3">Selling Price</th>
                      <th className="px-5 py-3">Stock Units</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-stone-50/80 transition">
                        <td className="px-5 py-3.5 font-bold text-gray-900 flex items-center gap-2.5">
                          <img
                            src={getOptimizedImageUrl(p.image || catMoringa, { width: 96 })}
                            alt={p.name}
                            className="w-9 h-9 rounded-lg object-contain bg-stone-50 border border-stone-200 p-0.5 shrink-0"
                          />
                          <span>{p.name}</span>
                        </td>
                        <td className="px-5 py-3.5 text-stone-500">
                          {p.category}
                        </td>
                        <td className="px-5 py-3.5 font-bold text-gray-900">
                          ₹{p.price}
                        </td>
                        <td className="px-5 py-3.5 font-mono font-semibold">
                          {p.stock} units
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              p.status === 'In Stock'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => openEditProductModal(p)}
                            className="text-[#a68246] hover:underline font-bold text-xs mr-3 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to remove "${p.name}" from the store?`)) {
                                onDeleteProduct && onDeleteProduct(p.id)
                              }
                            }}
                            className="text-stone-400 hover:text-red-600 font-bold text-xs cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* 3. Split-Screen Live Preview Product Listing Studio */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-[1380px] h-[94vh] bg-[#0c1a14] rounded-2xl shadow-2xl overflow-hidden z-10 border border-[#194c39] flex flex-col">
            
            {/* Studio Top Header */}
            <div className="p-4 sm:px-6 bg-[#06140f] border-b border-[#164634] flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#0c382b] border border-[#d4af37]/40 text-amber-300 flex items-center justify-center text-lg font-bold shadow-xs">
                  ✨
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#d4af37] font-mono font-bold">
                    Command Center ❯ Product Studio
                  </div>
                  <h2 className="font-serif font-bold text-base sm:text-lg text-white">
                    {editingProductId !== null ? 'Edit Product & Update Live Store' : 'Add Product with Real-Time Store Live Preview'}
                  </h2>
                </div>
              </div>

              {/* View Switcher Tabs (Detail Page vs Card) */}
              <div className="flex items-center bg-[#0d261e] p-1 rounded-xl border border-[#1a513c]">
                <button
                  type="button"
                  onClick={() => setPreviewMode('detail')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                    previewMode === 'detail'
                      ? 'bg-[#0c382b] text-white shadow-xs border border-emerald-500/40'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  <span>📄</span>
                  <span>Product Page View</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('card')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                    previewMode === 'card'
                      ? 'bg-[#0c382b] text-white shadow-xs border border-emerald-500/40'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  <span>🎴</span>
                  <span>Store Card View</span>
                </button>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-[#143d2e] hover:bg-[#1d5641] text-stone-300 hover:text-white flex items-center justify-center text-sm font-bold cursor-pointer transition"
              >
                ✕
              </button>
            </div>

            {/* Split Screen Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
              
              {/* ================= LEFT COLUMN: FORM INPUTS (5 Cols) ================= */}
              <div className="lg:col-span-5 bg-[#091812] p-5 sm:p-6 overflow-y-auto border-r border-[#164634] space-y-4 text-xs text-stone-200">
                <div className="flex items-center justify-between pb-2 border-b border-[#143d2e]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
                    <span>✏️</span> Product Parameters
                  </span>
                  <span className="text-[10px] text-stone-400">Updates live on right ➔</span>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="e.g. Apple Beetroot Carrot Powder - Daily Detox"
                    className="w-full px-3 py-2 bg-[#0d261e] border border-[#1a513c] rounded-lg text-white placeholder:text-stone-500 outline-none focus:border-emerald-400"
                  />
                </div>

                {/* Category & Badge */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                      Category
                    </label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-[#0d261e] border border-[#1a513c] rounded-lg text-white outline-none focus:border-emerald-400"
                    >
                      <option value="Superfood Powders">Superfood Powders</option>
                      <option value="Ayurvedic Juices">Ayurvedic Juices</option>
                      <option value="Ayurvedic Tablets">Ayurvedic Tablets</option>
                      <option value="Metabolic Health">Metabolic Health</option>
                      <option value="Immunity & Joint">Immunity & Joint</option>
                      <option value="Herbal Teas">Herbal Teas</option>
                      <option value="Best Seller Combos">Best Seller Combos</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                      Badge / Tag
                    </label>
                    <select
                      value={newProdBadge}
                      onChange={(e) => setNewProdBadge(e.target.value)}
                      className="w-full px-3 py-2 bg-[#0d261e] border border-[#1a513c] rounded-lg text-white outline-none focus:border-emerald-400"
                    >
                      <option value="New Launch">New Launch</option>
                      <option value="Best Seller">Best Seller</option>
                      <option value="Top Rated">Top Rated</option>
                      <option value="Value Pack">Value Pack</option>
                    </select>
                  </div>
                </div>

                {/* Pricing & Stock */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                      Selling (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      placeholder="699"
                      className="w-full px-3 py-2 bg-[#0d261e] border border-[#1a513c] rounded-lg text-white placeholder:text-stone-500 outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                      MRP (₹)
                    </label>
                    <input
                      type="number"
                      value={newProdOriginalPrice}
                      onChange={(e) => setNewProdOriginalPrice(e.target.value)}
                      placeholder="899"
                      className="w-full px-3 py-2 bg-[#0d261e] border border-[#1a513c] rounded-lg text-white placeholder:text-stone-500 outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                      Stock
                    </label>
                    <input
                      type="number"
                      value={newProdStock}
                      onChange={(e) => setNewProdStock(e.target.value)}
                      placeholder="100"
                      className="w-full px-3 py-2 bg-[#0d261e] border border-[#1a513c] rounded-lg text-white placeholder:text-stone-500 outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                {/* Image Selection & ImageKit Upload */}
                <div>
                  <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                    Product Image (ImageKit Cloud CDN)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setNewProdImageType('moringa')
                        setCustomImageUrl('')
                      }}
                      className={`p-2 rounded-lg border text-[11px] font-semibold cursor-pointer transition flex items-center justify-center gap-1 ${
                        newProdImageType === 'moringa'
                          ? 'border-emerald-400 bg-[#0c382b] text-emerald-300 shadow-xs'
                          : 'border-[#1a513c] bg-[#0d261e] text-stone-400'
                      }`}
                    >
                      <span>🌿</span> Moringa
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setNewProdImageType('abc')
                        setCustomImageUrl('')
                      }}
                      className={`p-2 rounded-lg border text-[11px] font-semibold cursor-pointer transition flex items-center justify-center gap-1 ${
                        newProdImageType === 'abc'
                          ? 'border-emerald-400 bg-[#0c382b] text-emerald-300 shadow-xs'
                          : 'border-[#1a513c] bg-[#0d261e] text-stone-400'
                      }`}
                    >
                      <span>🍎</span> ABC Jar
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setNewProdImageType('prod-abc')
                        setCustomImageUrl('')
                      }}
                      className={`p-2 rounded-lg border text-[11px] font-semibold cursor-pointer transition flex items-center justify-center gap-1 ${
                        newProdImageType === 'prod-abc'
                          ? 'border-emerald-400 bg-[#0c382b] text-emerald-300 shadow-xs'
                          : 'border-[#1a513c] bg-[#0d261e] text-stone-400'
                      }`}
                    >
                      <span>🥫</span> ABC Tin
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setNewProdImageType('seabuckthorn')
                        setCustomImageUrl('')
                      }}
                      className={`p-2 rounded-lg border text-[11px] font-semibold cursor-pointer transition flex items-center justify-center gap-1 ${
                        newProdImageType === 'seabuckthorn'
                          ? 'border-emerald-400 bg-[#0c382b] text-emerald-300 shadow-xs'
                          : 'border-[#1a513c] bg-[#0d261e] text-stone-400'
                      }`}
                    >
                      <span>🍊</span> Seabuck
                    </button>

                    <button
                      type="button"
                      onClick={() => setNewProdImageType('custom')}
                      className={`p-2 rounded-lg border text-[11px] font-semibold cursor-pointer transition flex items-center justify-center gap-1 ${
                        newProdImageType === 'custom'
                          ? 'border-emerald-400 bg-[#0c382b] text-emerald-300 shadow-xs'
                          : 'border-[#1a513c] bg-[#0d261e] text-stone-400'
                      }`}
                    >
                      <span>☁️</span> ImageKit
                    </button>
                  </div>

                  {/* Direct ImageKit File Upload Box */}
                  <div className="mt-2.5 p-2.5 rounded-lg bg-[#0d261e] border border-dashed border-[#24684e]">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold cursor-pointer transition shadow-xs">
                        <span>{isUploadingImage ? '⏳' : '📤'}</span>
                        <span>{isUploadingImage ? 'Uploading to ImageKit...' : editingProductId !== null ? 'Change Photo via ImageKit' : 'Upload Photo to ImageKit'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageFileUpload}
                          disabled={isUploadingImage}
                          className="hidden"
                        />
                      </label>
                      {customImageUrl && isImageKitUrl(customImageUrl) && (
                        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                          ✓ ImageKit CDN Active
                        </span>
                      )}
                    </div>

                    {imageUploadError && (
                      <p className="mt-1.5 text-[11px] text-red-400 font-medium">
                        ⚠️ {imageUploadError}
                      </p>
                    )}

                    {newProdImageType === 'custom' && (
                      <input
                        type="url"
                        value={customImageUrl}
                        onChange={(e) => setCustomImageUrl(e.target.value)}
                        placeholder="ImageKit CDN URL or web link (https://ik.imagekit.io/...)"
                        className="mt-2 w-full px-3 py-2 bg-[#071812] border border-[#1a513c] rounded-lg text-white placeholder:text-stone-500 outline-none focus:border-emerald-400 text-[11px]"
                      />
                    )}
                  </div>
                </div>

                {/* Subtitle Highlight */}
                <div>
                  <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                    Subtitle Highlight
                  </label>
                  <input
                    type="text"
                    value={newProdSubtitle}
                    onChange={(e) => setNewProdSubtitle(e.target.value)}
                    placeholder="e.g. Pure Ayurvedic Formulation with Bioavailable Botanicals"
                    className="w-full px-3 py-2 bg-[#0d261e] border border-[#1a513c] rounded-lg text-white placeholder:text-stone-500 outline-none focus:border-emerald-400"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[11px] font-bold text-stone-300 uppercase mb-1">
                    Description & Benefits
                  </label>
                  <textarea
                    rows={3}
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Enter full product description..."
                    className="w-full px-3 py-2 bg-[#0d261e] border border-[#1a513c] rounded-lg text-white placeholder:text-stone-500 outline-none focus:border-emerald-400"
                  />
                </div>

                {/* Variant 1 & Variant 2 (Pick Your Size) */}
                <div className="pt-2 border-t border-[#143d2e] space-y-3">
                  <div className="text-[11px] font-bold text-emerald-400 uppercase">
                    Variant Configurations
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-stone-400 mb-1">Variant 1 Title</label>
                      <input
                        type="text"
                        value={newProdVariant}
                        onChange={(e) => setNewProdVariant(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-[#0d261e] border border-[#1a513c] rounded text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-stone-400 mb-1">Variant 1 Supply</label>
                      <input
                        type="text"
                        value={newProdSupply}
                        onChange={(e) => setNewProdSupply(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-[#0d261e] border border-[#1a513c] rounded text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-[10px] text-stone-400 mb-1">Variant 2 (Value Deal)</label>
                      <input
                        type="text"
                        value={newProdVariant2}
                        onChange={(e) => setNewProdVariant2(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-[#0d261e] border border-[#1a513c] rounded text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-stone-400 mb-1">Variant 2 Price (₹)</label>
                      <input
                        type="number"
                        value={newProdVariant2Price}
                        onChange={(e) => setNewProdVariant2Price(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-[#0d261e] border border-[#1a513c] rounded text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* ================= RIGHT COLUMN: LIVE STORE PREVIEW (7 Cols) ================= */}
              <div className="lg:col-span-7 bg-[#f8f9fa] p-5 sm:p-7 overflow-y-auto flex flex-col justify-between">
                <div>
                  {/* Top Bar with blinking dot */}
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                      </span>
                      <span className="font-mono text-xs font-bold text-stone-800 tracking-wider">
                        LIVE STORE PREVIEW
                      </span>
                    </div>
                    <span className="text-[11px] bg-stone-200 text-stone-700 px-2 py-0.5 rounded font-mono">
                      {previewMode === 'detail' ? 'Product Detail Layout' : 'Carousel Card Layout'}
                    </span>
                  </div>

                  {/* PREVIEW VIEW 1: FULL PRODUCT DETAIL PAGE (Matching Images 1 & 2) */}
                  {previewMode === 'detail' ? (
                    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-stone-200">
                      {/* Breadcrumbs */}
                      <div className="text-[11px] text-stone-400 mb-4 flex items-center gap-1.5 flex-wrap">
                        <span>Home</span>
                        <span>&gt;</span>
                        <span>Supplements</span>
                        <span>&gt;</span>
                        <span className="text-stone-800 font-semibold">{newProdName || 'Product Title'}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                        {/* Left: Product Image Box */}
                        <div className="md:col-span-5 flex flex-col items-center">
                          <div className="w-full aspect-square rounded-2xl bg-[#f7f5ed] border border-stone-200 p-4 flex items-center justify-center relative shadow-inner">
                            <img
                              src={getOptimizedImageUrl(previewImage, { width: 700 })}
                              alt={newProdName}
                              className="max-h-full max-w-full object-contain drop-shadow-md select-none"
                            />
                            <span className="absolute bottom-2 right-2 text-stone-400 text-xs">🔍</span>
                          </div>

                          {/* Thumbnails row */}
                          <div className="flex items-center gap-2 mt-3">
                            {[1, 2, 3].map((idx) => (
                              <div
                                key={idx}
                                className={`w-11 h-11 rounded-lg border p-1 flex items-center justify-center ${idx === 1 ? 'border-[#0b422a] bg-stone-50' : 'border-stone-200 opacity-60'}`}
                              >
                                <img src={getOptimizedImageUrl(previewImage, { width: 120 })} alt="thumb" className="w-full h-full object-contain" />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Right: Info & Variant selection */}
                        <div className="md:col-span-7 space-y-3.5 text-left">
                          {/* Rating */}
                          <div className="flex items-center gap-1.5 text-xs text-[#c59b27]">
                            <span>★★★★★</span>
                            <span className="font-bold text-stone-800">4.92</span>
                            <span className="text-stone-400">(38 reviews)</span>
                          </div>

                          {/* Product Title */}
                          <h1 className="font-serif font-bold text-xl sm:text-2xl text-stone-900 leading-snug">
                            {newProdName || 'Untitled Product'}
                          </h1>

                          {/* Subtitle */}
                          <p className="text-xs font-semibold text-stone-800">
                            {newProdSubtitle || 'Pure Ayurvedic Formulation with Bioavailable Botanicals'}
                          </p>

                          {/* Short Desc */}
                          <p className="text-[11px] text-stone-600 leading-relaxed line-clamp-3">
                            {newProdDesc || 'Ancient Ayurvedic wisdom meets modern clinical science.'}{' '}
                            <span className="text-[#b87333] font-bold cursor-pointer">Read More</span>
                          </p>

                          {/* Price Row */}
                          <div className="pt-2 border-t border-stone-100 flex items-center justify-between flex-wrap gap-2">
                            <div>
                              <span className="block text-[10px] text-stone-400 uppercase">
                                MRP (incl. of all taxes)
                              </span>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-2xl font-bold text-stone-900">
                                  ₹{previewSelectedVariant === 1 ? priceNum : (Number(newProdVariant2Price) || Math.round(priceNum * 1.8))}
                                </span>
                                {origPriceNum > 0 && (
                                  <span className="text-sm text-stone-400 line-through">
                                    ₹{previewSelectedVariant === 1 ? origPriceNum : Math.round(origPriceNum * 2)}
                                  </span>
                                )}
                                {discountPercent > 0 && (
                                  <span className="text-[10px] font-bold bg-[#fdf3e7] text-[#c05621] px-1.5 py-0.5 rounded">
                                    {discountPercent}% OFF
                                  </span>
                                )}
                              </div>
                            </div>

                            <span className="px-2.5 py-1 bg-[#d8f3e5] text-[#0b422a] text-[10px] font-bold rounded-full">
                              💊 60 capsules / pack
                            </span>
                          </div>

                          {/* Benefits Checklist */}
                          <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-700 bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                            <div className="flex items-center gap-1.5">
                              <span className="text-emerald-700 font-bold">✓</span>
                              <span className="truncate">Supports Daily Energy</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-emerald-700 font-bold">✓</span>
                              <span className="truncate">Aids Post-Workout Recovery</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-emerald-700 font-bold">✓</span>
                              <span className="truncate">Enhances Natural Immunity</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-emerald-700 font-bold">✓</span>
                              <span className="truncate">100% Natural & Vegetarian</span>
                            </div>
                          </div>

                          {/* Pick Your Size */}
                          <div className="pt-2">
                            <div className="text-xs font-serif font-bold text-stone-900 mb-1.5">
                              Pick Your Size
                            </div>

                            {/* Variant 1 */}
                            <div
                              onClick={() => setPreviewSelectedVariant(1)}
                              className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer mb-2 transition ${
                                previewSelectedVariant === 1 ? 'border-[#0b422a] bg-[#0b422a]/5' : 'border-stone-200'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${previewSelectedVariant === 1 ? 'border-[#0b422a]' : 'border-stone-400'}`}>
                                  {previewSelectedVariant === 1 && <div className="w-2 h-2 rounded-full bg-[#0b422a]" />}
                                </div>
                                <div>
                                  <span className="font-bold text-xs text-stone-900 block">{newProdVariant}</span>
                                  <span className="text-[9px] bg-[#fef5e7] text-[#9c6a1e] px-1 rounded">{newProdSupply}</span>
                                </div>
                              </div>
                              <span className="font-bold text-xs text-stone-900">₹{priceNum}</span>
                            </div>

                            {/* Variant 2 (Best Deal) */}
                            <div
                              onClick={() => setPreviewSelectedVariant(2)}
                              className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer relative transition ${
                                previewSelectedVariant === 2 ? 'border-[#0b422a] bg-[#0b422a]/5' : 'border-stone-200'
                              }`}
                            >
                              <span className="absolute -top-2 right-3 bg-[#e53e3e] text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">
                                BEST DEAL
                              </span>
                              <div className="flex items-center gap-2">
                                <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${previewSelectedVariant === 2 ? 'border-[#0b422a]' : 'border-stone-400'}`}>
                                  {previewSelectedVariant === 2 && <div className="w-2 h-2 rounded-full bg-[#0b422a]" />}
                                </div>
                                <div>
                                  <span className="font-bold text-xs text-stone-900 block">{newProdVariant2}</span>
                                  <span className="text-[9px] bg-[#fef5e7] text-[#9c6a1e] px-1 rounded">{newProdVariant2Supply}</span>
                                </div>
                              </div>
                              <span className="font-bold text-xs text-stone-900">₹{newProdVariant2Price}</span>
                            </div>
                          </div>

                          {/* Action Buttons Mock */}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              className="flex-1 bg-[#0b422a] text-white py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-xs"
                            >
                              Add To Cart
                            </button>
                            <button
                              type="button"
                              className="flex-1 bg-white border border-stone-800 text-stone-900 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider"
                            >
                              Buy Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* PREVIEW VIEW 2: STOREFRONT PRODUCT CARD */
                    <div className="flex justify-center py-6">
                      <div className="w-[280px] bg-white rounded-2xl border border-stone-200 shadow-md p-4 relative text-left">
                        <span className="absolute top-3 left-3 bg-[#0b422a] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                          {newProdBadge}
                        </span>

                        <div className="w-full h-44 rounded-xl bg-stone-50 flex items-center justify-center p-3 my-2">
                          <img src={getOptimizedImageUrl(previewImage, { width: 420 })} alt="preview" className="max-h-full object-contain" />
                        </div>

                        <div className="flex items-center gap-1 text-[11px] text-[#c59b27]">
                          <span>★★★★★</span>
                          <span className="font-bold text-stone-800">4.9</span>
                          <span className="text-stone-400">(38)</span>
                        </div>

                        <h3 className="font-serif font-bold text-sm text-stone-900 mt-1 line-clamp-2">
                          {newProdName || 'Product Title'}
                        </h3>

                        <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">
                          {newProdSubtitle || newProdDesc}
                        </p>

                        <div className="flex items-center gap-2 mt-3">
                          <span className="text-base font-bold text-stone-900">₹{priceNum}</span>
                          {origPriceNum > 0 && (
                            <span className="text-xs text-stone-400 line-through">₹{origPriceNum}</span>
                          )}
                          {discountPercent > 0 && (
                            <span className="text-[10px] font-bold bg-[#fdf3e7] text-[#c05621] px-1 rounded">
                              {discountPercent}% OFF
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          className="w-full mt-3 py-2 bg-[#0c382b] text-white rounded-lg text-xs font-bold uppercase"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Studio Bottom Bar */}
                <div className="mt-6 pt-4 border-t border-stone-300 flex items-center justify-between flex-wrap gap-3">
                  <div className="text-xs text-stone-500">
                    💡 All changes update on the right in real-time. Click <strong>"Publish Product"</strong> to make it live.
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="px-4 py-2 border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-xs font-bold rounded-lg cursor-pointer transition"
                    >
                      Discard & Close
                    </button>

                    <button
                      type="button"
                      onClick={handleCreateProduct}
                      className="px-6 py-2.5 bg-gradient-to-r from-[#0b422a] to-emerald-700 hover:from-[#072d1c] hover:to-emerald-800 text-[#f3d993] hover:text-white text-xs font-bold rounded-xl cursor-pointer transition shadow-lg flex items-center gap-2 active:scale-95"
                    >
                      <span>{editingProductId !== null ? '💾' : '🚀'}</span>
                      <span>{editingProductId !== null ? 'Save Changes to Live Store' : 'Publish Product to Live Store'}</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* 4. Full Order Details & Customer Shipping Address Modal */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs animate-fadeIn">
          <div className="fixed inset-0" onClick={() => setSelectedOrderDetails(null)} />
          <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-10 flex flex-col max-h-[92vh]">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-[#07241a] text-white flex items-center justify-between border-b border-[#0e4432]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#0b422a] border border-[#d4af37]/40 text-amber-300 flex items-center justify-center text-lg font-bold shadow-xs">
                  📦
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-mono font-bold text-base sm:text-lg text-white">
                      Order #{selectedOrderDetails.id}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40">
                      ● {selectedOrderDetails.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Placed on: {selectedOrderDetails.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e3b2b] hover:bg-[#15543e] text-xs font-semibold text-stone-200 cursor-pointer transition border border-emerald-500/30"
                >
                  <span>🖨️</span> Print Slip
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedOrderDetails(null)}
                  className="w-8 h-8 rounded-full bg-[#0e3b2b] hover:bg-[#15543e] text-stone-300 hover:text-white flex items-center justify-center text-sm font-bold cursor-pointer transition"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              
              {/* Row 1: Customer Details & Complete Delivery Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Customer Information Card */}
                <div className="bg-[#f8f9fa] border border-stone-200/90 rounded-xl p-4 text-xs space-y-2">
                  <div className="font-bold text-stone-900 text-xs uppercase tracking-wider flex items-center gap-1.5 text-stone-700 pb-2 border-b border-stone-200">
                    <span>👤</span> Customer Information
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[11px]">Full Name:</span>
                    <strong className="text-sm text-stone-900">{selectedOrderDetails.customer}</strong>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[11px]">Mobile Phone:</span>
                    <strong className="text-stone-800 text-xs font-mono">{selectedOrderDetails.phone || '+91 9653068784'}</strong>
                  </div>
                  <div className="pt-2 flex items-center gap-2">
                    <a
                      href={`tel:${selectedOrderDetails.phone || '+919653068784'}`}
                      className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold rounded-lg text-xs inline-flex items-center gap-1 transition"
                    >
                      <span>📞</span> Call Customer
                    </a>
                    <a
                      href={`https://wa.me/${(selectedOrderDetails.phone || '919653068784').replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-green-100 hover:bg-green-200 text-green-800 font-bold rounded-lg text-xs inline-flex items-center gap-1 transition"
                    >
                      <span>💬</span> WhatsApp
                    </a>
                  </div>
                </div>

                {/* Delivery Address Card */}
                <div className="bg-[#fcfbf7] border border-amber-200/80 rounded-xl p-4 text-xs space-y-2">
                  <div className="font-bold text-stone-900 text-xs uppercase tracking-wider flex items-center gap-1.5 text-stone-700 pb-2 border-b border-amber-200/60">
                    <span>📍</span> Full Delivery Address
                  </div>
                  <div className="text-stone-800 leading-relaxed text-xs font-medium">
                    {selectedOrderDetails.deliveryAddress || 'Flat 402, Green Valley Apartments, Vasant Kunj Sector C, New Delhi, Delhi - 110070'}
                  </div>
                  <div className="pt-2 flex items-center gap-2 text-[11px] text-stone-500">
                    <span className="px-2 py-0.5 rounded bg-amber-100/70 text-amber-900 font-semibold">
                      Doorstep Delivery
                    </span>
                    <span>• India Standard Shipping</span>
                  </div>
                </div>
              </div>

              {/* Row 2: Booked Products List */}
              <div className="border border-stone-200 rounded-xl overflow-hidden">
                <div className="bg-stone-50 px-4 py-2.5 border-b border-stone-200 font-bold text-xs uppercase tracking-wider text-stone-700 flex items-center justify-between">
                  <span>🛍️ Items Booked in this Order</span>
                  <span className="text-[11px] text-stone-500 font-normal">
                    {selectedOrderDetails.itemsList ? `${selectedOrderDetails.itemsList.length} unique item(s)` : 'Item Details'}
                  </span>
                </div>

                <div className="divide-y divide-stone-100">
                  {selectedOrderDetails.itemsList && selectedOrderDetails.itemsList.length > 0 ? (
                    selectedOrderDetails.itemsList.map((item, idx) => (
                      <div key={idx} className="p-3.5 flex items-center justify-between gap-4 hover:bg-stone-50/50 transition">
                        <div className="flex items-center gap-3">
                          <img
                            src={getOptimizedImageUrl(item.image || catMoringa, { width: 140 })}
                            alt={item.name}
                            className="w-14 h-14 object-contain rounded-lg bg-stone-50 p-1 border border-stone-200 shrink-0"
                          />
                          <div>
                            <h4 className="font-bold text-xs sm:text-sm text-stone-900 leading-snug">
                              {item.name}
                            </h4>
                            <div className="flex items-center gap-2 text-stone-500 text-[11px] mt-0.5">
                              <span>Variant: <strong className="text-stone-700">{item.variant || 'Standard'}</strong></span>
                              <span>•</span>
                              <span>Qty: <strong className="text-stone-900 font-mono">x {item.quantity}</strong></span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="font-bold text-xs sm:text-sm text-stone-900">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </div>
                          <div className="text-[10px] text-stone-400">
                            (₹{item.price} each)
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-center text-xl">
                          🌿
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-stone-900">
                            {selectedOrderDetails.items}
                          </h4>
                          <span className="text-[11px] text-stone-500">Authentic Formulation</span>
                        </div>
                      </div>
                      <div className="font-bold text-xs text-stone-900">
                        ₹{selectedOrderDetails.amount.toLocaleString('en-IN')}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Row 3: Payment & Fulfillment Control */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Payment Information */}
                <div className="bg-[#f8f9fa] border border-stone-200 rounded-xl p-4 text-xs space-y-2">
                  <div className="font-bold text-stone-700 text-xs uppercase tracking-wider pb-2 border-b border-stone-200 flex items-center justify-between">
                    <span>💳 Payment Details</span>
                    <span className="text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded text-[10px]">
                      {selectedOrderDetails.payment?.includes('COD') ? 'Cash on Delivery' : 'Verified Paid'}
                    </span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Payment Method:</span>
                    <strong className="text-stone-900">{selectedOrderDetails.payment}</strong>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal:</span>
                    <span>₹{selectedOrderDetails.subtotal || selectedOrderDetails.amount}</span>
                  </div>
                  {selectedOrderDetails.discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount:</span>
                      <span>-₹{selectedOrderDetails.discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping Fee:</span>
                    <span className="text-emerald-700 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-200">
                    <span>Total Order Amount:</span>
                    <span className="text-[#0c382b] text-base">₹{selectedOrderDetails.amount.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Shipping & Status Management */}
                <div className="bg-[#f8f9fa] border border-stone-200 rounded-xl p-4 text-xs space-y-3">
                  <div className="font-bold text-stone-700 text-xs uppercase tracking-wider pb-2 border-b border-stone-200">
                    🚚 Fulfillment & Courier Status
                  </div>

                  <div>
                    <label className="block text-stone-600 font-medium mb-1">
                      Update Order Status:
                    </label>
                    <select
                      value={selectedOrderDetails.status}
                      onChange={(e) => {
                        const newStatus = e.target.value
                        setSelectedOrderDetails({ ...selectedOrderDetails, status: newStatus })
                        if (onUpdateOrderStatus) {
                          onUpdateOrderStatus(selectedOrderDetails.id, newStatus)
                        }
                      }}
                      className="w-full p-2 bg-white border border-stone-300 rounded-lg text-xs font-bold text-stone-900 outline-none focus:border-[#0c382b]"
                    >
                      <option value="Processing">● Processing (Packaging)</option>
                      <option value="Dispatched">● Dispatched (Handed to courier)</option>
                      <option value="In Transit">● In Transit (On the way)</option>
                      <option value="Delivered">● Delivered (Successfully received)</option>
                      <option value="Cancelled">● Cancelled</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-stone-600 mb-1 font-medium">Courier Partner</label>
                      <select
                        value={trackingCourier}
                        onChange={(e) => setTrackingCourier(e.target.value)}
                        className="w-full p-2 bg-white border border-stone-300 rounded-lg text-xs outline-none"
                      >
                        <option value="Delhivery">Delhivery</option>
                        <option value="Blue Dart">Blue Dart</option>
                        <option value="DTDC">DTDC</option>
                        <option value="Ekart">Ekart</option>
                        <option value="India Post">India Post</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-stone-600 mb-1 font-medium">Tracking AWB #</label>
                      <input
                        type="text"
                        placeholder="e.g. DEL-829184"
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e.target.value)}
                        className="w-full p-2 bg-white border border-stone-300 rounded-lg text-xs outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between">
              <span className="text-[11px] text-stone-500">
                Status changes update in real-time on customer's account dashboard.
              </span>
              <button
                type="button"
                onClick={() => {
                  if (onUpdateOrderStatus && selectedOrderDetails) {
                    onUpdateOrderStatus(selectedOrderDetails.id, selectedOrderDetails.status, {
                      trackingCourier,
                      trackingNumber: trackingNumber.trim(),
                    })
                  }
                  setSelectedOrderDetails(null)
                }}
                className="px-5 py-2 bg-[#0c382b] hover:bg-[#124d3a] text-white text-xs font-bold rounded-lg cursor-pointer transition shadow-xs"
              >
                Save & Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashborad

