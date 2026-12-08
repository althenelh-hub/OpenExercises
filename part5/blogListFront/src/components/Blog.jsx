import { useState } from 'react'
import { Link } from 'react-router-dom'

const Blog = ({ blog}) => {
  return (
    <div>
      <Link to={`/blogs/${blog.id}`}> {blog.author} {blog.title}</Link>
    </div>
  )
}

export default Blog