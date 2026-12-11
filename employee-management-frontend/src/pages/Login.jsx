
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'

function Login() {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const navigate = useNavigate()

  const handleLogin = async (e) => {

    e.preventDefault()
    setMessage('')

    try {

      const response = await api.post('/api/auth/login', {
        username,
        password
      })

      // Store JWT token
      sessionStorage.setItem('token', response.data.token)
      sessionStorage.setItem('role', response.data.role)

navigate('/dashboard')

      // Navigate to dashboard
      navigate('/dashboard')

    } catch (error) {

      setMessage(
        error.response?.data || 'Invalid username or password'
      )

    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">Login</h2>

            <form onSubmit={handleLogin}>

              <div className="mb-3">
                <label className="form-label">Username</label>

                <input
                  type="text"
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {message && (
                <p className="text-danger">{message}</p>
              )}

              <button className="btn btn-primary w-100">
                Login
              </button>

            </form>

            <p className="text-center mt-3">
              Don't have an account? <Link to="/register">Register</Link>
            </p>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Login
