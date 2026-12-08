// JavaScript source code
const User = require('../models/user.js')
const jwt = require('jsonwebtoken')
const config = require('./config.js')
const errorHandler = (error, request, response, next) => {
  console.log('error handler', error)
  if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }
  else if (error.name === 'MongoServerError' && error.message.includes('E11000 duplicate key error')) {
    return response.status(400).json({ error: 'username must be unique' })
  }
  else if (error.name === 'JsonWebTokenError') {
    return response.status(401).json({ error: 'unauthorized'})
  }
  console.log('there\'s unknown error')
  next()

}

const getTokenFrom = (request, response, next) => {
  const authorization = request.get('authorization')
  //console.log(authorization, 'authorization')
  if (authorization && authorization.startsWith('Bearer ')) {
    //console.log('passed')
    const check = authorization.replace('Bearer ', '')
    request.token = check
    //console.log(request.token)
  }
  next()
}

const extractUser = async (request, response, next) => {
  if (request.token) {
    const decodedToken = jwt.verify(request.token, config.SECRET)
    console.log(decodedToken.id, 'token')
    const user = await User.findById(decodedToken.id)
    console.log(user, 'user')
    request.user = user.toJSON()
  }
  next()
}

module.exports = { errorHandler, getTokenFrom, extractUser }