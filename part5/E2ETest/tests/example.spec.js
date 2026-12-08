// @ts-check
import { test, expect, describe, beforeEach } from '@playwright/test';
import helper from './test_helper.js'

describe('basics', () => {
  test('has title', async ({ page }) => {
    await page.goto('http://localhost:5173');

    const locator = page.getByText('Login', { exact: true })
    expect(locator).toBeVisible()
  });
})

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:5173/api/test/reset')
    await request.post('http://localhost:5173/api/users', { data: { username: 'username', password: 'password' } })
    await page.goto('http://localhost:5173')
    const loginUrl = await page.getByText('login')
    loginUrl.click()
  }) 
  test('Login form is shown', async ({ page }) => {
    const headerLocator = await page.getByText('Login', {exact: true})
    expect(headerLocator).toBeVisible()

    const usernameInputLocator = await page.getByLabel('username')
    expect(usernameInputLocator).toBeVisible()

    const passwordInputLocator = await page.getByLabel('password')
    expect(passwordInputLocator).toBeVisible()

  })
  describe('Login', () => {
    test('Succeeds with correct credentials', async ({ page }) => {
      await helper.login(page, 'username', 'password')

      const blogHeaderLocator = await page.getByRole('button', { name: 'logout' })
      expect(blogHeaderLocator).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await helper.login(page, 'username', 'wrong')

      const notificationLocator = await page.getByText('incorrect password or username');
      expect(notificationLocator).toBeVisible()

    })
  })
  describe('when logged in', () => {
    beforeEach(async ({ page }) => {
      await helper.login(page, 'username', 'password')
    })
    test('a new blog can be created', async ({ page }) => {
      await helper.createBlog(page, 'title', 'author', 'url')

      const notification = await page.getByText('successfully created blog')
      expect(notification).toBeVisible()
      const blog = await page.getByText('author title')
      expect(blog).toBeVisible()
    })
    describe('has one blog', () => {
      beforeEach(async ({ page }) => {
        await page.getByText('create blog').click()
        await helper.createBlog(page, 'title', 'author', 'url')
      })
      test('blog can be liked', async ({ page }) => {
        await page.getByText('author title').click()


        const textField = await page.getByText('likes')
        const textAtStart = await textField.textContent()
        const likesNumberAtStart = Number.parseInt(textAtStart.replace('likes ', '').replace(' like', ''))
        
        const likeButton = await page.getByRole('button', { name: 'like' })
        await likeButton.click()


        await page.getByText(`likes ${likesNumberAtStart + 1} like`, { exact: true })
      })
      test('blog can be removed by its user', async ({ page }) => {
        await page.getByText('author title').click()

        page.on('dialog', dialog => dialog.accept())
        await page.getByRole('button', { name: 'remove' }).click()
        
        expect(await page.getByText('author title')).toHaveCount(0)
      })
      describe('logged with other user', () => {
        beforeEach(async ({ page, request }) => {
          await request.post('http://localhost:5173/api/users', { data: { username: 'otherUser', password: 'otherPassword' } })
          await page.getByRole('button', { name: 'logout' }).click()
          helper.login(page, 'otherUser', 'otherPassword')
        })
        test('other user does not sees remove button', async ({ page }) => {
          const blogLocator = await page.getByText('author title')
          await blogLocator.getByRole('button', { name: 'expand' }).click()
          expect(await blogLocator.getByText('remove')).not.toBeVisible()
        })
      })
    })
  })
})
describe('fill blogs before goto', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:5173/api/test/reset')
    await request.post('http://localhost:5173/api/users', { data: { username: 'username', password: 'password' } })
    await request.post('http://localhost:5173/api/test/fill')
    await page.goto('http://localhost:5173')
    await helper.login(page, 'username', 'password')
  })
  test('blogs are sorted by likes count', async ({ page }) => {
    await page.getByText('author title').last().waitFor('visible')
    const blogs = await page.getByText('likes ').all()
    const promiseArray = blogs.map(b => b.textContent())
    const blogsText = await Promise.all(promiseArray)
    console.log(blogsText)
    const blogsCounters = blogsText.map(b => Number.parseInt(b.replace('likes ','').replace(' like','')))
    console.log(blogsCounters)
    expect(blogsCounters.every((b, i, a) => b >= (i === 0 ? 0 : a[i - 1]))).toBe(true)
  })
})



