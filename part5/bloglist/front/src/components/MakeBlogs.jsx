import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'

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
          <TextField label='title' value={title}
            onChange={({ target }) => setTitle(target.value)} />
        </div>
        <div>
          <TextField label="author" value={author}
            onChange={({ target }) => setAuthor(target.value)} />
        </div>
        <div>
          <TextField label="url" value={url}
            onChange={({ target }) => setUrl(target.value)} />
        </div>
        <Button type="submit" variant='contained' style={{ marginTop: 10 }}>create</Button>
      </form>
    </>
  )
}

export default MakeBlogs