import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from '../components/Blog'
import { MemoryRouter } from 'react-router-dom'
import { afterEach } from 'vitest'

afterEach(() => {
  localStorage.clear()
})

test('authenticated but not author', async () => {
  const blog = {
    url: 'test_url.com',
    title: 'title',
    author: 'author',
    user: {
      name: 'name', username: 'someUser'
    },
    likes: 0,
  }
  const mockHandler = vi.fn()
  localStorage.setItem('loggedBlogUser', JSON.stringify({ username: 'someOtherUser' }))

  render(
    <MemoryRouter>
      <Blog blog={blog} updateBlogs={mockHandler} />
    </MemoryRouter>
  )

  const user = userEvent.setup()
  const link = screen.getByText(`${blog.title}: ${blog.author}`)
  await user.click(link)
  screen.getByRole('button', { name: /like/ })
  expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  localStorage.clear()
})

test('authenticated and author', async () => {
  const blog = {
    url: 'test_url.com',
    title: 'title',
    author: 'author',
    user: {
      name: 'name', username: 'someUser'
    },
    likes: 0,
  }
  const mockHandler = vi.fn()
  localStorage.setItem('loggedBlogUser', JSON.stringify({ username: 'someUser' }))

  render(
    <MemoryRouter>
      <Blog blog={blog} updateBlogs={mockHandler} />
    </MemoryRouter>
  )

  const user = userEvent.setup()
  const link = screen.getByText(`${blog.title}: ${blog.author}`)
  await user.click(link)
  screen.getByRole('button', { name: /like/ })
  screen.getByRole('button', { name: 'remove' })
  localStorage.clear()
})

test('default open blog', async () => {
  const blog = {
    url: 'test_url.com',
    title: 'title',
    author: 'author',
    user: {
      name: 'name', username: 'someUser'
    },
    likes: 0,
  }

  const mockHandler = vi.fn()

  render(
    <MemoryRouter>
      <Blog blog={blog} updateBlogs={mockHandler} />
    </MemoryRouter>
  )

  expect(mockHandler.mock.calls).toHaveLength(0)
  screen.getByText(new RegExp(`${blog.title}: ${blog.author}`))
  screen.getByText(new RegExp(`${blog.url}`))
  screen.getByText(new RegExp(`likes: ${blog.likes}`))
  screen.getByText(new RegExp(`Added by ${blog.user.name}`))
  expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
  expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
})

test('like button triggers event', async () => {
  const blog = {
    url: 'test_url.com',
    title: 'title',
    author: 'author',
    user: {
      name: 'name', username: 'someUser'
    },
    likes: 0,
  }

  localStorage.setItem('loggedBlogUser', JSON.stringify({ username: 'someUser' }))
  const mockHandler = vi.fn()

  render(
    <MemoryRouter>
      <Blog blog={blog} updateBlogs={mockHandler} />
    </MemoryRouter>
  )

  const user = userEvent.setup()
  const likeButton = screen.queryByRole('button', { name: /like/ })
  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
  localStorage.clear()
})