import crypto from 'node:crypto'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

function imagekitAuthPlugin(privateKey) {
  return {
    name: 'imagekit-auth-middleware',
    configureServer(server) {
      server.middlewares.use('/api/imagekit-auth', (req, res, next) => {
        if (req.method !== 'GET') {
          next()
          return
        }
        if (!privateKey) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'IMAGEKIT_PRIVATE_KEY missing in .env' }))
          return
        }
        const token = crypto.randomUUID()
        const expire = Math.floor(Date.now() / 1000) + 2400
        const signature = crypto
          .createHmac('sha1', privateKey)
          .update(token + expire)
          .digest('hex')

        res.statusCode = 200
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ token, expire, signature }))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss(), imagekitAuthPlugin(env.IMAGEKIT_PRIVATE_KEY)],
  }
})
