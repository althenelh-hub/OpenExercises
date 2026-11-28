// JavaScript source code
const jwt = require('jsonwebtoken')
const loginUser = require('express').Router()
const User = require('../models/user.js')
const bcrypt = require('bcrypt')
const config = require('../utils/config.js')

loginUser.get('/', async (request, response) => {
  const { username, password } = request.body
  const user = await User.findOne({ username: request.body.username })
  const passwordCorrect = username === null ? false : await bcrypt.compare(password, user.passwordHash)
  if (!passwordCorrect) {
    return response.status(400).json({ error: 'incorrect password or username'})
  }
  const userForToken = {
    username: user.username,
    id: user._id
  }
  const token = jwt.sign(userForToken, config.SECRET)
  response.json({token, username: user.username, name: user.name})
})

module.exports = loginUser