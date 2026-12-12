import { useState, useEffect, useSyncExternalStore, useRef } from 'react'
import { Routes, Route, Link, useMatch } from 'react-router-dom'
import Blog from './components/Blog'
import Login from './components/Login'
import Logout from './components/Logout'
import MakeBlogs from './components/MakeBlogs'
import blogServices from './services/blogs'
import makeNote from './services/note'
import Status from './components/Status'
import ToggleAble from './components/ToggleAble'
import { subscribe, getSnapshot, } from './services/note'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const notification = useSyncExternalStore(subscribe, getSnapshot)

  const createBlogRef = useRef()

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
      createBlogRef.current.handleToggle()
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

  const padding = {
    padding: 5
  }

  return (
    <>
      <div>
        <Link style={padding} to='/' >blogs</Link>
        {!user && <Link style={padding} to='/login' >login</Link> ||
          user && <Logout setUser={setUser}/>}
      </div>
      <Routes>
        <Route path='/' element={blogView()} />
        <Route path='/login' element={loginView()} />
        <Route path='/blogs/:id' element={
          <Blog blog={blog} updateBlogs={updateBlogs} />
        } />
      </Routes>
    </>
  )
}

export default App