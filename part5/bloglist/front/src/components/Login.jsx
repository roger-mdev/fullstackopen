import { useState } from 'react'
import loginService from '../services/login'
import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'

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
          <TextField
            autoComplete="username"
            label='username'
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </div>
        <div>
          <TextField
            autoComplete="current-password"
            label='password'
            type='password'
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </div>
        <Button type="submit" variant='contained' style={{ marginTop: 10 }}>login</Button>
      </form>
    </div>
  )
}

export default Login