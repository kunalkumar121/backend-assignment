const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const USER_ROLES = ['user', 'admin']

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 120 },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: USER_ROLES, default: 'user' },
  },
  { timestamps: true }
)

userSchema.methods.comparePassword = function comparePassword(plain) {
  return bcrypt.compare(plain, this.passwordHash)
}

userSchema.statics.hashPassword = async function hashPassword(plain) {
  const saltRounds = 12
  return bcrypt.hash(plain, saltRounds)
}

const User = mongoose.model('User', userSchema)

module.exports = { User, USER_ROLES }
