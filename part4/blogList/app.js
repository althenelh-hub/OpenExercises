// JavaScript source code
const express = require('express')
const mongoose = require('mongoose')
const config = require('./utils/config.js')
const logger = require('./utils/logger.js')
const blogsRouter = require('./controllers/blogs.js')
const userRouter = require('./controllers/users.js')
const middleware = require('./utils/middleware.js')
const loginUser = require('./controllers/login.js')

mongoose.connect(config.MONGODB_URI, { family: 4 })
  .then(() => {
    logger.info('succussfullu connected to the database')
  })
  .catch(error => {
    logger.error('connection to the database failed')
  })
const app = express()
app.use(express.json())
app.use(middleware.getTokenFrom)
if (process.env.NODE_ENV === 'test') {
  const testRouter = require('./controllers/test.js')
  app.use('/api/test', testRouter)
}
app.use('/api/blogs', middleware.extractUser, blogsRouter)
app.use('/api/users', userRouter)
app.use('/api/login', loginUser)
app.use(middleware.errorHandler)

module.exports = app



