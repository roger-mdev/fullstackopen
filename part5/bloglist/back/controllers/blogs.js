const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const logger = require('../utils/logger')

blogsRouter.get('/', async (req, res) => {
  const blogs = await Blog
    .find({}).populate('user', { blogs: 0 })
  res.json(blogs)
})

blogsRouter.post('/', async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'token missing or invalid' })
  }
  const user = req.user
  
  if ( process.env.NODE_ENV !== 'test' ) {
    logger.info(req.body)
  }

  const blog = new Blog({ ...req.body, user: user.id })

  const savedBlog = await blog.save()
  user.blogs = user.blogs.concat(savedBlog._id)
  await user.save()
  
  await savedBlog.populate('user', { username: 1, name: 1})
  res.status(201).json(savedBlog)
})

blogsRouter.patch('/:id', async (req, res) => {
  const updated = await Blog.findByIdAndUpdate(req.params.id, 
    req.body,
    {runValidators: true, returnDocument: 'after'}
  )
  res.status(204).json(updated)
})

blogsRouter.delete('/:id', async (req, res) => {
  const user = req.user
  const blogToDelete = await Blog.findById(req.params.id)
  
  if (user.id.toString() === blogToDelete.user.toString()) {
    await Blog.findByIdAndDelete(req.params.id)
    res.status(204).end()
  } else {
    res.status(401).json({ error: "unauthorized action" })
  }
})

module.exports = blogsRouter