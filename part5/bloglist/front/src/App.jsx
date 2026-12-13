import { useState, useEffect, useSyncExternalStore } from 'react'
import { Routes, Route, Link, useMatch } from 'react-router-dom'
import Blog from './components/Blog'
import Login from './components/Login'
import Logout from './components/Logout'
import MakeBlogs from './components/MakeBlogs'
import blogServices from './services/blogs'
import makeNote from './services/note'
import Status from './components/Status'
import { subscribe, getSnapshot, } from './services/note'
import { AppBar, Toolbar, Button } from '@mui/material'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const notification = useSyncExternalStore(subscribe, getSnapshot)

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  const updateBlogs = async () => {
    const blogs = await blogServices.getAll()
    const blogsSorted = blogs.sort((blogA, blogB) => {
      return blogB.likes - blogA.likes
    })
    setBlogs(blogsSorted)
  }

  useEffect(() => {
    updateBlogs()
  }, [])

  useEffect(() => {
    try {
      const loggedUserJSON = window.localStorage.getItem('loggedBlogUser')
      if (loggedUserJSON !== 'undefined') {
        const loggedUser = JSON.parse(loggedUserJSON)
        setUser(loggedUser)
      }
    } catch (error) {
      console.error(error)
    }

  }, [])

  const createBlog = async (blogObject) => {
    try {
      const loggedUser = JSON.parse(window.localStorage.getItem('loggedBlogUser'))
      const token = `Bearer ${loggedUser.token}`
      const created = await blogServices.createBlog(blogObject, token)
      setBlogs(blogs => blogs.concat(created))
    } catch (error) {
      console.log(error)
      makeNote('note could not be added', 'failure', 3000)
    }
  }

  const blogView = () => {
    return (
      <div>
        <h2>Blogs</h2>
        {notification.note && <Status status={notification} />}
        {blogs.map(blog =>
          <Link key={blog.id} to={`/blogs/${blog.id}`} >
            <b>{blog.title}: {blog.author}</b><br/>
          </Link>
        )}
      </div>
    )
  }

  const loginView = () => {
    return (
      <div>
        <h2>log in to application</h2>
        {notification.note && <Status status={notification} />}
        <Login setUser={setUser} />
      </div>
    )
  }

  return (
    <>
      <AppBar position='static'>
        <Toolbar>
          <Button color='inherit' component={Link} to='/' >blogs</Button>
          {user && <Button color='inherit' component={Link} to={'/create'}>new blog</Button>}
          {!user && <Button color='inherit'component={Link} to='/login' >login</Button> ||
            user && <Button color='inherit' component={Logout} setUser={setUser}></Button>}
        </Toolbar>
      </AppBar>
      <Routes>
        <Route path='/' element={blogView()} />
        <Route path='/login' element={loginView()} />
        <Route path='/blogs/:id' element={
          <Blog blog={blog} updateBlogs={updateBlogs} />
        } />
        <Route path='create' element={
          <MakeBlogs createBlog={createBlog} />
        } />
      </Routes>
    </>
  )
}

export default App