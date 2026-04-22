const { z } = require('zod')
const { Task } = require('../models/Task')
const { asyncHandler } = require('../middleware/asyncHandler')

const createTaskSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(2000).optional().default(''),
})

const updateTaskSchema = z.object({
  title: z.string().min(1).max(120).optional(),
  description: z.string().max(2000).optional(),
})

const createTask = asyncHandler(async (req, res) => {
  const input = createTaskSchema.parse(req.body)
  const task = await Task.create({ ...input, userId: req.user._id })
  res.status(201).json(task)
})

const getMyTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 })
  res.status(200).json(tasks)
})

const updateTask = asyncHandler(async (req, res) => {
  const input = updateTaskSchema.parse(req.body)

  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id })
  if (!task) return res.status(404).json({ message: 'Task not found' })

  if (input.title !== undefined) task.title = input.title
  if (input.description !== undefined) task.description = input.description

  await task.save()
  res.status(200).json(task)
})

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id })
  if (!task) return res.status(404).json({ message: 'Task not found' })

  await task.deleteOne()
  res.status(204).send()
})

module.exports = { createTask, getMyTasks, updateTask, deleteTask }
