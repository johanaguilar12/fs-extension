import { useState, useEffect } from 'react'
import { Routes, Route, Link, Navigate, useMatch, useNavigate } from 'react-router-dom'
import { Container, AppBar, Toolbar, Button, Typography, Box } from '@mui/material'
import Blog from './components/Blog'
import BlogList from './components/BlogList'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'
import blogService from './services/blogs'
import loginService from './services/login'
import { useNotificationActions } from './stores/notificationStore'
import { useBlogs, useBlogsLoaded, useBlogActions } from './stores/blogStore'

const App = () => {
  const blogs = useBlogs()
  const blogsLoaded = useBlogsLoaded()
  const { initializeBlogs } = useBlogActions()
  const [user, setUser] = useState(null)
  const { notify } = useNotificationActions()
  const navigate = useNavigate()

  useEffect(() => {
    initializeBlogs()
  }, [initializeBlogs])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])

  const handleLogin = async credentials => {
    try {
      const loggedUser = await loginService.login(credentials)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      notify(`Welcome ${loggedUser.name}`, 'success')
      return true
    } catch {
      notify('wrong username or password', 'error')
      return false
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const match = useMatch('/blogs/:id')
  const matchedBlog = match ? blogs.find(b => b.id === match.params.id) : null

  const navButtonStyle = {
    '&:hover': {
      bgcolor: 'rgba(255,255,255,0.25)'
    }
  }

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/" sx={navButtonStyle}>
            blogs
          </Button>
          {user && (
            <Button color="inherit" component={Link} to="/create" sx={navButtonStyle}>
              new blog
            </Button>
          )}
          <Box sx={{ flexGrow: 1 }} />
          {user ? (
            <>
              <Typography variant="body2" sx={{ mr: 2 }}>
                {user.name} logged in
              </Typography>
              <Button
                color="inherit"
                variant="outlined"
                size="small"
                onClick={handleLogout}
              >
                logout
              </Button>
            </>
          ) : (
            <Button color="inherit" component={Link} to="/login" sx={navButtonStyle}>
              login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Notification />

      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route
            path="/blogs/:id"
            element={
              <Blog
                blog={matchedBlog}
                blogsLoaded={blogsLoaded}
                user={user}
                handleLike={() => {}}
                handleRemove={() => false}
              />
            }
          />
          <Route
            path="/create"
            element={user ? <BlogForm /> : <Navigate replace to="/login" />}
          />
          <Route
            path="/login"
            element={
              user ? <Navigate replace to="/" /> : <LoginForm onLogin={handleLogin} />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App
