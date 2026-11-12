import axios from 'axios'
import { makeNote } from "./note"
const baseUrl = '/api/blogs'

const getAll = async () => {
  const request = await axios.get(baseUrl)
  return request.data
}

export const createBlog = async (blog, token) => {
  makeNote(`a new blog ${blog.title} by ${blog.author}`, 'success', 4000)
  const response = await axios.post(
    baseUrl,
    blog,
    {
      headers: {
        Authorization: token
      }
    }
  )
  return response.headers
}

export default { getAll, createBlog }