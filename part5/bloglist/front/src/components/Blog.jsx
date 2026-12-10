import { useState } from 'react'
import axios from 'axios'
import makeNote from '../services/note'

const Blog = ({ blog, updateBlogs }) => {
  const [view, setView] = useState(false)

  const loggedUser = JSON.parse(window.localStorage.getItem('loggedBlogUser'))

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const updateView = () => {
    setView(!view)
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
    } else {
      makeNote('blog was not removed', 'failure', 3000)
    }
  }

  const display = () => {
    return view
      ? <div style={blogStyle}>
        <b>
          {blog.title}: {blog.author}
          <button onClick={updateView}>hide</button>
        </b>
        <p><a href={blog.url}>{blog.url}</a></p>
        <p>
          likes: {blog.likes}
          <button onClick={likeBlog}>like</button>
        </p>
        <p>{blog.user.name}</p>
        {loggedUser.username === blog.user?.username &&
          <button onClick={deleteBlog}>remove</button>}
      </div>

      : <div style={blogStyle}>
        <b>{blog.title}: {blog.author} <button onClick={updateView}>view</button></b>
      </div>
  }

  return (
    display()
  )
}

export default Blog