// JavaScript source code
const Blog = require('../models/blog.js')
const logger = require('../utils/logger.js')
const blogsRouter = require('express').Router()
const User = require('../models/user.js')
const jwt = require('jsonwebtoken')

blogsRouter.get('/', async (request, response) => {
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
  const { likes, title, author, url, userId } = request.body
  changedBlog.title = title
  changedBlog.author = author
  changedBlog.url = url
  changedBlog.likes = likes
  console.log(userId, 'userId')
  //changedBlog.userId = userId
  console.log(changedBlog, 'changedBlog')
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
  //console.log(user._id, 'user.id is saved')
  const blog = new Blog({ ...body, likes: body.likes ? body.likes : 0, userId: user._id })
  //console.log(blog, 'blog')

  const savedBlog = await blog.save()
  await savedBlog.populate('userId', { username: 1, name: 1, id: 1 })
  console.log(savedBlog, 'savedBlog')
  response.status(201).json(savedBlog)
})
module.exports = blogsRouter