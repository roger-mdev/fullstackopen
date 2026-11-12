const { beforeEach, describe, test, after } = require('node:test')
const supertest = require('supertest')
const assert = require('node:assert')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const helper = require('./test_helper')
const app = require('../app')
const User = require('../models/user')

const api = supertest(app)

beforeEach(async () => {
  await User.deleteMany({})
  const passHash = await bcrypt.hash(helper.usersForLoginTest.password, 10)
  await User.insertOne({ ...helper.usersForLoginTest, passwordHash: passHash})
})

describe('login tests', () => {
  const validCredentials = {
    username: "kcn",
    password: "kcPassword",
  }

  const cases = [
    ['password correct',    { password: 'kcPassword' }, 200],
    ['password incorrect',  { password: 'kcBassword' }, 401],
  ]
  
  for (const [label, override, status_code] of cases) {
    test(`${label} returns ${status_code}`, async () => {
      const res = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...validCredentials, ...override })
      })
      assert.strictEqual(res.status, status_code)
      console.log(res)
    })
  }
})

after(async () => {
  await mongoose.connection.close()
})