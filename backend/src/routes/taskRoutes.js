const express = require('express')
const { protect } = require('../middleware/auth')
const { createTask, getMyTasks, updateTask, deleteTask } = require('../controllers/taskController')

const router = express.Router()

router.use(protect)

router.post('/', createTask)
router.get('/me', getMyTasks)
router.patch('/:id', updateTask)
router.delete('/:id', deleteTask)

module.exports = { taskRouter: router }
