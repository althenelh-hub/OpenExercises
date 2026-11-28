// JavaScript source code
const Blog = require('../models/blog.js')
const logger = require('../utils/logger.js')
const blogsRouter = require('express').Router()
const User = require('../models/user.js')
const jwt = require('jsonwebtoken')

blogsRouter.get('/', async (request, response) => {
  const user = await User.findById('6b083e94154cd17822815de8')
  const blogs = await Blog.find({}).populate('userId', { username: 1, name: 1, id: 1})
  response.json(blogs)
})

blogsRouter.delete('/:id', async (request, response) => {
  const user = request.user
  const blog = await Blog.findById(request.params.id)
  if (!(blog.userId.toString() === user.id)) {
    return response.status(403).json('access denied')
  }
  await Blog.findByIdAndDelete(request.params.id)
  response.status(204).end()
})

blogsRouter.put('/:id', async (request, response) => {
  const changedBlog = await Blog.findById(request.params.id)
  const likes = request.body.likes
  changedBlog.likes = likes
  const savedBlog = await changedBlog.save()
  response.status(201).json(savedBlog)
})


blogsRouter.post('/', async (request, response) => {
  const decodedToken = jwt.verify(request.token, process.env.SECRET)
  if (!decodedToken.id) {
    return response.status(401).json({ error: 'invalid token'})
  }
  const body = request.body
  if (!body.title) {
    return response.status(400).json({ error: 'title is missing' })
  }
  if (!body.url) {
    return response.status(400).json({ error: 'url is missing' })
  }
  const user = await User.findById(decodedToken.id)
  const blog = new Blog({ ...body, likes: body.likes ? body.likes : 0, userId: user._id })

  const savedBlog = await blog.save()
  response.status(201).json(savedBlog)
})
module.exports = blogsRouter