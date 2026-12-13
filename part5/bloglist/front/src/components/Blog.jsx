import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import makeNote from '../services/note'
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Link,
  Stack,
} from '@mui/material'

const Blog = ({ blog, updateBlogs }) => {
  const loggedUser = JSON.parse(window.localStorage.getItem('loggedBlogUser'))

  const navigate = useNavigate()

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const likeBlog = async () => {
    try {
      if (!import.meta.env.VITEST) {
        await axios.patch(
          `/api/blogs/${blog.id}`,
          { likes: blog.likes+1 })
        updateBlogs()
      }
      updateBlogs()
    } catch (error) {
      console.error(error)
    }
  }

  const deleteBlog = async () => {
    if (window.confirm(`Remove blog - ${blog.title} by ${blog.author}`)){
      const token = `Bearer ${loggedUser.token}`
      await axios.delete(
        `/api/blogs/${blog.id}`,
        {
          headers: {
            Authorization: token
          }
        }
      )
      updateBlogs()
      navigate('/')
    } else {
      makeNote('blog was not removed', 'failure', 3000)
    }
  }

  const lineHeight = {
    lineHeight: 1.5
  }

  return (
    <Card variant="outlined" sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" component="h2">
          {blog.title}
        </Typography>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          by {blog.author}
        </Typography>

        <Link href={blog.url} target="_blank" rel="noopener" underline="hover" sx={{ wordBreak: 'break-all' }}>
          {blog.url}
        </Link>

        <Typography variant="body2" sx={{ mt: 1 }}>
          {blog.likes} likes · Added by {blog.user.name}
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Stack direction="row" spacing={1}>
          {loggedUser && (
            <Button
              size="small"
              variant="contained"
              onClick={likeBlog}
            >
              Like
            </Button>
          )}
          {loggedUser?.username === blog.user.username && (
            <Button
              size="small"
              variant="outlined"
              color="error"
              onClick={deleteBlog}
            >
              Remove
            </Button>
          )}
        </Stack>
      </CardActions>
    </Card>
  )
}

export default Blog