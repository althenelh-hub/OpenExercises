// JavaScript source code
const User = require('../models/user.js')
const userRouter = require('express').Router()
const bcrypt = require('bcrypt')

userRouter.get('/', async (request, response) => {
  const users = await User.find({}).populate('blogs', { title: 1, url: 1, likes: 1, author: 1})
  response.json(users)
})

userRouter.post('/', async (request, response) => {
  const { username, name, password } = request.body
  if (!password) {
    return response.status(400).json({ error: 'password is missing' })
  }
  if (password.length < 3) {
    return response.status(400).json( { error: 'password is too short' })
  }
  const blogs = ['6b0b29c3d1f978a06e8847a1', '6b0b29c3d1f978a06e8847a2']
  const passwordHash = await bcrypt.hash(password, 10)
  const newUser = new User({
    username,
    name,
    passwordHash,
    blogs
  })
  const savedUser = await newUser.save()
  response.status(201).json(savedUser)
})

module.exports = userRouter