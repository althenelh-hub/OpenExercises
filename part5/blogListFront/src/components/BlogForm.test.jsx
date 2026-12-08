import { render, screen } from '@testing-library/react'
import BlogForm from './BlogForm.jsx'
import userEvent from '@testing-library/user-event'

describe('testing BlogForm', () => {
  test('filled out fields are sent', async () => {
    const mockHandler = vi.fn()
    render(<BlogForm createBlog={ mockHandler } />)
    const user = userEvent.setup()
    const titleInput = screen.getByLabelText('title')
    const authorInput = screen.getByLabelText('author')
    const urlInput = screen.getByLabelText('url')
    const button = screen.getByText('add blog')

    
    await user.type(titleInput, 'title')
    await user.type(authorInput, 'author')
    await user.type(urlInput, 'url')

    await user.click(button)
    //await user.click(button)

    expect(mockHandler.mock.calls[0][0]).toStrictEqual({ title: 'title', author: 'author', url: 'url' })
  })
})