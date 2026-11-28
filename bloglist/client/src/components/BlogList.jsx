import { Link } from 'react-router-dom'
import { Typography, Paper, List, ListItem, ListItemText, Chip } from '@mui/material'
import { useBlogs } from '../stores/blogStore'

const BlogList = () => {
  const blogs = useBlogs()
  const sortedBlogs = blogs.toSorted((a, b) => b.likes - a.likes)

  return (
    <div>
      <Typography variant="h4" component="h2" sx={{ my: 2 }}>
        Blogs
      </Typography>
      <Paper elevation={2}>
        <List disablePadding>
          {sortedBlogs.map((blog, index) => (
            <ListItem
              key={blog.id}
              divider={index < sortedBlogs.length - 1}
              className="blog"
              secondaryAction={
                <Chip
                  label={`${blog.likes} likes`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              }
            >
              <ListItemText
                className="blog-summary"
                primary={
                  <Link
                    to={`/blogs/${blog.id}`}
                    style={{
                      textDecoration: 'none',
                      color: '#1976d2',
                      fontWeight: 500
                    }}
                  >
                    {blog.title}
                  </Link>
                }
                secondary={blog.author}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </div>
  )
}

export default BlogList
