const User = require('../models/user')
const Blog = require('../models/blog')
const userRouter = require('express').Router()
const logger = require('../utils/logger')
const bcrypt = require('bcrypt')

userRouter.get('/', async (req, res) => {
  const users = await User
    .find({}).populate('blogs')
  res.json(users)
})

userRouter.post('/', async (req, res) => {
  const { name, username, password } = req.body
  const saltRounds = 10
  
  if (password === undefined) {
    res.status(400).json({error: 'password missing'})
  } else if (password.length < 3) {
    res.status(400).json({error: 'password too short'})
  }

  const passwordHash = await bcrypt.hash(password, saltRounds)

  const user = new User({
    name, 
    username,
    passwordHash
  })

  const result = await user.save()
  res.status(201).json(result)
})

userRouter.delete('/:id', async (req, res) => {
  const id = req.params.id
  const userToRemove = await User.findByIdAndDelete(id)

  res.status(200).json({
    message: `${userToRemove.name} has been removed from the user database`
  })
})

module.exports = userRouter