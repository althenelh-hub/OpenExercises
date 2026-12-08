import { useState, useEffect, useRef } from 'react'
import blogService from './services/blog.js'
import Blog from './components/Blog.jsx'
import loginService from './services/login.js'
import BlogForm from './components/BlogForm.jsx'
import Togglable from './components/Togglable.jsx'
import LoginForm from './components/LoginForm.jsx'
import BlogList from './components/BlogList.jsx'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useMatch } from 'react-router-dom'
import BlogExpanded from './components/BlogExpanded.jsx'
import { Container, AppBar, Toolbar, Button, Alert } from '@mui/material'


function App() {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  //const [title, setTitle] = useState('')
  //const [author, setAuthor] = useState('')
  //const [url, setUrl] = useState('')
  const [notification, setNotification] = useState('')
  const [notificationType, setNotificationType] = useState('notification')
  const navigate = useNavigate()
  const match = useMatch('/blogs/:id')
  const blogForRoute = match ? blogs.find(n => n.id === match.params.id) : null
  console.log(blogForRoute)
  useEffect(() => {
    blogService.get().then(response => {
      console.log(response)
      setBlogs(response)
    })
  }, [])
  const toggleNote = useRef()
  const updateBlog = async (newBlog) => {
    try {
      const response = await blogService.updateBlog(newBlog)
      setBlogs(blogs.map(blog => blog.id === newBlog.id ? newBlog : blog))
      
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    const userJSON = window.localStorage.getItem('loggedUser')
    if (userJSON) {
      const loggedUser = JSON.parse(userJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])
  const removeBlog = async id => {
    if (window.confirm('Are you sure you want to remove blog')) {
      try {
        await blogService.removeBlog(id)
        setBlogs(blogs.filter(blog => blog.id !== id))
        navigate('/')
      }
      catch (error) {
        console.log(error)
      }
    }
  }

  const notify = (receivedNot, receivedNotType) => {
    setNotification(receivedNot)
    setNotificationType(receivedNotType)
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }
  const handleLogout = () => {
    window.localStorage.removeItem('loggedUser')
    setUser(null)
    blogService.removeToken()
    navigate('/login')
  }
  const handleLogin = async (userForm) => {
    try {
      const loggedUser = await loginService.login(userForm)
      setUser(loggedUser)
      window.localStorage.setItem('loggedUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      navigate('/')
      setNotificationType('success')
      setNotification('successfully logged')
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
    catch (error) {
      setNotificationType('error')
      setNotification(error.response.data.error)
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }
  const addBlog = async (blog) => {
    try {
      const savedBlog = await blogService.postBlog(blog)
      setNotificationType('notification')
      setNotification('successfully created blog')
      setBlogs(blogs.concat(savedBlog))
      navigate('/')
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      
    } catch (error) {
      setNotificationType('error')
      setNotification(error.response.data.error)
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }
  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }
  const sortedBlogs = blogs.sort((a, b) => a.likes - b.likes)
  console.log(user, 'render')
  return (
    <Container>
      <AppBar position="static">
        <Toolbar style={{ display: 'flex', justifyContent: 'flex-end' } } >
          <Button color="inherit" component={Link} to="/" sx={style}>
            blogs
          </Button>
          {user && (
              <Button color="inherit" component={Link} to="/blogs/create" sx={style}>
                create blog
              </Button>
          )}
          {user ?
            <Button color="inherit" onClick={handleLogout} sx={style}>Logout</Button> 
            : <Button color="inherit" component={Link} to="/login" sx={style}>Login</Button>}
        </Toolbar>
      </AppBar>
      {notification && (<Alert style={{ marginTop: 10, marginBottom: 10 }} severity={notificationType}>{notification}</Alert>)}
      <Routes>
        <Route path='/' element={<BlogList blogs={sortedBlogs} />} />
        <Route path='/login' element={<LoginForm handleLogin={handleLogin} />} />
        <Route path='/blogs/:id' element={<BlogExpanded notify={notify} blog={blogForRoute} updateBlog={updateBlog} removeBlog={removeBlog} username={user ? user.username : null} />} />
        <Route path='/blogs/create' element={<BlogForm createBlog={ addBlog } />} />
      </Routes>
    </Container>
  )
}
export default App
