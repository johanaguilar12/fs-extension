import { useEffect } from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import { Container, AppBar, Toolbar, Button, Typography, Box } from '@mui/material'
import Blog from './components/Blog'
import BlogList from './components/BlogList'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'
import UsersList from './components/UsersList'
import User from './components/User'
import { useBlogActions } from './stores/blogStore'
import { useUser, useUserActions } from './stores/userStore'

const App = () => {
  const user = useUser()
  const { initializeBlogs } = useBlogActions()
  const { initializeUser, logoutUser } = useUserActions()
  const navigate = useNavigate()

  useEffect(() => {
    initializeBlogs()
  }, [initializeBlogs])

  useEffect(() => {
    initializeUser()
  }, [initializeUser])

  const handleLogout = () => {
    logoutUser()
    navigate('/')
  }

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
          <Button color="inherit" component={Link} to="/users" sx={navButtonStyle}>
            users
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
          <Route path="/blogs/:id" element={<Blog />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="/users/:id" element={<User />} />
          <Route
            path="/create"
            element={user ? <BlogForm /> : <Navigate replace to="/login" />}
          />
          <Route
            path="/login"
            element={user ? <Navigate replace to="/" /> : <LoginForm />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App
