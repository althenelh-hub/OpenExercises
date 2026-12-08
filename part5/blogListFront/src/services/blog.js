import axios from 'axios'
const baseUrl = '/api/blogs'
let token = null

const setToken = newToken => {
  token = `Bearer ${newToken}`
  console.log(token, 'function')
}

const removeToken = () => {
  console.log('passed')
  token = null
}
const getToken = () => {
  return token
}

const postBlog = async blog => {
  console.log(token, 'postBlog')
  const config = {
    headers: {
      Authorization: token
    }
  }

  const savedBlog = await axios.post(baseUrl, blog, config)
  return savedBlog.data
}

const get = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const updateBlog = async (newBlog) => {
  const reponse = await axios.put(`${baseUrl}/${newBlog.id}`, newBlog)
  return reponse.data
}

const removeBlog = async id => {
  const config = {
    headers: {
      Authorization: token
    }
  }
  const response = await axios.delete(`${baseUrl}/${id}`, config)
  return response.data
}

export default { get, setToken, postBlog, getToken, removeToken, updateBlog, removeBlog }