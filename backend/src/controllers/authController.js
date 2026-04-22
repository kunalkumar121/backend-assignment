const jwt = require('jsonwebtoken')
const { z } = require('zod')
const { User } = require('../models/User')
const { asyncHandler } = require('../middleware/asyncHandler')
const { requireEnv } = require('../utils/env')

const registerSchema = z.object({
  name: z.string().min(1).max(80),
  email: z.string().email().max(120),
  password: z.string().min(8).max(128),
})

const loginSchema = z.object({
  email: z.string().email().max(120),
  password: z.string().min(1).max(128),
})

function signToken(userId) {
  const secret = requireEnv('JWT_SECRET')
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d'
  return jwt.sign({}, secret, { subject: String(userId), expiresIn })
}

const register = asyncHandler(async (req, res) => {
  const input = registerSchema.parse(req.body)

  const existing = await User.findOne({ email: input.email })
  if (existing) return res.status(409).json({ message: 'Email already registered' })

  const passwordHash = await User.hashPassword(input.password)
  const user = await User.create({ name: input.name, email: input.email, passwordHash, role: 'user' })

  const token = signToken(user._id)
  return res.status(201).json({
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

const login = asyncHandler(async (req, res) => {
  const input = loginSchema.parse(req.body)

  const user = await User.findOne({ email: input.email })
  if (!user) return res.status(401).json({ message: 'Invalid credentials' })

  const ok = await user.comparePassword(input.password)
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' })

  const token = signToken(user._id)
  return res.status(200).json({
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

module.exports = { register, login }
