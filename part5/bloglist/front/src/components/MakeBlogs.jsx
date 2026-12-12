import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MakeBlogs = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('https://example.com')

  const navigate = useNavigate()

  const handleCreate = (event) => {
    event.preventDefault()
    createBlog({ title, author, url })
    navigate('/')
    setTitle('')
    setAuthor('')
    setUrl('https://example.com')
  }

  const lineHeight = {
    lineHeight: 1.5
  }

  return (
    <>
      <h2>create new</h2>
      <form style={lineHeight} onSubmit={handleCreate}>
        <div>
          <label htmlFor="title">title:</label>
          <input id="title" type="text" value={title}
            onChange={({ target }) => setTitle(target.value)} />
        </div>
        <div>
          <label htmlFor="author">author:</label>
          <input id="author" type="text" value={author}
            onChange={({ target }) => setAuthor(target.value)} />
        </div>
        <div>
          <label htmlFor="url">url:</label>
          <input id="url" type="url" value={url}
            onChange={({ target }) => setUrl(target.value)} />
        </div>
        <button type="submit">create</button>
      </form>
    </>
  )
}

export default MakeBlogs