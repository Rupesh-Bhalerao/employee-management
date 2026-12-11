
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'

function Register() {

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  })

  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const navigate = useNavigate()

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  const handleRegister = async (e) => {

    e.preventDefault()
    setMessage('')
    setSuccess(false)

    try {

      const response = await api.post(
        '/api/auth/register',
        formData
      )

      setMessage(response.data)
      setSuccess(true)

      setTimeout(() => {
        navigate('/login')
      }, 1000)

    } catch (error) {

      setMessage(
        error.response?.data || 'Registration failed'
      )

    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">Register</h2>

            <form onSubmit={handleRegister}>

              <div className="mb-3">
                <label className="form-label">Username</label>

                <input
                  type="text"
                  name="username"
                  className="form-control"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {message && (
                <p className={success ? 'text-success' : 'text-danger'}>
                  {message}
                </p>
              )}

              <button className="btn btn-success w-100">
                Register
              </button>

            </form>

            <p className="text-center mt-3">
              Already have an account? <Link to="/login">Login</Link>
            </p>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Register
