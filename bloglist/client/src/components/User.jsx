import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Typography } from '@mui/material'
import NotFound from './NotFound'
import { useUsers, useUsersLoaded, useUsersActions } from '../stores/usersStore'

const User = () => {
  const { id } = useParams()
  const users = useUsers()
  const loaded = useUsersLoaded()
  const { initializeUsers } = useUsersActions()

  useEffect(() => {
    initializeUsers()
  }, [initializeUsers])

  if (!loaded) {
    return null
  }

  const matchedUser = users.find(u => u.id === id)

  if (!matchedUser) {
    return <NotFound />
  }

  return (
    <div>
      <Typography variant="h4" component="h2" sx={{ my: 2 }}>
        {matchedUser.name}
      </Typography>
      <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
        added blogs
      </Typography>
      <ul>
        {matchedUser.blogs.map(blog => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default User
