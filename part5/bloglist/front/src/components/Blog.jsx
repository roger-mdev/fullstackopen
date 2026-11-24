import { useState } from "react"

const Blog = ({ blog }) => {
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

  const display = () => {
    return view 
      ? <div style={blogStyle}>
          <b>{blog.title}: {blog.author} <button onClick={updateView}>hide</button></b>
          <p>{blog.url}</p>
          <p>likes: {blog.likes} <button>like</button></p>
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