import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Paper, Typography, TextField, Button, Stack } from '@mui/material'
import { useBlogActions } from '../stores/blogStore'
import { useNotificationActions } from '../stores/notificationStore'

const BlogForm = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const { createBlog } = useBlogActions()
  const { notify } = useNotificationActions()
  const navigate = useNavigate()

  const addBlog = async event => {
    event.preventDefault()
    try {
      const returnedBlog = await createBlog({ title, author, url })
      notify(
        `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
        'success'
      )
      setTitle('')
      setAuthor('')
      setUrl('')
      navigate('/')
    } catch (error) {
      notify(error.response?.data?.error || 'failed to create blog', 'error')
    }
  }

  return (
    <Paper elevation={2} sx={{ p: 3, mt: 3, maxWidth: 520 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
        Create new blog
      </Typography>
      <form onSubmit={addBlog}>
        <Stack spacing={2}>
          <TextField
            label="title"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            size="small"
            fullWidth
          />
          <TextField
            label="author"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
            size="small"
            fullWidth
          />
          <TextField
            label="url"
            value={url}
            onChange={({ target }) => setUrl(target.value)}
            size="small"
            fullWidth
          />
          <Button type="submit" variant="contained" color="primary">
            create
          </Button>
        </Stack>
      </form>
    </Paper>
  )
}

export default BlogForm
