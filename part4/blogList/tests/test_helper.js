// JavaScript source code
const Blog = require('../models/blog.js')
const User = require('../models/user.js')
const bcrypt = require('bcrypt')
const users = [
  {
    username: 'coolName',
    name: 'Anatoliy',
    password: 'password'
  },
  {
    username: 'uncoolName',
    name: 'Genadiy',
    password: 'password'
  }
]
const blogs = [
  {
    'title': 'title',
    'author': 'me',
    'url': 'place',
    'likes': 14
  },
  {
    'title': 'second',
    'author': 'him',
    'url': 'hisPlace',
    'likes': 12
  }
]
const usersInDb = async () => {
  const result = await User.find({})
  return result.map(u => u.toJSON())
}
const blogsInDb = async () => {
  const result = await Blog.find({})
  return result.map(b => b.toJSON())
}
const transformUsers = async () => {
  const promiseArray = users.map(u => bcrypt.hash(u.password, 10))
  const hashs = await Promise.all(promiseArray)
  return users.map((u, index) => {
    const user = { ...u, passwordHash: hashs[index] }
    delete user.password
    return user
  })
  
}


module.exports = { blogs, blogsInDb, usersInDb, transformUsers, users }