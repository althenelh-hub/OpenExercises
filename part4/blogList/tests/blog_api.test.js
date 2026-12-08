// JavaScript source code
const { test, after, beforeEach, before, describe } = require('node:test')
const supertest = require('supertest')
const app = require('../app.js')
const Blog = require('../models/blog.js')
const assert = require('node:assert')
const mongoose = require('mongoose')
const helper = require('./test_helper.js')
const User = require('../models/user.js')
const jwt = require('jsonwebtoken')

const api = supertest(app)
beforeEach(async () => {
  await Blog.deleteMany({})
  await Blog.insertMany(helper.blogs)
})

test('all blogs are returned', async () => {
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body.length, helper.blogs.length)
})
test('check id property', async () => {
  const response = await api.get('/api/blogs')
  const blog = response.body[0]
  assert(blog.hasOwnProperty('id'))
})
describe('posting blogs', () => {
  before(async () => {
    await User.deleteMany({})
    const users = await helper.transformUsers()
    await User.insertMany(users)
  })
  test('blogs are not posted if token is not provided', async () => {
    const blog = {
      title: 'title',
      author: 'author',
      url: 'url',
      likes: 2
    }

    await api.post('/api/blogs')
      .send(blog)
      .expect(401)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.blogs.length)
  })
  test('blogs are posted', async () => {
    const user = helper.users[0]
    const tokenResponse = await api.post('/api/login')
      .send({ username: user.username, password: user.password })
      .expect(200)

    const newBlog = {
      title: 'title',
      author: 'author',
      url: 'url',
      likes: 123
    }
    const token = tokenResponse.body.token
    const response = await api.post('/api/blogs')
      .send(newBlog)
      .auth(token, { type: 'bearer' })
      .expect(201)
      .expect('Content-Type', /application\/json/)
    const blogsAtEnd = await helper.blogsInDb()

    const userFromDb = await User.findOne({ username: user.username })

    assert.strictEqual(blogsAtEnd.length, helper.blogs.length + 1)
    assert.deepStrictEqual(response.body.userId, userFromDb._id.toString())
  })
  test('blog posted without likes', async () => {
    const user = helper.users[0]
    const tokenResponse = await api.post('/api/login')
      .send({ username: user.username, password: user.password })
      .expect(200)
    const token = tokenResponse.body.token

    const newBlog = {
      title: 'title',
      author: 'author',
      url: 'url'
    }
    const response = await api.post('/api/blogs')
      .send(newBlog)
      .auth(token, { type: 'bearer' })
      .expect(201)

    assert.strictEqual(response.body.likes, 0)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.blogs.length+1)
  })
  test('title is missing', async () => {
    const user = helper.users[0]
    const tokenResponse = await api.post('/api/login')
      .send({ username: user.username, password: user.password })
      .expect(200)
    const token = tokenResponse.body.token
    const newBlog = {
      author: 'author',
      url: 'url',
      likes: 12
    }
    await api.post('/api/blogs')
      .send(newBlog)
      .auth(token, { type: 'bearer' })
      .expect(400)
    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.blogs.length)
  })
  test('url is missing', async () => {
    const user = helper.users[0]
    const tokenResponse = await api.post('/api/login')
      .send({ username: user.username, password: user.password })
      .expect(200)
    const token = tokenResponse.body.token
    const newBlog = {
      title: 'title',
      author: 'author',
      likes: 12
    }
    await api.post('/api/blogs')
      .send(newBlog)
      .auth(token, { type: 'bearer' })
      .expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.blogs.length)
  })

})
test('deleting blog', async () => {
  const blogsAtStart = await helper.blogsInDb()
  const blogToDelete = blogsAtStart[0]
  await api.delete(`/api/blogs/${blogToDelete.id}`)
    .expect(204)

  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.blogs.length-1)
  const ids = blogsAtEnd.map(b => b.id)
  assert(!blogsAtEnd.includes(blogToDelete.id))
})
test('incrementing likes', async () => {
  const blogsAtStart = await helper.blogsInDb()
  const blogToChange = blogsAtStart[0]

  const response = await api.put(`/api/blogs/${blogToChange.id}`)
    .expect(201)
  assert.strictEqual(blogToChange.likes, response.body.likes - 1)

})
after(async () => {
  await mongoose.connection.close()
})