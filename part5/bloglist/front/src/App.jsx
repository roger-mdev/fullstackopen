import { useState, useEffect, useSyncExternalStore, useRef } from 'react'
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
  const blogFormRef = useRef()

  const updateBlogs = async () => {
    const blogs = await blogServices.getAll()
    const blogsSorted = blogs.sort((blogA, blogB) => {
      return blogB.likes - blogA.likes
    })
    console.log('sorted blogs', blogsSorted)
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
      const loggedUserJSON = JSON.parse(window.localStorage.getItem('loggedBlogUser'))
      const token = `Bearer ${loggedUserJSON.token}`
      const created = await blogServices.createBlog(blogObject, token)
      blogFormRef.current.handleToggle()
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
        <p>{user.name} logged in
          <Logout setUser={setUser} /></p>
        <h2>create new</h2>
        <ToggleAble buttonLabel="create new blog" ref={createBlogRef}>
          <MakeBlogs createBlog={createBlog}/>
        </ToggleAble>
        {blogs.map(blog =>
          <Blog key={blog.id} blog={blog} updateBlogs={updateBlogs} />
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
    <div>
      {!user && loginView()}
      {user && blogView()}
    </div>
  )
}

export default App