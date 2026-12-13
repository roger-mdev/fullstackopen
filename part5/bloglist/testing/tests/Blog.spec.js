const { test, expect, beforeEach, describe } = require('@playwright/test')
const { user, blogs, loginWith, createBlog, nonBloggerUser, createManyBlogsAsOneUser, loginViaApi } = require('./test_helper')


describe('Blog app', () => {
  beforeEach( async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', { data: user })
    await request.post('/api/users', { data: nonBloggerUser })
    await page.goto('/')
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await page.getByRole('link', { name: 'login' }).click()
      await loginWith(page, user.username, user.password)
      await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await page.getByRole('link', { name: 'login' }).click()
      await loginWith(page, user.username, 'wrongPassword')
      await expect(page.getByText('wrong username or password')).toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach( async ({ page }) => {
      await loginWith(page, user.username, user.password)
      await createBlog(page, blogs[0].title, blogs[0].author, blogs[0].url)
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, blogs[1].title, blogs[1].author, blogs[1].url)
      await expect(page.getByText(`a new blog ${blogs[1].title} by ${blogs[1].author}`)).toBeVisible()
      await expect(page.getByRole('link', 
        {name: `${blogs[1].title}: ${blogs[1].author}` })).toBeVisible()
    })

    test('blog can be liked', async ({ page }) => {
      await page.getByRole('link', 
        {name: `${blogs[0].title}: ${blogs[0].author}` }).click()
      const likes = page.getByText(/likes: \d+/)
      const before = Number((await likes.textContent()).match(/likes: (\d+)/)[1]) 
      await page.getByRole('button', { name: 'like' }).click()
      await expect(likes).toContainText(`likes: ${before + 1}`)
    })

    test('creator can remove blog', async ({ page }) => {
      await page.getByRole('link', 
        {name: `${blogs[0].title}: ${blogs[0].author}` }).click()
      page.on('dialog', dialog => dialog.accept())
      await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()
      await page.getByRole('button', { name: 'remove' }).click()
      await expect(page.getByText(`${blogs[0].title}: ${blogs[0].author}`)).not.toBeVisible()
    })

    test('non creator cannot see remove button', async ({ page }) => {
      await page.getByRole('button', { name: 'Logout'}).click()
      await loginWith(page, nonBloggerUser.username, nonBloggerUser.password)
      await page.getByRole('link', 
        {name: `${blogs[0].title}: ${blogs[0].author}` }).click()
      await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })
  })

  // describe('Likes', () => {
  //   beforeEach(async ({ page, request }) => {
  //     const token = await loginViaApi(request, { username: user.username, password: user.password})
  //     await createManyBlogsAsOneUser(request, token)
  //     await page.goto('/')
  //     await loginWith(page, user.username, user.password)
  //   })

  //   test('blogs are ordered by likes', async ({ page }) => {
  //     const expandButton = page.getByRole('button', { name: 'view' })
  //     //ts pissed me of
  //     while ( await expandButton.count() > 0) {
  //       await expandButton.first().click()
  //     }

  //     const likes = page.getByText(/likes: \d+/)
  //     const likeCounts = await likes.evaluateAll(likes => 
  //       likes.map(l => Number(l.textContent.match(/likes: (\d+)/)[1]))
  //     )
  //     for (let i = 1; i < likeCounts.length; i++) {
  //       expect(likeCounts[i]).toBeLessThanOrEqual(likeCounts[i - 1])
  //     }
  //   })
  // })
})