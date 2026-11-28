// JavaScript source code
const { test, describe } = require('node:test')
const assert = require('node:assert')
const list_helper = require('../utils/list_helper')

const arr = [
  {
    'title': 'title',
    'author': 'Unrecognised Prodigy',
    'url': 'url',
    'likes': 15
  },
  {
    'title': 'coolName',
    'author': 'giniousy',
    'url': 'yourHomeAddress',
    'likes': 13
  },
  {
    'title': 'hidden gem',
    'author': 'Unrecognised Prodigy',
    'url': 'link',
    'likes': 5
  },
  {
    'title': 'cheapCopy',
    'author': 'ideaStealer',
    'url': 'urI',
    'likes': 15
  },
  
]

test('dummy case', () => {
  assert.strictEqual(list_helper.dummy([]), 1)
})
describe('totalLikes', () => {
  test('one blog', () => {
    assert.strictEqual(list_helper.totalLikes(arr.filter((blog, index) => index < 1)), 15)
  })
  test('no blogs', () => {
    assert.strictEqual(list_helper.totalLikes([]), 0)
  })
  test('multiple blogs', () => {
    assert.strictEqual(list_helper.totalLikes(arr), 48)
  })
})

describe('favorite blog', () => {
  const favorite = {
    'title': 'title',
    'author': 'Unrecognised Prodigy',
    'url': 'url',
    'likes': 15
  }
  const zeroLength = {
    'title': 'no answer',
    'author': 'no answer',
    'url': 'no answer',
    'likes': 0
  }
  test('one blog', () => {
    assert.deepStrictEqual(list_helper.favoriteBlog(arr.filter((blog, index) => index < 1)), favorite)
  })
  test('multiple blogs', () => {
    assert.deepStrictEqual(list_helper.favoriteBlog(arr), favorite)
  })
  test('no blogs', () => {
    assert.deepStrictEqual(list_helper.favoriteBlog([]), zeroLength)
  })
})
describe('most blogs', () => {
  const result = {
    'author': 'Unrecognised Prodigy',
    'blogs': 2
  }
  const oneBlog = {
    'author': 'Unrecognised Prodigy',
    'blogs': 1
  }
  const noBlog = {
    'author': 'no answer',
    'blogs': 0
  }
  test('multiple blogs', () => {
    assert.deepStrictEqual(list_helper.mostBlogs(arr), result)
  })
  test('one blog', () => {
    assert.deepStrictEqual(list_helper.mostBlogs(arr.filter((blog, index) => index < 1)), oneBlog)
  })
  test('no blog', () => {
    assert.deepStrictEqual(list_helper.mostBlogs([]), noBlog)
  })
})
describe('most likes', () => {
  test('multiple blogs', () => {
    const result = {
      'author': 'Unrecognised Prodigy',
      'likes': 20
    }
    assert.deepStrictEqual(list_helper.mostLikes(arr), result)
  })
  test('one blog', () => {
    const result = {
      'author': 'Unrecognised Prodigy',
      'likes': 15
    }
    assert.deepStrictEqual(list_helper.mostLikes(arr.filter((item, index) => index < 1)), result)
  })
  test('no blogs', () => {
    const result = {
      'author': 'no answer',
      'likes': 0
    }
    assert.deepStrictEqual(list_helper.mostLikes([]), result)
  })
})
