import { initializeApp, getApps } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'
import { getAnalytics, isSupported } from 'firebase/analytics'

const cleanEnv = (val) => (typeof val === 'string' ? val.trim() : '')

const firebaseConfig = {
  apiKey: cleanEnv(import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: cleanEnv(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: cleanEnv(import.meta.env.VITE_FIREBASE_PROJECT_ID),
  storageBucket: cleanEnv(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: cleanEnv(import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: cleanEnv(import.meta.env.VITE_FIREBASE_APP_ID),
  measurementId: cleanEnv(import.meta.env.VITE_FIREBASE_MEASUREMENT_ID),
}

let app = null
let db = null
let auth = null
let storage = null
let analytics = null

if (firebaseConfig.apiKey && firebaseConfig.projectId) {
  try {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
    db = getFirestore(app)
    auth = getAuth(app)
    storage = getStorage(app)

    if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
      isSupported()
        .then((supported) => {
          if (supported) {
            analytics = getAnalytics(app)
          }
        })
        .catch(() => {})
    }
  } catch (err) {
    console.warn('Firebase initialization skipped:', err?.message || err)
  }
} else {
  console.warn('Firebase env variables missing; running with local storefront fallback.')
}

export { app, db, auth, storage, analytics }
