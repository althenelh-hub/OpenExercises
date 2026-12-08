import Blog from './Blog.jsx'

const BlogList = ({ blogs }) => {
  return (
    <div>
      {blogs.map(b => <Blog key={b.id} blog={ b } />) }
    </div>
  )
}

export default BlogList