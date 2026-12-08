import { Card, CardContent, CardHeader, CardActions, Divider, Button, Tooltip } from '@mui/material'

const BlogExpanded = ({ blog, updateBlog, removeBlog, username }) => {
  const likeBlog = () => {
    const updatedBlog = { ...blog, likes: blog.likes + 1 }
    updateBlog(updatedBlog)
    
  }

  if (!blog) {
    return 
  }

  const content = { background: 'lightgray', width: '11em' }

  return (
    <Card>
      <CardHeader title={`${blog.author}: ${blog.title}`} >
      </CardHeader>
      <Divider component="div" />
      <CardContent>
        <div style={content}>
          <a>{blog.url}</a>
          <Divider component="div" />
          <div>likes {blog.likes}</div>
        </div>
        <div>Added by {blog.userId.username}</div>
      </CardContent>
      <CardActions>
        {username && <Button onClick={likeBlog} >like</Button>}
        {username === blog.userId.username && (
          <Tooltip title="Forever delete blog" enterDelay={700} leaveDelay={200}>
            <Button onClick={() => removeBlog(blog.id)} >remove</Button>
          </Tooltip>
        )}
      </CardActions>
    </Card>
  )
}

export default BlogExpanded