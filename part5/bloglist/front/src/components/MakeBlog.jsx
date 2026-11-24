import { useState } from "react"
import blogServices from "../services/blogs"
import { makeNote } from "../services/note"

const MakeBlogs = ({ setBlogs, ref}) => {
  const [ title, setTitle ] = useState('')
  const [ author, setAuthor ] = useState('')
  const [ url, setUrl ] = useState('https://example.com')

  const handleCreate = async (event) => {
    event.preventDefault()
    try {
      const blog = {
        url: url,
        title: title,
        author: author,
      }
      const loggedUserJSON = JSON.parse(window.localStorage.getItem('loggedBlogUser'))
      const token = `Bearer ${loggedUserJSON.token}`
      await blogServices.createBlog( blog, token )
      ref.current.handleToggle()
      setBlogs(blogs => blogs.concat(blog))
      setTitle('')
      setAuthor('')
      setUrl('https://example.com')
    } catch(error) {
      console.log(error)
      makeNote('note could not be added', 'failure', 3000)
    }
  }

  return (
    <div>
      <form onSubmit={handleCreate}>
        <div>  
          <label>title:</label>
          <input 
            type="text" 
            value={title}
            onChange={({ target }) => setTitle(target.value)} />
        </div>
        <div>  
          <label>author:</label>
          <input 
            type="text" 
            value={author}
            onChange={({ target }) => setAuthor(target.value)} />
        </div>
        <div>  
          <label>url:</label>
          <input 
            type="url" 
            value={url}
            onChange={({ target }) => setUrl(target.value)} />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default MakeBlogs