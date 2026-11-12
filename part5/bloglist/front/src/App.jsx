import { useState, useEffect, useSyncExternalStore } from 'react'
import Blog from './components/Blog'
import Login from './components/Login'
import Logout from './components/Logout'
import MakeBlogs from './components/MakeBlog'
import blogService from './services/blogs'
import Status from './components/Status'
import { subscribe, getSnapshot, } from './services/note'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const notification = useSyncExternalStore(subscribe, getSnapshot)

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )  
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

  const loginView = () => {
    return (
      <div>
        <h2>Blogs</h2>
        {notification.note && <Status status={notification} />}
        <p>{user.name} logged in 
          <Logout setUser={setUser} /></p>
        <h2>create new</h2>
        <MakeBlogs setBlogs={setBlogs} />
        {blogs.map(blog =>
          <Blog key={blog.id} blog={blog} />
        )}
      </div>
    )
  }

  const blogView = () => {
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
      {user && loginView()}
      {!user && blogView()}
    </div>
  )
}

export default App