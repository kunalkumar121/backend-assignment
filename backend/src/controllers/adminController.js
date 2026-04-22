const { asyncHandler } = require('../middleware/asyncHandler')
const { User } = require('../models/User')

const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-passwordHash').sort({ createdAt: -1 })
  res.status(200).json(users)
})

const deleteAllUsers = asyncHandler(async (req, res) => {
  await User.deleteMany({})
  res.status(204).send()
})

module.exports = { listUsers, deleteAllUsers }
