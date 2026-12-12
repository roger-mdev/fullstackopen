const router = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')

router.post('/reset', async (req, res) => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  res.status(204).end()
})

router.post('/blogs/bulk', async (req, res) => {
  const items = req.body

  if (!req.user) {
    return res.status(401).json({ error: 'token missing or invalid' })
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'body must be a non-empty array' })
  }
  const user = req.user

  const blogsToSave = items.map(item => ({ ...item, user: user.id }))

  const savedBlogs = await Blog.insertMany(blogsToSave)

  user.blogs = user.blogs.concat(savedBlogs.map(b => b._id))
  await user.save()

  const populated = await Blog.populate(savedBlogs, {
    path: 'user',
    select: { username: 1, name: 1 }
  })
  res.status(201).json(populated)
})

module.exports = router