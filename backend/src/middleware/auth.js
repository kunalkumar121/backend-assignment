const jwt = require('jsonwebtoken')
const { requireEnv } = require('../utils/env')
const { User } = require('../models/User')

async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Missing or invalid Authorization header' })
    }

    const token = authHeader.slice('Bearer '.length)
    const secret = requireEnv('JWT_SECRET')

    const decoded = jwt.verify(token, secret)
    const user = await User.findById(decoded.sub).select('-passwordHash')
    if (!user) {
      return res.status(401).json({ message: 'User no longer exists' })
    }

    req.user = user
    return next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

function requireRole(...roles) {
  return function roleMiddleware(req, res, next) {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' })
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' })
    }
    return next()
  }
}

module.exports = { protect, requireRole }
