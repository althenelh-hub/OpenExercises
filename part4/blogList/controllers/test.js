// JavaScript source code
const testRouter = require('express').Router()
const Blog = require('../models/blog.js')
const User = require('../models/user.js')

testRouter.post('/reset', async (request, response) => {
  await Blog.deleteMany({})
  await User.deleteMany({})
  response.status(204).end()
})

testRouter.post('/fill', async (request, response) => {
  const users = await User.find({})
  console.log(users, 'users')
  const user = users[0]
  console.log(user, 'user')
  const template = { title: 'title', author: 'author', url: 'url', userId: user._id }
  const randomInt = (minim, maxim) => {
    const flooredMinim = Math.floor(minim)
    const flooredMaxim = Math.floor(maxim)
    return Math.floor((flooredMaxim - flooredMinim)*Math.random()) + flooredMinim
  }
  const blogs = [
    {
      ...template,
      likes: randomInt(0, 300)
    },
    {
      ...template,
      likes: randomInt(0, 300)
    },
    {
      ...template,
      likes: randomInt(0, 300)
    },
    {
      ...template,
      likes: randomInt(0, 300)
    }
  ]
  await Blog.insertMany(blogs)
  response.status(201).json(blogs)
})

module.exports = testRouter