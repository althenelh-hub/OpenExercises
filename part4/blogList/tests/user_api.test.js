// JavaScript source code
const { test, describe, beforeEach, after } = require('node:test')
const assert = require('node:assert')
const User = require('../models/user.js')
const bcrypt = require('bcrypt')
const supertest = require('supertest')
const app = require('../app.js')
const helper = require('./test_helper.js')
const mongoose = require('mongoose')

const api = supertest(app)

describe('no users before tests', () => {
  beforeEach(async () => {
    await User.deleteMany({})
  })
  test('saving user', async () => {
    const newUser = {
      username: 'username',
      name: 'name',
      password: 'password'
    }
    const savedUser = await api.post('/api/users')
      .send(newUser)
      .expect(201)
    const usersAtEnd = await helper.usersInDb()

    assert.strictEqual(usersAtEnd.length, 1)
    assert.strictEqual(savedUser.body.username, newUser.username)
    
  })
})

describe('invalid requests', () => {
  beforeEach(async () => {
    await User.deleteMany({})
    const users = await helper.transformUsers()
    console.log(users, 'users')
    await User.insertMany(users)

  })
  test('username is missing', async () => {
    const user = {
      name: 'Vitaliy',
      password: 'password'
    }
    const response = await api.post('/api/users')
      .send(user)
      .expect(400)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, helper.users.length)

  })
  test('password is missing', async () => {
    const user = {
      username: 'freshUser',
      name: 'Vitaliy'
    }
    await api.post('/api/users')
      .send(user)
      .expect(400)
      .expect('Content-Type', /application\/json/)
    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, helper.users.length)
  })
  test('name is too short', async () => {
    const user = {
      username: 'sh',
      name: 'Anatloliy',
      password: 'password'
    }

    await api.post('/api/users')
      .send(user)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, helper.users.length)
  })
  test('password is too short', async () => {
    const user = {
      username: 'longName',
      name: 'Anatoliy',
      password: 'pa'
    }

    await api.post('/api/users')
      .send(user)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, helper.users.length)
  })
  test('username is not unique', async () => {
    const user = {
      username: 'coolName',
      name: 'Anatoliy',
      password: 'password'
    }
    await api.post('/api/users')
      .send(user)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, helper.users.length)
  })
})
after(async () => {
  await mongoose.connection.close()
})