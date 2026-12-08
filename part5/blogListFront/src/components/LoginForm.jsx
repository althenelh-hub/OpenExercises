import { useState } from 'react'
import { TextField, Button } from '@mui/material'

const LoginForm = ({ handleLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const login = (event) => {
    event.preventDefault()
    handleLogin({ username, password })
    setUsername('')
    setPassword('')
  }
  const padding = { marginBottom: 10 }
  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={login}>
        <div>
          <TextField required label='username' variant='standard' value={username} onChange={({ target }) => setUsername(target.value)} />
        </div>
        <div style={ padding }>
          <TextField required label='password' variant='standard' type='password' value={password} onChange={({target}) => setPassword(target.value) } />
        </div>
        <Button style={{ color: 'brown', borderColor: 'brown'}} variant='outlined' type='submit'>login</Button>
      </form>
    </div>
  )
}

export default LoginForm