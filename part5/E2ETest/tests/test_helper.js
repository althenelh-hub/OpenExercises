// JavaScript source code


const login = async (page, username, password) => {
  const usernameInputLocator = await page.getByLabel('username')
  await usernameInputLocator.fill(username)

  const passwordInputLocator = await page.getByLabel('password')
  await passwordInputLocator.fill(password)

  const loginButton = await page.getByRole('button', { name: 'login' })
  await loginButton.click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByLabel('title').fill(title)
  await page.getByLabel('author').fill(author)
  await page.getByLabel('url').fill(url)
  await page.getByRole('button', { name: 'add blog' }).click()

}

export default { login, createBlog }