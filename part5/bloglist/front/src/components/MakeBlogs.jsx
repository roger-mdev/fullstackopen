import { useState } from 'react'

const MakeBlogs = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('https://example.com')

  const handleCreate = (event) => {
    event.preventDefault()
    createBlog({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('https://example.com')
  }

  return (
    <form onSubmit={handleCreate}>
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
  )
}

export default MakeBlogs