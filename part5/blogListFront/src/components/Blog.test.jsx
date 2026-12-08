import { render, screen } from '@testing-library/react'
import BlogExpanded from './BlogExpanded.jsx'
import userEvent from '@testing-library/user-event'

const isDefinedByText = async text => {
  const element = await screen.getByText(text)
  expect(element).toBeDefined()
} 

describe('test without mock and unauthenticated', () => {
  beforeEach(() => {
    const blog = {
      title: 'title',
      author: 'author',
      url: 'url',
      likes: 14,
      userId: {
        username: 'username',
        name: 'name',
        id: 'id'
      }
    }
    render(<BlogExpanded blog={ blog }></BlogExpanded>)
  })
  test('title, author, url, likes and username exist', async () => {
    screen.getByText('author: title')
    screen.getByText('url')
    await screen.findByText('likes 14')
    expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  })
})
describe('tests with authentication', () => {
  beforeEach(() => {
    const blog = {
      title: 'title',
      author: 'author',
      url: 'url',
      likes: 14,
      userId: {
        username: 'username',
        name: 'name',
        id: 'id'
      }
    }
    render(<BlogExpanded blog={blog} username='otherUser'></BlogExpanded>)
  })
  test('authenticated user sees like button', () => {
    screen.getByRole('button', { name: 'like' })
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()

  })
})

describe('test with authentication by the user who created blog', () => {
  beforeEach(() => {
    const blog = {
      title: 'title',
      author: 'author',
      url: 'url',
      likes: 14,
      userId: {
        username: 'username',
        name: 'name',
        id: 'id'
      }
    }
    render(<BlogExpanded blog={blog} username='username'></BlogExpanded>)
  })
  test('authenticated user sees remove button', () => {
    screen.getByRole('button', { name: 'remove' })

  })
})
describe('tests with mock', () => {
  test('clicking like button twice', async () => {
    const user = userEvent.setup()
    const mockHandler = vi.fn()
    const blog = {
      title: 'title',
      author: 'author',
      url: 'url',
      likes: 14,
      userId: {
        username: 'username',
        name: 'name',
        id: 'id'
      }
    }
    render(<Blog blog={blog} updateBlog={mockHandler} />)
    const button = screen.getByText('like')
    await user.click(button)
    await user.click(button)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})