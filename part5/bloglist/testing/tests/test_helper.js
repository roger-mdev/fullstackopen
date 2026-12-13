export const loginWith = async (page, username, password) => {
  await page.getByRole('link', { name: 'login' }).click()
  await page.getByLabel('username').fill(`${username}`)
  await page.getByLabel('password').fill(`${password}`)
  await page.getByRole('button', { name: 'login' }).click()
}

export const createBlog = async (page, title, author, url, likes) => {
  await page.getByRole('link', { name: 'new blog' }).click()
  await page.getByLabel('title:').fill(`${title}`)
  await page.getByLabel('author:').fill(`${author}`)
  await page.getByLabel('url:').fill(`${url}`)
  await page.getByRole('button', { name: 'create' }).click()
}

export const user = {
  name: 'Testing Agent',
  username: 'Testy',
  password: 'password'
}

export const nonBloggerUser = {
  name: 'Person',
  username: 'guy',
  password: 'password'
}

export const blogs = [
  {
    url: 'https://testing.com',
    title: 'testing',
    author: 'Testy',
    likes: 12
  },
  {
    url: 'https://testing.com',
    title: 'alternativeTest',
    author: 'Alt-y',
    likes: 7
  },
  {
    url: 'https://example.com',
    title: 'JavaScript Basics',
    author: 'Codey',
    likes: 24
  },
  {
    url: 'https://developer.com',
    title: 'Understanding React',
    author: 'ReactFan',
    likes: 15
  },
  {
    url: 'https://coding.com',
    title: 'Learning Node.js',
    author: 'BackendDev',
    likes: 7
  },
  {
    url: 'https://webdev.com',
    title: 'CSS Grid Explained',
    author: 'StyleMaster',
    likes: 31
  },
  {
    url: 'https://programming.com',
    title: 'Async Programming',
    author: 'PromisePro',
    likes: 19
  },
  {
    url: 'https://fullstack.com',
    title: 'Building APIs',
    author: 'ApiBuilder',
    likes: 42
  }
]
export const loginViaApi = async (req, credentials) => {
  const res = await req.post('/api/login', {
    data: credentials
  })
  const { token } = res.json()
  return token
}

export const createManyBlogsAsOneUser = async (req, token) => {
  await req.post('/api/testing/blogs/bulk', {
    data: blogs,
    headers: { Authorization: `Bearer ${token}`}
  })
}

module.exports = {
   user,
  blogs,
  loginWith,
  createBlog,
  nonBloggerUser,
  createManyBlogsAsOneUser,
  loginViaApi, 
}

