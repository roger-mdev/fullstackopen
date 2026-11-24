import { useState } from "react"
import axios from 'axios'

const Blog = ({ blog, updateBlogs }) => {
  const [view, setView] = useState(false)
  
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
  await axios.patch(
    `/api/blogs/${blog.id}`,
    {likes: blog.likes+1}
  )
  updateBlogs()
}

  const display = () => {
    return view 
      ? <div style={blogStyle}>
          <b>
            {blog.title}: {blog.author} 
            <button onClick={updateView}>hide</button>
          </b>
          <p>{blog.url}</p>
          <p>
            likes: {blog.likes} 
            <button onClick={likeBlog}>like</button>
          </p>
          <p>{blog.user.name}</p>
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