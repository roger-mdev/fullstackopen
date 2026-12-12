import { useState } from 'react'
import loginService from '../services/login'
import { useNavigate } from 'react-router-dom'

const Login = ({ setUser }) => {
  const [ username, setUsername ] = useState('')
  const [ password, setPassword ] = useState('')

  const navigate = useNavigate()

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      if (user) {
        window.localStorage.setItem(
          'loggedBlogUser', JSON.stringify(user)
        )
        navigate('/')
      }
      setUser(user)
      setUsername('')
      setPassword('')
    } catch(error) {
      console.log(error)
    }
  }

  return (
    <div>
      <form onSubmit={handleLogin}>
        <div>
          <label>
            username
            <input
              autoComplete="username"
              type="text"
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            password
            <input
              autoComplete="current-password"
              type="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

export default Login