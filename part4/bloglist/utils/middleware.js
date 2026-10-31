const logger =  require('./logger')
const User = require('../models/user')
const jwt = require('jsonwebtoken')

const errorHandler = (err, req, res, next) => {
  logger.error(err.message)

  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message })
  } else if (err.name === 'CastError') {
    return res.status(400).json({ error: err.message })
  } else if (err.name === 'MongoServerError' && err.code === 11000) {
    return res.status(400).json({ error: 'expected `username` to be unique' })
  } else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: 'token invalid or expired' })
  }

  next(err)
}

const tokenExtractor = (req, res, next) => {
  const auth = req.get('authorization')
  req.token = auth && auth.startsWith('Bearer ') 
    ? auth.replace('Bearer ', '') 
    : null
  next()
}

const userExtractor = async (req, res, next) => {
  try {
    if (req.token) {
      const userToken = jwt.verify(req.token, process.env.SECRET)
      const user = await User.findById(userToken.id)
      if (user) {
        req.user = user
      }
    }
    next()
  } catch(error) {
    next(error)
  }
}

module.exports = {
  errorHandler, tokenExtractor, userExtractor
}