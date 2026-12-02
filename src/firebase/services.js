import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from 'firebase/auth'
import { db, auth } from './config'

const PRODUCTS_COL = 'products'
const ORDERS_COL = 'orders'
const USERS_COL = 'users'
const SUBSCRIBERS_COL = 'subscribers'

const sanitizeProductForDb = (product) => {
  const { image, ...rest } = product
  const isInlineHuge = typeof product.customImage === 'string' && product.customImage.length > 200000
  return {
    ...rest,
    customImage: isInlineHuge ? null : product.customImage || null,
    updatedAt: serverTimestamp(),
  }
}

const sanitizeOrderForDb = (order) => {
  const sanitizedItemsList = Array.isArray(order.itemsList)
    ? order.itemsList.map((item) => {
        const isDataUri = typeof item.image === 'string' && item.image.startsWith('data:')
        return {
          id: item.id,
          name: item.name,
          price: item.price,
          originalPrice: item.originalPrice || item.price,
          variant: item.variant || 'Standard',
          quantity: item.quantity || 1,
          image: isDataUri ? '' : item.image || '',
        }
      })
    : []

  return {
    ...order,
    itemsList: sanitizedItemsList,
    createdAt: serverTimestamp(),
    createdAtMs: Date.now(),
  }
}

export const subscribeToProducts = (defaultProducts, resolveImage, onUpdate, onError) => {
  if (!db) {
    onUpdate(defaultProducts)
    return () => {}
  }
  const colRef = collection(db, PRODUCTS_COL)

  // Seed default products once if Firestore collection is empty
  getDocs(colRef)
    .then(async (snap) => {
      if (snap.empty && defaultProducts?.length) {
        const batch = writeBatch(db)
        defaultProducts.forEach((p) => {
          const docRef = doc(db, PRODUCTS_COL, String(p.id))
          batch.set(docRef, { ...sanitizeProductForDb(p), createdAt: serverTimestamp() })
        })
        await batch.commit()
      }
    })
    .catch((err) => {
      if (onError) onError(err)
    })

  return onSnapshot(
    colRef,
    (snapshot) => {
      if (snapshot.empty) {
        onUpdate(defaultProducts)
        return
      }
      const list = snapshot.docs.map((d) => {
        const data = d.data()
        const numericId = Number(d.id)
        const id = Number.isNaN(numericId) ? d.id : numericId
        const item = { ...data, id }
        return {
          ...item,
          image: item.customImage || resolveImage(item),
        }
      })
      // Keep ABC Powder (2) and Seabuckthorn (6) featured at the front
      const prioritized = [
        ...list.filter((p) => p.id === 2 || p.id === 6),
        ...list.filter((p) => p.id !== 2 && p.id !== 6),
      ]
      onUpdate(prioritized)
    },
    (err) => {
      if (onError) onError(err)
    }
  )
}

export const addProductToDb = async (product) => {
  if (!db) return
  const docId = String(product.id || Date.now())
  await setDoc(doc(db, PRODUCTS_COL, docId), {
    ...sanitizeProductForDb({ ...product, id: product.id || docId }),
    createdAt: serverTimestamp(),
  })
}

export const updateProductInDb = async (product) => {
  if (!db) return
  const docId = String(product.id)
  if (!docId) return
  await setDoc(
    doc(db, PRODUCTS_COL, docId),
    sanitizeProductForDb({ ...product, id: product.id }),
    { merge: true }
  )
}

export const deleteProductFromDb = async (productId) => {
  if (!db) return
  await deleteDoc(doc(db, PRODUCTS_COL, String(productId)))
}

export const subscribeToOrders = (defaultOrders, onUpdate, onError) => {
  if (!db) {
    onUpdate(defaultOrders)
    return () => {}
  }
  const q = query(collection(db, ORDERS_COL), orderBy('createdAtMs', 'desc'))

  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onUpdate(defaultOrders)
        return
      }
      const list = snapshot.docs.map((d) => ({
        ...d.data(),
        id: d.data().id || d.id,
      }))
      onUpdate(list)
    },
    (err) => {
      if (onError) onError(err)
    }
  )
}

export const createOrderInDb = async (order) => {
  const payload = sanitizeOrderForDb(order)
  if (!db) return payload
  await setDoc(doc(db, ORDERS_COL, String(order.id)), payload)
  return payload
}

export const updateOrderInDb = async (orderId, updates) => {
  if (!db) return
  await updateDoc(doc(db, ORDERS_COL, String(orderId)), {
    ...updates,
    updatedAt: serverTimestamp(),
  })
}

export const getOrCreateUserProfile = async (rawPhone, defaults = {}) => {
  const cleanPhone = String(rawPhone).replace(/\D/g, '')
  if (!db) {
    return {
      firstName: defaults.firstName || '',
      lastName: defaults.lastName || '',
      phone: `+91 ${cleanPhone}`,
      rawPhone: cleanPhone,
      email: defaults.email || '',
      addresses: defaults.addresses || [],
    }
  }
  const userRef = doc(db, USERS_COL, cleanPhone)
  const snap = await getDoc(userRef)

  if (snap.exists()) {
    return snap.data()
  }

  const profile = {
    firstName: defaults.firstName || '',
    lastName: defaults.lastName || '',
    phone: `+91 ${cleanPhone}`,
    rawPhone: cleanPhone,
    email: defaults.email || '',
    addresses: defaults.addresses || [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }
  await setDoc(userRef, profile)
  return profile
}

export const updateUserProfileInDb = async (rawPhone, updates) => {
  const cleanPhone = String(rawPhone).replace(/\D/g, '')
  if (!cleanPhone || !db) return
  const userRef = doc(db, USERS_COL, cleanPhone)
  await setDoc(
    userRef,
    {
      ...updates,
      rawPhone: cleanPhone,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  )
}

export const subscribeNewsletterInDb = async (email) => {
  const cleanEmail = email.trim().toLowerCase()
  if (!cleanEmail || !db) return
  await addDoc(collection(db, SUBSCRIBERS_COL), {
    email: cleanEmail,
    subscribedAt: serverTimestamp(),
  })
}

export const adminSignInWithFirebase = async (email, password) => {
  if (!auth) throw { code: 'auth/configuration-not-found' }
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password)
  return credential.user
}

export const adminCreateWithFirebase = async (email, password) => {
  if (!auth) throw { code: 'auth/configuration-not-found' }
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
  return credential.user
}

export const firebaseLogout = async () => {
  if (!auth) return
  await signOut(auth)
}

export const subscribeAuthState = (callback) => {
  if (!auth) return () => {}
  return onAuthStateChanged(auth, callback)
}

export const sendFirebasePhoneOtp = async (phone10Digits, containerId = 'recaptcha-container') => {
  if (!auth) throw { code: 'auth/configuration-not-found' }
  const clean = phone10Digits.replace(/\D/g, '')
  if (typeof window !== 'undefined') {
    if (window.kvRecaptchaVerifier) {
      try {
        window.kvRecaptchaVerifier.clear()
      } catch {}
    }
    window.kvRecaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
    })
  }
  const confirmationResult = await signInWithPhoneNumber(
    auth,
    `+91${clean}`,
    window.kvRecaptchaVerifier
  )
  return confirmationResult
}

export const verifyFirebasePhoneOtp = async (confirmationResult, otpCode) => {
  const result = await confirmationResult.confirm(otpCode)
  return result.user
}
