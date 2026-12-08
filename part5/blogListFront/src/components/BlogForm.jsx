// JavaScript source code
import { useState } from 'react'
import { TextField, Button } from '@mui/material'

const BlogForm = ({
  createBlog
}) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }
  const margin = { marginBottom: 10 }
  const size = { htmlInput: { style: { height: '1em', width: '30em' } } }

  return (
    <div>
      <form onSubmit={ addBlog } >
        <div style={ margin } >
          <TextField slotProps={size} style={ size } label='title' value={ title } type='text' onChange={({ target }) => setTitle(target.value)} />
        </div>
        <div style={margin}>          
          <TextField slotProps={ size } label='author' value={ author } type='text' onChange={({ target }) => setAuthor(target.value)} />
        </div>
        <div style={margin}>
          <TextField slotProps={ size } label='url' value={ url } type='text' onChange={({ target }) => setUrl(target.value)} />
        </div>
        <Button variant='contained' type='submit'>add blog</Button>
      </form>
    </div>
  )
}

export default BlogForm