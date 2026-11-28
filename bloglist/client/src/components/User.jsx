import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Card,
  CardContent,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText
} from '@mui/material'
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
    <Card elevation={3} sx={{ mt: 3, maxWidth: 680 }}>
      <CardContent>
        <Typography variant="h4" component="h2" gutterBottom>
          {matchedUser.name}
        </Typography>
        <Divider sx={{ my: 1.5 }} />
        <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
          added blogs
        </Typography>
        {matchedUser.blogs.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No blogs added yet.
          </Typography>
        ) : (
          <List dense disablePadding>
            {matchedUser.blogs.map(blog => (
              <ListItem key={blog.id} divider sx={{ px: 0 }}>
                <ListItemText
                  primary={
                    <Link
                      to={`/blogs/${blog.id}`}
                      style={{ textDecoration: 'none', color: '#1976d2' }}
                    >
                      {blog.title}
                    </Link>
                  }
                />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  )
}

export default User
