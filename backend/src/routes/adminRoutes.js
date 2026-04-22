const express = require('express')
const { protect, requireRole } = require('../middleware/auth')
const { listUsers, deleteAllUsers } = require('../controllers/adminController')

const router = express.Router()

router.use(protect, requireRole('admin'))

router.get('/users', listUsers)
router.delete('/users', deleteAllUsers)

module.exports = { adminRouter: router }
