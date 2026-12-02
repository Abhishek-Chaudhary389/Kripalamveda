import crypto from 'node:crypto'

export default function handler(req, res) {
  if (req.method && req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY
  if (!privateKey) {
    res.status(500).json({ error: 'IMAGEKIT_PRIVATE_KEY is not configured' })
    return
  }

  const token = crypto.randomUUID()
  const expire = Math.floor(Date.now() / 1000) + 2400
  const signature = crypto
    .createHmac('sha1', privateKey)
    .update(token + expire)
    .digest('hex')

  res.status(200).json({ token, expire, signature })
}
