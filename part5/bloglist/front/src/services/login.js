import axios from 'axios'
import { makeNote } from './note'
const baseUrl = '/api/login'

const login = async credentials => {
  try {
    const res = await axios.post(baseUrl, credentials)
    return res.data
  } catch (error) {
    if (error.response?.status === 401) { makeNote('wrong username or password', 'failure', 3000) }
  }
}

export default { login }