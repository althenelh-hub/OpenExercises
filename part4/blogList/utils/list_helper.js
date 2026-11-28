// JavaScript source code
const lodash = require('lodash')
const dummy = (blogs) => {
  return 1
}
const totalLikes = (blogs) => {
  const reducer = (sum, blog) => { 
    return sum + blog.likes
  }
  return blogs.reduce(reducer, 0)
}
const favoriteBlog = (blogs) => {
  const reducer = (favorite, blog) => {
    return favorite.likes >= blog.likes ? favorite : blog
  }
  const zeroLength = {
    'title': 'no answer',
    'author': 'no answer',
    'url': 'no answer',
    'likes': 0
  }
  return blogs.length === 0 ? zeroLength : blogs.reduce(reducer)
}
const mostBlogs = (blogs) => {
  const result = lodash.countBy(blogs, 'author')
  const reducer = (topBloger, item) => {
    return topBloger[1] >= item[1] ? topBloger : item
  }
  const zeroLength = {
    'author': 'no answer',
    'blogs': 0
  }
  return blogs.length === 0 ? zeroLength : lodash.zipObject(['author', 'blogs'], lodash.toPairs(result).reduce(reducer))
  
}
const mostLikes = (blogs) => {
  const reducer = (blog, item) => {
    return blog + item.likes
  }
  const maxReducer = (maxStats, item) => {
    return maxStats.likes >= item.likes ? maxStats : item
  }
  const zeroLength = {
    'author': 'no answer',
    'likes': 0
  }
  return blogs.length === 0  ? zeroLength : lodash.toPairs(lodash.groupBy(blogs, 'author'))
    .map(stats => {
      return {'author': stats[0], 'likes': stats[1].reduce(reducer, 0)}
    })
    .reduce(maxReducer)

  
}
module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }