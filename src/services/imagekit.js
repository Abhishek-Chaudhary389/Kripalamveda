const IMAGEKIT_UPLOAD_ENDPOINT = 'https://upload.imagekit.io/api/v1/files/upload'
const IMAGEKIT_PUBLIC_KEY = import.meta.env.VITE_IMAGEKIT_PUBLIC_KEY
const IMAGEKIT_URL_ENDPOINT = (import.meta.env.VITE_IMAGEKIT_URL_ENDPOINT || '').replace(/\/+$/, '')

/**
 * Check if a URL belongs to ImageKit CDN or can be resolved through the configured endpoint.
 */
export function isImageKitUrl(src) {
  return typeof src === 'string' && src.includes('ik.imagekit.io/')
}

/**
 * Append ImageKit URL transformation parameters (`w`, `h`, `q-auto`, `f-auto`)
 * cleanly for `ik.imagekit.io` CDN URLs (or relative paths when URL endpoint is configured).
 * Returns local bundled Vite assets or non-ImageKit URLs untouched.
 */
export function getOptimizedImageUrl(src, { width, height, quality = 'auto', format = 'auto' } = {}) {
  if (!src || typeof src !== 'string') return src
  if (src.startsWith('data:') || src.startsWith('blob:')) return src

  let resolvedUrl = src
  if (!/^https?:\/\//i.test(src) && !src.startsWith('/') && IMAGEKIT_URL_ENDPOINT) {
    resolvedUrl = `${IMAGEKIT_URL_ENDPOINT}/${src.replace(/^\/+/, '')}`
  }

  if (!isImageKitUrl(resolvedUrl)) return src

  const transforms = []
  if (width) transforms.push(`w-${width}`)
  if (height) transforms.push(`h-${height}`)
  if (quality) transforms.push(`q-${quality}`)
  if (format) transforms.push(`f-${format}`)

  if (transforms.length === 0) return resolvedUrl

  try {
    const parsed = new URL(resolvedUrl)
    parsed.searchParams.set('tr', transforms.join(','))
    return parsed.toString()
  } catch {
    const sep = resolvedUrl.includes('?') ? '&' : '?'
    return `${resolvedUrl}${sep}tr=${transforms.join(',')}`
  }
}

/**
 * Upload an image File/Blob directly to ImageKit using a server-signed HMAC-SHA1 auth payload
 * from `/api/imagekit-auth` so the private key never leaves the server.
 */
export async function uploadImageToImageKit(file, folder = '/kripalam-veda/products') {
  if (!file) {
    throw new Error('No file selected for upload.')
  }
  if (!IMAGEKIT_PUBLIC_KEY) {
    throw new Error('VITE_IMAGEKIT_PUBLIC_KEY is missing in .env.')
  }

  const authResponse = await fetch('/api/imagekit-auth')
  if (!authResponse.ok) {
    const errText = await authResponse.text().catch(() => '')
    throw new Error(`ImageKit auth failed (${authResponse.status}): ${errText || 'Check /api/imagekit-auth'}`)
  }

  const { token, expire, signature } = await authResponse.json()
  if (!token || !expire || !signature) {
    throw new Error('Invalid ImageKit auth response.')
  }

  const formData = new FormData()
  formData.append('file', file)
  formData.append('fileName', file.name || `kripalam-${Date.now()}.jpg`)
  formData.append('publicKey', IMAGEKIT_PUBLIC_KEY)
  formData.append('signature', signature)
  formData.append('expire', String(expire))
  formData.append('token', token)
  formData.append('useUniqueFileName', 'true')
  formData.append('folder', folder)

  const uploadResponse = await fetch(IMAGEKIT_UPLOAD_ENDPOINT, {
    method: 'POST',
    body: formData,
  })

  const data = await uploadResponse.json().catch(() => ({}))
  if (!uploadResponse.ok || !data?.url) {
    throw new Error(data?.message || `ImageKit upload failed (${uploadResponse.status})`)
  }

  return {
    url: data.url,
    thumbnailUrl: data.thumbnailUrl || data.url,
    fileId: data.fileId,
    name: data.name,
  }
}
