import { useParams, useNavigate } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Link,
  Chip,
  Stack,
  Divider
} from '@mui/material'
import NotFound from './NotFound'
import { useBlogs, useBlogsLoaded, useBlogActions } from '../stores/blogStore'
import { useNotificationActions } from '../stores/notificationStore'
import { useUser } from '../stores/userStore'

const Blog = () => {
  const user = useUser()
  const { id } = useParams()
  const navigate = useNavigate()
  const blogs = useBlogs()
  const blogsLoaded = useBlogsLoaded()
  const { likeBlog, deleteBlog } = useBlogActions()
  const { notify } = useNotificationActions()

  if (!blogsLoaded) {
    return null
  }

  const blog = blogs.find(b => b.id === id)

  if (!blog) {
    return <NotFound />
  }

  const isAuthenticated = Boolean(user)
  const isCreator = Boolean(user && blog.user.username === user.username)

  const onLikeClick = async () => {
    try {
      await likeBlog(blog)
    } catch (error) {
      notify(error.response?.data?.error || 'failed to update blog', 'error')
    }
  }

  const onRemoveClick = async () => {
    const confirmed = window.confirm(`Remove blog ${blog.title} by ${blog.author}`)
    if (!confirmed) {
      return
    }

    try {
      await deleteBlog(blog.id)
      notify(`Removed blog ${blog.title} by ${blog.author}`, 'success')
      navigate('/')
    } catch (error) {
      notify(error.response?.data?.error || 'failed to remove blog', 'error')
    }
  }

  const comments = blog.comments || []

  return (
    <Card elevation={3} sx={{ mt: 3, maxWidth: 680 }} className="blog-detail">
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          {blog.title} — {blog.author}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        <Stack spacing={1.5} sx={{ mt: 2 }}>
          <Typography variant="body1">
            URL:{' '}
            <Link href={blog.url} target="_blank" rel="noopener noreferrer">
              {blog.url}
            </Link>
          </Typography>

          <div>
            <Chip label={`${blog.likes} likes`} color="primary" variant="outlined" />
          </div>

          <Typography variant="body2" color="text.secondary">
            added by {blog.user.name}
          </Typography>
        </Stack>

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6" component="h3" gutterBottom>
          comments
        </Typography>
        <ul>
          {comments.map((comment, index) => (
            <li key={`${blog.id}-comment-${index}`}>{comment}</li>
          ))}
        </ul>
      </CardContent>

      {isAuthenticated && (
        <CardActions sx={{ px: 2, pb: 2, gap: 1 }}>
          <Button variant="contained" size="small" onClick={onLikeClick}>
            like
          </Button>
          {isCreator && (
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={onRemoveClick}
            >
              remove
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  )
}

export default Blog
