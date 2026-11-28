import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../components/Blog'

test('base blog', () => {
  const blog = {
    url: 'test_url.com',
    title: 'title',
    author: 'author',
    likes: 0,
  }

  const mockHandler = vi.fn()

  render(<Blog blog={blog} updateBlogs={mockHandler} />)


  screen.getByText(`${blog.title}: ${blog.author}`)
  const url = screen.queryByText(blog.url)
  const likes = screen.queryByText(`likes: ${blog.likes}`)

  expect(url).toBeNull()
  expect(likes).toBeNull()
  expect(mockHandler.mock.calls).toHaveLength(0)
})

test('blog expands', async () => {
  const blog = {
    url: 'test_url.com',
    title: 'title',
    author: 'author',
    user: {
      name: 'name'
    },
    likes: 0,
  }

  const mockHandler = vi.fn()

  render(<Blog blog={blog} updateBlogs={mockHandler} />)

  const user = userEvent.setup()
  const button = screen.getByText('view')
  await user.click(button)

  expect(mockHandler.mock.calls).toHaveLength(0)
  screen.getByText(`${blog.title}: ${blog.author}`)
  screen.getByText(blog.url)
  screen.getByText(`likes: ${blog.likes}`)
})

test('like button triggers event', async () => {
  const blog = {
    url: 'test_url.com',
    title: 'title',
    author: 'author',
    user: {
      name: 'name'
    },
    likes: 0,
  }

  const mockHandler = vi.fn()

  render(<Blog blog={blog} updateBlogs={mockHandler} />)

  const user = userEvent.setup()
  const expandButton = screen.getByText('view')
  await user.click(expandButton)
  const likeButton = screen.getByText('like')
  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})