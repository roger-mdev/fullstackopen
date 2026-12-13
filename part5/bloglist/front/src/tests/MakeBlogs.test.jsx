import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MakeBlogs from '../components/MakeBlogs'
import { MemoryRouter } from 'react-router-dom'

test('calls createBlog with the right details when a blog is created', async () => {
  const handleMock = vi.fn()
  const user = userEvent.setup()

  render(
    <MemoryRouter>
      <MakeBlogs createBlog={handleMock} />
    </MemoryRouter>
  )

  await user.type(screen.getByLabelText('title:'), 'Testing forms')
  await user.type(screen.getByLabelText('author:'), 'Jane Doe')

  const urlInput = screen.getByLabelText('url:')
  await user.clear(urlInput)
  await user.type(urlInput, 'https://test.com')
  await user.click(screen.getByText('create'))

  expect(handleMock).toHaveBeenCalledTimes(1)
  expect(handleMock).toHaveBeenCalledWith({
    title: 'Testing forms',
    author: 'Jane Doe',
    url: 'https://test.com'
  })
})
